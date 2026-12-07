import { useEffect, useRef, useState } from "react";

import { createShareCard, shareCardFilename, type ShareProfile } from "./shareCard";
import { publicPersonalityUrl } from "./shareLink";

export function ShareResultsDialog({ profile }: { readonly profile: ShareProfile }) {
  const sharedUrl = publicPersonalityUrl(import.meta.env.VITE_PUBLIC_APP_URL, profile.code);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const requestRef = useRef(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => () => { requestRef.current += 1; }, []);
  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  async function generateCard() {
    const request = ++requestRef.current;
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const image = await createShareCard(profile);
      if (request !== requestRef.current) return;
      setBlob(image);
      setPreviewUrl(URL.createObjectURL(image));
    } catch (cause) {
      if (request === requestRef.current) {
        setError(cause instanceof Error ? cause.message : "The share image could not be created. Please try again.");
      }
    } finally {
      if (request === requestRef.current) setLoading(false);
    }
  }

  function openDialog() {
    dialogRef.current?.showModal();
    void generateCard();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleClose() {
    requestRef.current += 1;
    setBlob(null);
    setPreviewUrl(null);
    setError("");
    setMessage("");
    triggerRef.current?.focus();
  }

  function download() {
    if (!previewUrl) return;
    const anchor = document.createElement("a");
    anchor.href = previewUrl;
    anchor.download = shareCardFilename(profile);
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
  }

  async function share() {
    if (!blob) return;
    const file = new File([blob], shareCardFilename(profile), { type: "image/png" });
    let canShareFile = false;
    let canShareFileWithUrl = false;
    try {
      canShareFile = Boolean(typeof navigator.share === "function" && navigator.canShare?.({ files: [file] }));
      canShareFileWithUrl = Boolean(canShareFile && sharedUrl && navigator.canShare?.({ files: [file], url: sharedUrl }));
    } catch {
      canShareFile = false;
    }
    if (!canShareFile) {
      setMessage("Image sharing is unavailable here. Use Download Image to save the card.");
      return;
    }
    try {
      await navigator.share({
        files: [file],
        title: "My Moneywise personality",
        text: "I discovered my Moneywise personality! What's yours?",
        ...(canShareFileWithUrl && sharedUrl ? { url: sharedUrl } : {}),
      });
      setMessage("Your device opened its sharing options.");
    } catch (cause) {
      if (cause instanceof DOMException && cause.name === "AbortError") return;
      setMessage("Sharing did not complete. You can download the image instead.");
    }
  }

  async function copyLink() {
    if (!sharedUrl) return;
    try {
      await navigator.clipboard.writeText(sharedUrl);
      setMessage("Personality link copied.");
    } catch {
      setMessage("The link could not be copied. Please try again.");
    }
  }

  return (
    <>
      <button className="button-secondary share-results-trigger" type="button" ref={triggerRef} onClick={openDialog}>
        Share My Results
      </button>
      <dialog
        className="share-results-dialog"
        ref={dialogRef}
        aria-labelledby="share-results-title"
        aria-describedby="share-results-description"
        onClose={handleClose}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeDialog();
          }
        }}
      >
        <div className="share-dialog-header">
          <div>
            <h2 id="share-results-title">Share Your Money Personality</h2>
            <p id="share-results-description">Preview your card, then save or share the image.</p>
          </div>
          <button className="button-secondary share-dialog-close" type="button" onClick={closeDialog} aria-label="Close share preview">Close</button>
        </div>
        <div className="share-preview" aria-busy={loading}>
          {loading ? <p role="status">Creating your image…</p> : null}
          {error ? <div role="alert"><p>{error}</p><button className="button-secondary" type="button" onClick={() => void generateCard()}>Try Again</button></div> : null}
          {previewUrl ? <img src={previewUrl} alt={`Share card for ${profile.personality.name}, ${profile.code}.`} /> : null}
        </div>
        <div className="share-dialog-actions">
          <button className="button-primary" type="button" onClick={download} disabled={!blob}>Download Image</button>
          <button className="button-secondary" type="button" onClick={() => void share()} disabled={!blob}>Share</button>
          <button className="button-secondary" type="button" onClick={() => void copyLink()} disabled={!sharedUrl}>Copy Link</button>
        </div>
        {!sharedUrl ? <p className="share-link-note">Copy Link will be available when a verified public app URL is configured.</p> : null}
        {message ? <p className="share-status" role="status">{message}</p> : null}
      </dialog>
    </>
  );
}
