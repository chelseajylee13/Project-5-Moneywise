import { describe, expect, it } from "vitest";

import { lessonCatalog } from "./lessons";

describe("Academy lesson catalog", () => {
  it("contains exactly six available lessons in the approved order", () => {
    expect(lessonCatalog.map((lesson) => lesson.id)).toEqual([
      "first-paycheck",
      "saving-money",
      "money-goals",
      "credit-cards",
      "retirement-accounts",
      "compound-growth",
    ]);
    expect(lessonCatalog).toHaveLength(6);
    expect(lessonCatalog.every((lesson) => lesson.path.startsWith("/academy/"))).toBe(true);
    expect(new Set(lessonCatalog.map((lesson) => lesson.path)).size).toBe(6);
  });
});
