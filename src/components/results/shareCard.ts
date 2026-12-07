import logo from "../../assets/branding/moneywise-logo.png";
import type { AssessmentResult } from "../../domain/assessment/types";
import { personalityImages } from "./personalityImages";

export type ShareProfile = Pick<AssessmentResult, "code" | "personality">;

export const SHARE_CARD_WIDTH = 1080;
export const SHARE_CARD_HEIGHT = 1350;

export function shareCardFilename(profile: ShareProfile): string {
  const name = profile.personality.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `moneywise-${profile.code}-${name}.png`;
}

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("A share card image could not be loaded."));
    image.src = source;
  });
}

function drawContained(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const drawnWidth = image.naturalWidth * scale;
  const drawnHeight = image.naturalHeight * scale;
  context.drawImage(image, x + (width - drawnWidth) / 2, y + (height - drawnHeight) / 2, drawnWidth, drawnHeight);
}

function wrapLines(context: CanvasRenderingContext2D, value: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of value.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function createShareCard(profile: ShareProfile): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = SHARE_CARD_WIDTH;
  canvas.height = SHARE_CARD_HEIGHT;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("This browser cannot create the share image. Try another browser.");

  await Promise.all([
    document.fonts.load('800 88px "Red Hat Display"'),
    document.fonts.load('400 36px "Inter"'),
  ]);
  const [brandImage, characterImage] = await Promise.all([
    loadImage(logo),
    loadImage(personalityImages[profile.code]),
  ]);

  context.fillStyle = "#F6F1E8";
  context.fillRect(0, 0, SHARE_CARD_WIDTH, SHARE_CARD_HEIGHT);

  // Brand mark and wordmark use the same assets and type as the app navigation.
  drawContained(context, brandImage, 82, 62, 78, 78);
  context.fillStyle = "#263F35";
  context.font = '800 45px "Red Hat Display", sans-serif';
  context.textAlign = "left";
  context.fillText("moneywise", 174, 117);

  context.font = '700 25px "Inter", sans-serif';
  context.letterSpacing = "4px";
  context.fillText("MY MONEY PERSONALITY", 86, 215);
  context.letterSpacing = "0px";

  context.fillStyle = "#263F35";
  context.beginPath();
  context.roundRect(86, 249, 188, 68, 34);
  context.fill();
  context.fillStyle = "#FFFFFF";
  context.font = '800 37px "Inter", sans-serif';
  context.textAlign = "center";
  context.fillText(profile.code, 180, 295);

  context.fillStyle = "#263F35";
  context.textAlign = "left";
  let titleSize = 91;
  let titleLines: string[];
  do {
    context.font = `800 ${titleSize}px "Red Hat Display", sans-serif`;
    titleLines = wrapLines(context, profile.personality.name, 910);
    if (titleLines.length <= 2) break;
    titleSize -= 4;
  } while (titleSize > 64);
  titleLines.forEach((line, index) => context.fillText(line, 82, 405 + index * 98));

  // A quiet shape gives transparent characters contrast without framing or cropping them.
  context.fillStyle = "#E9EEE4";
  context.beginPath();
  context.ellipse(540, 820, 390, 316, 0, 0, Math.PI * 2);
  context.fill();
  drawContained(context, characterImage, 187, 530, 706, 560);

  context.fillStyle = "#263F35";
  context.font = '400 35px "Inter", sans-serif';
  const descriptionLines = wrapLines(context, profile.personality.description, 900);
  descriptionLines.forEach((line, index) => context.fillText(line, 86, 1150 + index * 47));

  context.fillStyle = "#75866A";
  context.fillRect(86, 1270, 908, 2);
  context.fillStyle = "#263F35";
  context.font = '600 25px "Inter", sans-serif';
  context.fillText("Discover your money personality with Moneywise.", 86, 1310);
  context.fillStyle = "#E3B75C";
  context.beginPath();
  context.arc(973, 1300, 10, 0, Math.PI * 2);
  context.fill();

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("The share image could not be exported. Please try again."));
    }, "image/png");
  });
}
