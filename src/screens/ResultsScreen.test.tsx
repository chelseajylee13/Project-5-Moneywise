import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppRouter } from "../app/AppRouter";
import { assessmentQuestions } from "../content/assessment/questions";
import { personalityCodes, personalityRecords } from "../content/assessment/personalities";
import { getLesson } from "../content/academy/lessons";
import type { PersonalityCode, ResponseValue } from "../domain/assessment/types";
import { saveAssessmentAnswers } from "../storage/assessmentStorage";

function answersForCode(code: PersonalityCode) {
  const firstPole = {
    SE: code[0] === "S",
    AI: code[1] === "A",
    PF: code[2] === "P",
    CO: code[3] === "C",
  };

  return Object.fromEntries(assessmentQuestions.map((question) => [
    question.id,
    (question.reverse
      ? firstPole[question.dimension] ? 2 : -2
      : firstPole[question.dimension] ? -2 : 2) as ResponseValue,
  ]));
}

describe("ResultsScreen personality introduction", () => {
  it("does not offer sharing before an assessment is complete", () => {
    window.location.hash = "#/results";
    render(<AppRouter />);
    expect(screen.queryByRole("button", { name: "Share My Results" })).not.toBeInTheDocument();
  });

  it.each(personalityCodes)("shows the correct character and four insights per card for %s", (code) => {
    const personality = personalityRecords[code];
    saveAssessmentAnswers(answersForCode(code));
    window.location.hash = "#/results";

    render(<AppRouter />);

    expect(screen.getByRole("heading", { level: 1, name: personality.name })).toBeInTheDocument();
    expect(screen.getByText(personality.description)).toBeInTheDocument();
    expect(screen.getByText(personality.family.description)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Share My Results" })).toBeInTheDocument();

    const characterCard = document.querySelector(".result-character") as HTMLElement;
    const characterColumn = characterCard.closest(".result-character-column") as HTMLElement;
    expect(characterColumn?.querySelector(".share-results-trigger"))
      .toBe(screen.getByRole("button", { name: "Share My Results" }));
    expect(characterColumn?.children[1]).toBe(screen.getByRole("button", { name: "Share My Results" }));
    expect(within(characterCard).getByText(code)).toBeInTheDocument();
    expect(within(characterCard).getByRole("img", { name: new RegExp(`Moneywise personality ${code}`) }))
      .toHaveAttribute("src", expect.stringContaining(code));
    expect(within(characterCard).getByText(personality.name)).toBeInTheDocument();

    for (const [heading, items] of [
      ["Your Financial Strengths", personality.strengths],
      ["Your Blind Spots", personality.blindSpots],
      ["Ways to Stretch", personality.growthSuggestions],
    ] as const) {
      const card = screen.getByRole("heading", { level: 2, name: heading }).closest("article") as HTMLElement;
      const entries = within(card).getAllByRole("listitem");
      expect(entries).toHaveLength(4);
      for (const [index, item] of items.entries()) {
        expect(within(entries[index]).getByText(item.label)).toBeInTheDocument();
        expect(within(entries[index]).getByText(item.description)).toBeInTheDocument();
        if (item.relatedLessonId) {
          const lesson = getLesson(item.relatedLessonId as Parameters<typeof getLesson>[0]);
          expect(within(entries[index]).getByRole("link", { name: `Related lesson: ${lesson.title}` }))
            .toHaveAttribute("href", `#${lesson.path}`);
        }
      }
    }
  });
});
