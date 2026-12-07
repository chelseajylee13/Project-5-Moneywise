import { describe, expect, it } from "vitest";
import { publicLandingUrl } from "./shareLink";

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
