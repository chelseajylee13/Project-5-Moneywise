import { describe, expect, it } from "vitest";

import { personalityCodes, personalityRecords } from "../../content/assessment/personalities";
import { personalityImages } from "./personalityImages";

describe("personality character assets", () => {
  it("maps every personality code to its own named illustration", () => {
    expect(Object.keys(personalityImages).sort()).toEqual([...personalityCodes].sort());

    for (const code of personalityCodes) {
      expect(decodeURIComponent(personalityImages[code])).toContain(code);
    }
  });

  it("maps EAFC to The Editor illustration", () => {
    expect(decodeURIComponent(personalityImages.EAFC)).toContain("The Editor.png");
  });

  it.each(["SAPC", "SAFO"] as const)("matches the %s profile name to its illustration", (code) => {
    expect(decodeURIComponent(personalityImages[code])).toContain(`${personalityRecords[code].name}.png`);
  });
});
