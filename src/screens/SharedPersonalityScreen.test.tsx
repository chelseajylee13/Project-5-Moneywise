import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppRouter } from "../app/AppRouter";
import { assessmentQuestions } from "../content/assessment/questions";
import { personalityCodes, personalityRecords } from "../content/assessment/personalities";
import { assessmentStorageKey, saveAssessmentAnswers } from "../storage/assessmentStorage";

describe("public shared personality route", () => {
  it.each(personalityCodes)("shows the matching public profile for %s without saved answers", (code) => {
    window.location.hash = `#/shared/${code}`;
    render(<AppRouter />);

    const profile = personalityRecords[code];
    expect(screen.getByRole("heading", { level: 1, name: profile.name })).toBeInTheDocument();
    expect(screen.getByText(profile.description)).toBeInTheDocument();
    expect(screen.getByText(/not your own assessment result/i)).toBeInTheDocument();
    const card = document.querySelector(".result-character") as HTMLElement;
    expect(within(card).getByText(code)).toBeInTheDocument();
    expect(within(card).getByRole("img", { name: new RegExp(`Moneywise personality ${code}`) }))
      .toHaveAttribute("src", expect.stringContaining(code));
    expect(screen.getByRole("link", { name: "Discover Your Money Personality" }))
      .toHaveAttribute("href", "#/");
    expect(screen.queryByRole("button", { name: "Share My Results" })).not.toBeInTheDocument();
    expect(localStorage.getItem(assessmentStorageKey)).toBeNull();
  });

  it("preserves the visitor's existing saved assessment", () => {
    saveAssessmentAnswers(Object.fromEntries(
      assessmentQuestions.map((question) => [question.id, question.responseOptions[0].value]),
    ));
    const saved = localStorage.getItem(assessmentStorageKey);
    window.location.hash = "#/shared/EAFO";
    render(<AppRouter />);
    expect(screen.getByRole("heading", { name: "The Experimenter" })).toBeInTheDocument();
    expect(localStorage.getItem(assessmentStorageKey)).toBe(saved);
  });

  it.each(["XXXX", "eafo", "EAFOextra", "%20"]) ("handles unsupported code %s", (code) => {
    window.location.hash = `#/shared/${code}`;
    render(<AppRouter />);
    expect(screen.getByRole("heading", { name: "That personality link is not available." }))
      .toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Return to Moneywise" })).toHaveAttribute("href", "#/");
  });
});
