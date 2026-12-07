import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { personalityRecords } from "../../content/assessment/personalities";
import { ShareResultsDialog } from "./ShareResultsDialog";

const generate = vi.fn();
vi.mock("./shareCard", async (original) => ({
  ...(await original<typeof import("./shareCard")>()),
  createShareCard: (...args: unknown[]) => generate(...args),
}));

const profile = { code: "EAFO" as const, personality: personalityRecords.EAFO };

beforeEach(() => {
  vi.stubEnv("VITE_PUBLIC_APP_URL", "");
  vi.clearAllMocks();
  generate.mockResolvedValue(new Blob(["image"], { type: "image/png" }));
  URL.createObjectURL = vi.fn(() => "blob:moneywise-preview");
  URL.revokeObjectURL = vi.fn();
  Object.defineProperty(navigator, "canShare", { configurable: true, value: undefined });
  Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
    this.querySelector<HTMLButtonElement>("button")?.focus();
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
});

afterEach(() => vi.unstubAllEnvs());

describe("share results dialog", () => {
  it("previews the generated PNG and restores trigger focus on close", async () => {
    const user = userEvent.setup();
    render(<ShareResultsDialog profile={profile} />);
    const trigger = screen.getByRole("button", { name: "Share My Results" });
    await user.click(trigger);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Share Your Money Personality" })).toBeInTheDocument();
    expect(await screen.findByRole("img", { name: /The Experimenter, EAFO/ })).toHaveAttribute("src", "blob:moneywise-preview");
    expect(generate).toHaveBeenCalledWith(profile);
    await user.click(screen.getByRole("button", { name: "Close share preview" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:moneywise-preview");
  });

  it("closes on Escape", async () => {
    const user = userEvent.setup();
    render(<ShareResultsDialog profile={profile} />);
    await user.click(screen.getByRole("button", { name: "Share My Results" }));
    await screen.findByRole("img");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Share My Results" })).toHaveFocus();
  });

  it("offers a download fallback and never exposes localhost as a link", async () => {
    const user = userEvent.setup();
    render(<ShareResultsDialog profile={profile} />);
    await user.click(screen.getByRole("button", { name: "Share My Results" }));
    await screen.findByRole("img");
    expect(screen.getByRole("button", { name: "Copy Link" })).toBeDisabled();
    expect(screen.getByText(/available when a verified public app URL is configured/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Share" }));
    expect(screen.getByRole("status")).toHaveTextContent("Use Download Image");
    expect(screen.getByRole("button", { name: "Download Image" })).toBeEnabled();
  });

  it("copies the public personality route and includes it with native sharing", async () => {
    vi.stubEnv("VITE_PUBLIC_APP_URL", "https://chelseajylee13.github.io/Project-5-Moneywise/");
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "canShare", { configurable: true, value: vi.fn(() => true) });
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    render(<ShareResultsDialog profile={profile} />);
    await user.click(screen.getByRole("button", { name: "Share My Results" }));
    await screen.findByRole("img");
    await user.click(screen.getByRole("button", { name: "Copy Link" }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("https://chelseajylee13.github.io/Project-5-Moneywise/#/shared/EAFO"));
    await user.click(screen.getByRole("button", { name: "Share" }));
    expect(share.mock.calls[0][0].url).toBe("https://chelseajylee13.github.io/Project-5-Moneywise/#/shared/EAFO");
  });

  it("keeps file sharing available when the browser cannot combine a file and URL", async () => {
    vi.stubEnv("VITE_PUBLIC_APP_URL", "https://chelseajylee13.github.io/Project-5-Moneywise/");
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "canShare", {
      configurable: true,
      value: vi.fn((data: ShareData) => !data.url),
    });
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    const user = userEvent.setup();
    render(<ShareResultsDialog profile={profile} />);
    await user.click(screen.getByRole("button", { name: "Share My Results" }));
    await screen.findByRole("img");
    await user.click(screen.getByRole("button", { name: "Share" }));
    expect(share.mock.calls[0][0].files[0]).toBeInstanceOf(File);
    expect(share.mock.calls[0][0].url).toBeUndefined();
  });

  it("downloads the same preview PNG with the personality filename", async () => {
    const user = userEvent.setup();
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    render(<ShareResultsDialog profile={profile} />);
    await user.click(screen.getByRole("button", { name: "Share My Results" }));
    await screen.findByRole("img");
    await user.click(screen.getByRole("button", { name: "Download Image" }));
    expect(click).toHaveBeenCalledOnce();
    expect(click.mock.instances[0]).toHaveProperty("download", "moneywise-EAFO-the-experimenter.png");
    expect(click.mock.instances[0]).toHaveProperty("href", "blob:moneywise-preview");
    click.mockRestore();
  });

  it("passes the PNG file to native sharing and ignores cancellation", async () => {
    const user = userEvent.setup();
    const share = vi.fn().mockRejectedValueOnce(new DOMException("Cancelled", "AbortError")).mockResolvedValueOnce(undefined);
    Object.defineProperty(navigator, "canShare", { configurable: true, value: vi.fn(() => true) });
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    render(<ShareResultsDialog profile={profile} />);
    await user.click(screen.getByRole("button", { name: "Share My Results" }));
    await screen.findByRole("img");
    await user.click(screen.getByRole("button", { name: "Share" }));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Share" }));
    await waitFor(() => expect(share).toHaveBeenCalledTimes(2));
    const payload = share.mock.calls[0][0];
    expect(payload.files[0]).toBeInstanceOf(File);
    expect(payload.files[0].name).toBe("moneywise-EAFO-the-experimenter.png");
    expect(payload.url).toBeUndefined();
  });

  it("shows a recoverable error if rendering fails", async () => {
    const user = userEvent.setup();
    generate.mockRejectedValueOnce(new Error("Image loading failed"));
    render(<ShareResultsDialog profile={profile} />);
    await user.click(screen.getByRole("button", { name: "Share My Results" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Image loading failed");
    expect(screen.getByRole("button", { name: "Download Image" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Try Again" }));
    expect(await screen.findByRole("img")).toBeInTheDocument();
  });
});
