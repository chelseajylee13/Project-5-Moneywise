import { beforeEach, describe, expect, it } from "vitest";

import {
  academyProgressStorageKey,
  clearAcademyProgress,
  loadAcademyProgress,
  saveAcademyProgress,
} from "./academyProgressStorage";

describe("academy progress storage", () => {
  beforeEach(() => localStorage.clear());

  it("round-trips a versioned, de-duplicated lesson ID list", () => {
    saveAcademyProgress(["saving-money", "saving-money", "credit-cards"]);
    expect(loadAcademyProgress()).toEqual(["saving-money", "credit-cards"]);
    expect(JSON.parse(localStorage.getItem(academyProgressStorageKey) ?? "{}")).toEqual({
      version: 1,
      completedLessonIds: ["saving-money", "credit-cards"],
    });
  });

  it.each([
    "not json",
    JSON.stringify({ version: 2, completedLessonIds: [] }),
    JSON.stringify({ version: 1, completedLessonIds: ["not-a-lesson"] }),
    JSON.stringify({ version: 1, completedLessonIds: "saving-money" }),
  ])("discards invalid stored data", (stored) => {
    localStorage.setItem(academyProgressStorageKey, stored);
    expect(loadAcademyProgress()).toEqual([]);
    expect(localStorage.getItem(academyProgressStorageKey)).toBeNull();
  });

  it("clears saved progress", () => {
    saveAcademyProgress(["first-paycheck"]);
    clearAcademyProgress();
    expect(localStorage.getItem(academyProgressStorageKey)).toBeNull();
  });

  it("continues safely when storage is unavailable", () => {
    const blockedStorage = {
      getItem() { throw new Error("blocked"); },
      setItem() { throw new Error("blocked"); },
      removeItem() { throw new Error("blocked"); },
    } as unknown as Storage;

    expect(loadAcademyProgress(blockedStorage)).toEqual([]);
    expect(() => saveAcademyProgress(["money-goals"], blockedStorage)).not.toThrow();
    expect(() => clearAcademyProgress(blockedStorage)).not.toThrow();
  });
});
