import { beforeEach, describe, expect, it, vi } from "vitest";

import { assessmentQuestions } from "../content/assessment/questions";
import {
  assessmentStorageKey,
  clearAssessmentAnswers,
  legacyAssessmentStorageKey,
  loadAssessmentAnswers,
  saveAssessmentAnswers,
} from "./assessmentStorage";

describe("assessment storage", () => {
  beforeEach(() => localStorage.clear());

  it("round-trips a validated partial answer map without storing a result", () => {
    saveAssessmentAnswers({ SE1: -2, AI1: 0, SE5: 1 });

    expect(loadAssessmentAnswers()).toEqual({ SE1: -2, AI1: 0, SE5: 1 });
    expect(JSON.parse(localStorage.getItem(assessmentStorageKey) ?? "{}")).toEqual({
      version: 2,
      answers: { SE1: -2, AI1: 0, SE5: 1 },
    });
  });

  it.each([
    "not json",
    JSON.stringify({ version: 1, answers: { SE1: -2 } }),
    JSON.stringify({ version: 2, answers: { unknown: -2 } }),
    JSON.stringify({ version: 2, answers: { SE1: 9 } }),
    JSON.stringify({ version: 2, answers: { SE4: 0 } }),
  ])("discards malformed or incompatible data", (value) => {
    localStorage.setItem(assessmentStorageKey, value);

    expect(loadAssessmentAnswers()).toEqual({});
    expect(localStorage.getItem(assessmentStorageKey)).toBeNull();
  });

  it("removes legacy 16-question saved answers instead of reusing them", () => {
    const legacyAnswers = Object.fromEntries(
      assessmentQuestions.slice(0, 16).map((question) => [
        question.id,
        question.responseOptions[0].value,
      ]),
    );
    localStorage.setItem(
      legacyAssessmentStorageKey,
      JSON.stringify({ version: 1, answers: legacyAnswers }),
    );

    expect(loadAssessmentAnswers()).toEqual({});
    expect(localStorage.getItem(legacyAssessmentStorageKey)).toBeNull();
  });

  it("removes saved answers on reset", () => {
    saveAssessmentAnswers({ PF1: 1 });
    clearAssessmentAnswers();

    expect(localStorage.getItem(assessmentStorageKey)).toBeNull();
  });

  it("continues with empty in-memory state when browser storage is blocked", () => {
    const blockedStorage: Storage = {
      length: 0,
      clear: () => { throw new Error("blocked"); },
      getItem: () => { throw new Error("blocked"); },
      key: () => null,
      removeItem: () => { throw new Error("blocked"); },
      setItem: () => { throw new Error("blocked"); },
    };

    expect(loadAssessmentAnswers(blockedStorage)).toEqual({});
    expect(() => saveAssessmentAnswers({ SE1: -2 }, blockedStorage)).not.toThrow();
    expect(() => clearAssessmentAnswers(blockedStorage)).not.toThrow();
  });

  it("handles the localStorage getter itself being unavailable", () => {
    const getter = vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
      throw new Error("blocked");
    });
    try {
      expect(loadAssessmentAnswers()).toEqual({});
      expect(saveAssessmentAnswers({ SE1: -2 })).toBe(false);
      expect(() => clearAssessmentAnswers()).not.toThrow();
    } finally {
      getter.mockRestore();
    }
  });
});
