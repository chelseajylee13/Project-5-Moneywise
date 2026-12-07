import { describe, expect, it } from "vitest";
import { personalityCodes } from "../../content/assessment/personalities";
import { publicLandingUrl, publicPersonalityUrl } from "./shareLink";

describe("publicLandingUrl", () => {
  it("uses only a configured public HTTPS landing URL without saved state", () => {
    expect(publicLandingUrl("https://moneywise.app/path?token=private#/results"))
      .toBe("https://moneywise.app/path#/");
  });

  it.each([
    undefined,
    "http://localhost:5173/#/",
    "https://localhost:5173",
    "https://127.0.0.1",
    "https://192.168.1.2",
    "https://example.com",
    "https://staging.test",
    "javascript:alert(1)",
  ])("rejects non-public destinations: %s", (value) => {
    expect(publicLandingUrl(value)).toBeNull();
  });
});

describe("publicPersonalityUrl", () => {
  it.each(personalityCodes)("keeps the repository base path and shares only code %s", (code) => {
    expect(publicPersonalityUrl("https://chelseajylee13.github.io/Project-5-Moneywise/", code))
      .toBe(`https://chelseajylee13.github.io/Project-5-Moneywise/#/shared/${code}`);
  });

  it("discards configured query and hash data", () => {
    expect(publicPersonalityUrl("https://moneywise.app/app/?answers=private#/results", "EAFO"))
      .toBe("https://moneywise.app/app/#/shared/EAFO");
  });

  it("rejects local and unsupported destinations", () => {
    expect(publicPersonalityUrl("http://localhost:5173/", "EAFO")).toBeNull();
    expect(publicPersonalityUrl(undefined, "EAFO")).toBeNull();
    expect(publicPersonalityUrl("https://example.com", "EAFO")).toBeNull();
  });
});
