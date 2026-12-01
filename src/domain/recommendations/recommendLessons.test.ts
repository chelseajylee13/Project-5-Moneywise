import { describe, expect, it } from "vitest";

import { assessmentQuestions } from "../../content/assessment/questions";
import { scoreAssessment, type ResponseValue } from "../assessment";
import { recommendLessons } from "./recommendLessons";

function uniformAnswers(value: -2 | 2): Record<string, ResponseValue> {
  return Object.fromEntries(
    assessmentQuestions.map((question) => [
      question.id,
      question.reverse ? (value === -2 ? 2 : -2) : value,
    ]),
  );
}

function balancedAnswers(): Record<string, ResponseValue> {
  const answers = uniformAnswers(2);
  for (const dimension of ["SE", "AI", "PF", "CO"] as const) {
    const anchorValue = dimension === "SE" || dimension === "PF" ? -1 : 1;
    for (const question of assessmentQuestions.filter((item) => item.dimension === dimension)) {
      const supportsMidpoint = question.responseOptions.some((option) => option.value === 0);
      answers[question.id] = supportsMidpoint
        ? 0
        : question.anchor
          ? anchorValue
          : (anchorValue * -1) as -1 | 1;
    }
  }
  return answers;
}

function withStrongDimension(
  dimension: "SE" | "AI" | "PF" | "CO",
  contribution: -2 | 2,
): Record<string, ResponseValue> {
  const answers = balancedAnswers();
  for (const question of assessmentQuestions.filter((item) => item.dimension === dimension)) {
    answers[question.id] = question.reverse
      ? contribution === -2 ? 2 : -2
      : contribution;
  }
  return answers;
}

describe("recommendLessons", () => {
  it("returns deterministic explained recommendations", () => {
    const result = scoreAssessment(uniformAnswers(-2));
    const first = recommendLessons(result);
    const second = recommendLessons(result);

    expect(first).toEqual(second);
    expect(first).toHaveLength(3);
    expect(first.map((item) => item.lesson.id)).toEqual([
      "saving-money",
      "first-paycheck",
      "retirement-accounts",
    ]);
    expect(first.every((item) => item.reason.length > 40)).toBe(true);
  });

  it("uses trait totals rather than the personality name", () => {
    const result = scoreAssessment(uniformAnswers(2));
    const recommendations = recommendLessons(result);

    expect(recommendations.map((item) => item.lesson.id)).toEqual([
      "money-goals",
      "first-paycheck",
      "retirement-accounts",
    ]);
    expect(recommendations.flatMap((item) => item.triggeredBy)).toContain("AI");
  });

  it("provides two neutral defaults when scores are balanced", () => {
    const answers = balancedAnswers();

    const recommendations = recommendLessons(scoreAssessment(answers));

    expect(recommendations).toHaveLength(2);
    expect(recommendations.map((item) => item.lesson.id)).toEqual([
      "first-paycheck",
      "retirement-accounts",
    ]);
  });

  it("makes all six lessons reachable without duplicate recommendations", () => {
    const resultSets = [
      recommendLessons(scoreAssessment(withStrongDimension("SE", -2))),
      recommendLessons(scoreAssessment(withStrongDimension("SE", 2))),
      recommendLessons(scoreAssessment(withStrongDimension("AI", -2))),
    ];
    const reached = new Set(resultSets.flatMap((items) => items.map((item) => item.lesson.id)));

    expect(reached).toEqual(new Set([
      "first-paycheck",
      "saving-money",
      "money-goals",
      "credit-cards",
      "retirement-accounts",
      "compound-growth",
    ]));
    expect(resultSets.every((items) => new Set(items.map((item) => item.lesson.id)).size === items.length)).toBe(true);
  });
});
