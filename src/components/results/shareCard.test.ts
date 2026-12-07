import { beforeEach, describe, expect, it, vi } from "vitest";

import { personalityCodes, personalityRecords } from "../../content/assessment/personalities";
import { personalityImages } from "./personalityImages";
import { createShareCard, shareCardFilename, SHARE_CARD_HEIGHT, SHARE_CARD_WIDTH } from "./shareCard";

const drawImage = vi.fn();
const fillText = vi.fn();
const context = {
  fillRect: vi.fn(), beginPath: vi.fn(), roundRect: vi.fn(), fill: vi.fn(),
  ellipse: vi.fn(), arc: vi.fn(), drawImage, fillText,
  measureText: vi.fn((value: string) => ({ width: value.length * 20 })),
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("Image", class {
    naturalWidth = 1000;
    naturalHeight = 1200;
    onload?: () => void;
    onerror?: () => void;
    private source = "";
    set src(value: string) { this.source = value; queueMicrotask(() => this.onload?.()); }
    get src() { return this.source; }
  });
  Object.defineProperty(document, "fonts", {
    configurable: true,
    value: { load: vi.fn().mockResolvedValue([]) },
  });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context as unknown as CanvasRenderingContext2D);
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((callback) => callback(new Blob(["png"], { type: "image/png" })));
});

describe("share card", () => {
  it.each(personalityCodes)("renders the actual %s name, code, description and mapped character at export size", async (code) => {
    const profile = { code, personality: personalityRecords[code] };
    const image = await createShareCard(profile);
    expect(image.type).toBe("image/png");
    expect(fillText).toHaveBeenCalledWith(code, 180, 295);
    expect(fillText).toHaveBeenCalledWith(profile.personality.name, 82, 405);
    const descriptionLines = fillText.mock.calls
      .filter(([, x, y]) => x === 86 && y >= 1150 && y < 1270)
      .map(([text]) => text);
    expect(descriptionLines.join(" ")).toBe(profile.personality.description);
    expect(drawImage.mock.calls.some(([character]) => character.src === personalityImages[code])).toBe(true);
    expect(shareCardFilename(profile)).toBe(`moneywise-${code}-${profile.personality.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.png`);
  });

  it("exports a 1080 by 1350 PNG", async () => {
    const profile = { code: "EAFO" as const, personality: personalityRecords.EAFO };
    let dimensions: [number, number] | undefined;
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(function (this: HTMLCanvasElement, callback) {
      dimensions = [this.width, this.height];
      callback(new Blob(["png"], { type: "image/png" }));
    });
    await createShareCard(profile);
    expect(dimensions).toEqual([SHARE_CARD_WIDTH, SHARE_CARD_HEIGHT]);
  });

  it("reports an export failure", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((callback) => callback(null));
    await expect(createShareCard({ code: "EAFO", personality: personalityRecords.EAFO }))
      .rejects.toThrow("could not be exported");
  });
});
