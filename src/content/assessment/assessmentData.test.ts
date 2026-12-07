import { describe, expect, it } from "vitest";

import { dimensionDefinitions } from "../../domain/assessment/dimensions";
import { dimensionIds } from "../../domain/assessment/types";
import { lessonCatalog } from "../academy/lessons";
import { assessmentQuestions, standardResponseOptions } from "./questions";
import {
  getPersonalityRecord,
  personalityCodes,
  personalityFamilies,
  personalityRecords,
} from "./personalities";

describe("assessment question data", () => {
  it("distinguishes the external-app scenario from existing-bank automation", () => {
    expect(assessmentQuestions.find((question) => question.id === "CO3")?.text).toMatch(/new savings app/i);
    expect(assessmentQuestions.find((question) => question.id === "CO5")?.text).toMatch(/your bank.*automatically move money.*manual routine/i);
  });

  it("contains 20 questions with unique stable IDs", () => {
    const ids = assessmentQuestions.map((question) => question.id);

    expect(assessmentQuestions).toHaveLength(20);
    expect(new Set(ids)).toHaveLength(20);
  });

  it("interleaves all four dimensions across the five rounds", () => {
    expect(assessmentQuestions.map((question) => question.id)).toEqual([
      "SE1", "AI1", "PF1", "CO1",
      "SE2", "AI2", "PF2", "CO2",
      "SE3", "AI3", "PF3", "CO3",
      "SE4", "AI4", "PF4", "CO4",
      "SE5", "AI5", "PF5", "CO5",
    ]);
    expect(assessmentQuestions.filter((question) => question.anchor).map((question) => question.id)).toEqual([
      "SE4", "AI4", "PF4", "CO4",
    ]);
  });

  it.each(dimensionIds)("maps %s to exactly five questions and one anchor", (dimension) => {
    const questions = assessmentQuestions.filter(
      (question) => question.dimension === dimension,
    );

    expect(questions).toHaveLength(5);
    expect(questions.filter((question) => question.anchor)).toHaveLength(1);
  });

  it("uses the approved five response options for agreement questions", () => {
    expect(standardResponseOptions.map((option) => option.value)).toEqual([-2, -1, 0, 1, 2]);
    expect(standardResponseOptions.map((option) => option.label)).toEqual([
      "Strongly disagree",
      "Disagree",
      "Not sure",
      "Agree",
      "Strongly agree",
    ]);

    for (const question of assessmentQuestions.filter((item) => item.format === "agreement")) {
      expect(question.responseOptions).toBe(standardResponseOptions);
    }
  });

  it("contains eight agreement and twelve scenario questions", () => {
    expect(assessmentQuestions.filter((question) => question.format === "agreement")).toHaveLength(8);
    expect(assessmentQuestions.filter((question) => question.format === "scenario")).toHaveLength(12);

    for (const dimension of dimensionIds) {
      const questions = assessmentQuestions.filter((question) => question.dimension === dimension);
      expect(questions.filter((question) => question.format === "agreement")).toHaveLength(2);
      expect(questions.filter((question) => question.format === "scenario")).toHaveLength(3);
    }
  });

  it("uses five choices for Q9–12 and four choices for Q13–20", () => {
    for (const [index, question] of assessmentQuestions.entries()) {
      const values: readonly number[] = question.responseOptions.map((option) => option.value);

      if (index < 12) {
        expect(values).toEqual([-2, -1, 0, 1, 2]);
      } else {
        expect(values).toEqual([-2, -1, 1, 2]);
      }
    }
  });

  it("uses direct scoring for every scenario", () => {
    for (const question of assessmentQuestions.filter((item) => item.format === "scenario")) {
      expect(question.scoringMode).toBe("direct");
      expect(question.reverse).toBe(false);
    }
  });

  it("keeps directional keys and reverse flags consistent", () => {
    for (const question of assessmentQuestions) {
      const dimension = dimensionDefinitions[question.dimension];
      const expectedKey = question.id.endsWith("1")
        ? dimension.firstLetter
        : dimension.secondLetter;

      expect(question.directionalKey).toBe(expectedKey);
      expect(question.reverse).toBe(question.id.endsWith("1"));
    }
  });

  it("preserves the approved Cautious and Exploratory public labels", () => {
    expect(dimensionDefinitions.CO.firstLabel).toBe("Cautious");
    expect(dimensionDefinitions.CO.secondLabel).toBe("Exploratory");
  });
});

describe("personality content", () => {
  it("contains all 16 unique personality codes", () => {
    expect(personalityCodes).toHaveLength(16);
    expect(new Set(personalityCodes)).toHaveLength(16);
    expect(Object.keys(personalityRecords)).toHaveLength(16);
  });

  it("contains the four approved families", () => {
    expect(Object.keys(personalityFamilies)).toEqual(["SA", "SI", "EA", "EI"]);
  });

  it.each(personalityCodes)("provides complete content and lookup for %s", (code) => {
    const personality = getPersonalityRecord(code);

    expect(personality.code).toBe(code);
    expect(personality.name).toMatch(/^The /);
    expect(personality.family.code).toBe(code.slice(0, 2));
    expect(personality.description.length).toBeGreaterThan(20);
    const allInsights = [
      ...personality.strengths,
      ...personality.blindSpots,
      ...personality.growthSuggestions,
    ];
    expect(new Set(allInsights.map((insight) => `${insight.label}: ${insight.description}`)).size).toBe(12);

    for (const insights of [personality.strengths, personality.blindSpots, personality.growthSuggestions]) {
      expect(insights).toHaveLength(4);
      expect(new Set(insights.map((insight) => insight.label)).size).toBe(4);
      for (const insight of insights) {
        expect(insight.label.trim().length).toBeGreaterThan(0);
        expect(insight.description.trim().length).toBeGreaterThan(0);
      }
    }
    for (const suggestion of personality.growthSuggestions) {
      if (suggestion.relatedLessonId) {
        expect(lessonCatalog.some((lesson) => lesson.id === suggestion.relatedLessonId)).toBe(true);
      }
    }
  });
});
