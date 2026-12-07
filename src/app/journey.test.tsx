import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AppRouter } from "./AppRouter";
import { assessmentQuestions } from "../content/assessment/questions";
import { assessmentStorageKey, saveAssessmentAnswers } from "../storage/assessmentStorage";
import { academyProgressStorageKey } from "../storage/academyProgressStorage";

describe("Moneywise core journey", () => {
  beforeEach(() => {
    window.location.hash = "#/assessment/1";
    window.scrollTo = vi.fn();
  });

  afterEach(() => vi.restoreAllMocks());

  it("blocks an unanswered question and explains how to recover", async () => {
    const user = userEvent.setup();
    render(<AppRouter />);

    expect(screen.getByRole("progressbar", { name: "Assessment progress" })).toHaveAttribute("value", "1");
    expect(document.querySelector(".assessment-progress-track span")).toHaveStyle({ width: "5%" });

    await user.click(screen.getByRole("button", { name: "Next" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Choose a response before continuing.",
    );
    expect(window.location.hash).toBe("#/assessment/1");
  });

  it("preserves an edited answer when navigating back", async () => {
    const user = userEvent.setup();
    render(<AppRouter />);

    await user.click(screen.getByRole("radio", { name: "Strongly agree" }));
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("progressbar", { name: "Assessment progress" })).toHaveAttribute("value", "2");
    expect(document.querySelector(".assessment-progress-track span")).toHaveStyle({ width: "10%" });
    await user.click(screen.getByRole("button", { name: "Back" }));

    expect(screen.getByRole("radio", { name: "Strongly agree" })).toBeChecked();
  });

  it("supports selecting a response from the keyboard", async () => {
    const user = userEvent.setup();
    render(<AppRouter />);

    const firstOption = screen.getByRole("radio", { name: "Strongly disagree" });
    firstOption.focus();
    await user.keyboard("[Space]");

    expect(firstOption).toBeChecked();
  });

  it("introduces both assessment sections and reports progress out of 20", () => {
    const firstSection = render(<AppRouter />);

    expect(screen.getByText("Question 1 of 20")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Let's talk about your money habits." })).toBeInTheDocument();
    expect(screen.queryByText("What feels like you?")).not.toBeInTheDocument();

    firstSection.unmount();
    saveAssessmentAnswers(Object.fromEntries(
      assessmentQuestions.slice(0, 8).map((question) => [question.id, question.responseOptions[0].value]),
    ));
    window.location.hash = "#/assessment/9";
    render(<AppRouter />);

    expect(screen.getByText("Question 9 of 20")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Now, what would you do?" })).toBeInTheDocument();
  });

  it("completes all 20 questions and reaches results and recommendations", async () => {
    const user = userEvent.setup();
    render(<AppRouter />);

    for (let index = 0; index < assessmentQuestions.length; index += 1) {
      const options = screen.getAllByRole("radio");
      await user.click(options[0]);
      await user.click(
        screen.getByRole("button", {
          name: index === assessmentQuestions.length - 1 ? "See my result" : "Next",
        }),
      );
    }

    expect(
      screen.getByRole("heading", { name: "The Architect" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /3D illustration of The Architect, Moneywise personality SAPC/ })).toHaveAttribute("src", expect.stringContaining("SAPC"));
    expect(document.querySelectorAll(".character-card-reveal")).toHaveLength(1);
    expect(screen.getByText("SAPC", { selector: ".personality-code" })).toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(5);
    expect(
      screen.getByText("How was my result calculated?"),
    ).toBeInTheDocument();
    expect(screen.getByText("UNDERSTANDING YOUR RESULTS")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "What your money personality means." })).toBeInTheDocument();
    expect(screen.getByText("Your responses reveal how you approach four key areas of money management. Each dimension represents a preference, not a right or wrong answer.")).toBeInTheDocument();

    await user.click(
      screen.getByRole("link", { name: "Continue to my learning path" }),
    );

    expect(
      screen.getByRole("heading", { name: "Start where your responses connect." }),
    ).toBeInTheDocument();
    expect(screen.getByText("Your First Paycheck & Employer Match")).toBeInTheDocument();
  });

  it("restores a saved response after the application remounts", async () => {
    const user = userEvent.setup();
    const firstRender = render(<AppRouter />);

    await user.click(screen.getByRole("radio", { name: "Strongly agree" }));
    firstRender.unmount();
    render(<AppRouter />);

    expect(screen.getByRole("radio", { name: "Strongly agree" })).toBeChecked();
  });

  it("recalculates a result from saved answers and starts a confirmed retake", async () => {
    const user = userEvent.setup();
    const completeAnswers = Object.fromEntries(
      assessmentQuestions.map((question) => [question.id, question.responseOptions[0].value]),
    );
    saveAssessmentAnswers(completeAnswers);
    window.location.hash = "#/results";

    render(<AppRouter />);

    expect(screen.getByRole("heading", { name: "The Architect" })).toBeInTheDocument();
    expect(document.querySelector(".character-card-reveal")).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Moneywise personality SAPC/ })).toHaveAttribute("src", expect.stringContaining("SAPC"));
    await user.click(screen.getByRole("button", { name: "Retake Assessment" }));
    expect(screen.getByRole("alertdialog")).toHaveTextContent("replace your saved assessment answers and result");
    await user.click(screen.getByRole("button", { name: "Start New Assessment" }));

    expect(localStorage.getItem(assessmentStorageKey)).toBeNull();
    expect(window.location.hash).toBe("#/assessment/1");
    expect(screen.getByText("Question 1 of 20")).toBeInTheDocument();
    expect(screen.getAllByRole("radio").every((option) => !(option as HTMLInputElement).checked)).toBe(true);
  });

  it("opens saved results from Assessment navigation and the landing CTA after remount", async () => {
    const user = userEvent.setup();
    const completeAnswers = Object.fromEntries(
      assessmentQuestions.map((question) => [question.id, question.responseOptions[0].value]),
    );
    saveAssessmentAnswers(completeAnswers);
    window.location.hash = "#/academy";
    const firstRender = render(<AppRouter />);

    await user.click(screen.getByRole("link", { name: "Assessment" }));
    expect(window.location.hash).toBe("#/results");
    expect(document.querySelector(".character-card-reveal")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The Architect" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Moneywise personality SAPC/ })).toHaveAttribute("src", expect.stringContaining("SAPC"));
    firstRender.unmount();

    window.location.hash = "#/";
    render(<AppRouter />);
    expect(screen.getByRole("link", { name: "Discover My Type" })).toHaveAttribute("href", "#/results");
    await user.click(screen.getByRole("link", { name: "Discover My Type" }));
    expect(screen.getByRole("heading", { name: "The Architect" })).toBeInTheDocument();
    expect(document.querySelector(".character-card-reveal")).not.toBeInTheDocument();
    expect(localStorage.getItem(assessmentStorageKey)).toContain("SE1");
  });

  it("keeps a partial assessment and routes unfinished deep links to the first unanswered question", async () => {
    saveAssessmentAnswers({ SE1: 2 });
    window.location.hash = "#/assessment/20";
    render(<AppRouter />);

    expect(window.location.hash).toBe("#/assessment/2");
    expect(screen.getByText("Question 2 of 20")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Assessment" })).toHaveAttribute("href", "#/assessment/1");
    expect(localStorage.getItem(assessmentStorageKey)).toContain('"SE1":2');
  });

  it("preserves answers and Academy progress when a retake is canceled, then keeps Academy progress on confirmation", async () => {
    const user = userEvent.setup();
    const completeAnswers = Object.fromEntries(
      assessmentQuestions.map((question) => [question.id, question.responseOptions[0].value]),
    );
    saveAssessmentAnswers(completeAnswers);
    localStorage.setItem(academyProgressStorageKey, JSON.stringify({ version: 1, completedLessonIds: ["saving-money"] }));
    window.location.hash = "#/results";
    render(<AppRouter />);
    const savedAnswers = localStorage.getItem(assessmentStorageKey);

    await user.click(screen.getByRole("button", { name: "Retake Assessment" }));
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.getByRole("heading", { name: "The Architect" })).toBeInTheDocument();
    expect(localStorage.getItem(assessmentStorageKey)).toBe(savedAnswers);
    await user.click(screen.getByRole("button", { name: "Retake Assessment" }));
    await user.click(screen.getByRole("button", { name: "Start New Assessment" }));
    expect(localStorage.getItem(assessmentStorageKey)).toBeNull();
    expect(localStorage.getItem(academyProgressStorageKey)).toContain("saving-money");
  });

  it("recalculates a different profile after a confirmed retake", async () => {
    const user = userEvent.setup();
    saveAssessmentAnswers(Object.fromEntries(
      assessmentQuestions.map((question) => [question.id, question.responseOptions[0].value]),
    ));
    window.location.hash = "#/results";
    render(<AppRouter />);
    await user.click(screen.getByRole("button", { name: "Retake Assessment" }));
    await user.click(screen.getByRole("button", { name: "Start New Assessment" }));

    for (let index = 0; index < assessmentQuestions.length; index += 1) {
      const options = screen.getAllByRole("radio");
      await user.click(options[options.length - 1]);
      await user.click(screen.getByRole("button", { name: index === 19 ? "See my result" : "Next" }));
    }

    expect(screen.queryByRole("heading", { name: "The Architect" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(document.querySelectorAll(".character-card-reveal")).toHaveLength(1);
    expect(document.querySelector(".character-card-back img"))
      .toHaveAttribute("src", expect.stringContaining("moneywise-logo.png"));
    await user.click(screen.getByRole("link", { name: "Academy" }));
    await user.click(screen.getByRole("link", { name: "Assessment" }));
    expect(document.querySelector(".character-card-reveal")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(assessmentStorageKey) ?? "{}").answers).toHaveProperty("SE1");
  });

  it("replays only on explicit Assessment navigation, including from Results", async () => {
    saveAssessmentAnswers(Object.fromEntries(
      assessmentQuestions.map((question) => [question.id, question.responseOptions[0].value]),
    ));
    window.location.hash = "#/results";
    const user = userEvent.setup();
    render(<AppRouter />);
    const initialCard = document.querySelector(".character-card-scene");
    expect(initialCard).not.toHaveClass("character-card-reveal");

    await user.click(screen.getByRole("link", { name: "Assessment" }));
    const firstReveal = document.querySelector(".character-card-scene");
    expect(firstReveal).toHaveClass("character-card-reveal");
    expect(firstReveal).not.toBe(initialCard);

    await user.click(screen.getByText("How was my result calculated?"));
    expect(document.querySelector(".character-card-scene")).toBe(firstReveal);

    await user.click(screen.getByRole("link", { name: "Assessment" }));
    const secondReveal = document.querySelector(".character-card-scene");
    expect(secondReveal).toHaveClass("character-card-reveal");
    expect(secondReveal).not.toBe(firstReveal);
  });

  it("keeps the assessment usable and explains when browser storage cannot save", async () => {
    saveAssessmentAnswers({ SE1: 2 });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked"); });
    const user = userEvent.setup();
    render(<AppRouter />);

    expect(screen.getByText(/Browser storage is unavailable/)).toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: "Strongly agree" }));
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Question 2 of 20")).toBeInTheDocument();
    expect(screen.getByText(/may be lost after a refresh/)).toBeInTheDocument();
  });

  it("shows The Optimizer with the SAFO character for a saved result", () => {
    const firstPole = { SE: true, AI: true, PF: false, CO: false };
    const completeAnswers = Object.fromEntries(
      assessmentQuestions.map((question) => [
        question.id,
        question.reverse
          ? firstPole[question.dimension] ? 2 : -2
          : firstPole[question.dimension] ? -2 : 2,
      ]),
    );
    saveAssessmentAnswers(completeAnswers);
    window.location.hash = "#/results";

    render(<AppRouter />);

    expect(screen.getByRole("heading", { name: "The Optimizer" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /The Optimizer, Moneywise personality SAFO/ })).toHaveAttribute("src", expect.stringContaining("SAFO"));
    expect(screen.getByText("SAFO", { selector: ".personality-code" })).toBeInTheDocument();
  });

  it("moves focus to main content after route navigation", async () => {
    const user = userEvent.setup();
    window.location.hash = "#/";
    render(<AppRouter />);

    const academyLink = screen.getByRole("link", { name: "Browse the Academy" });
    academyLink.focus();
    await user.click(academyLink);

    expect(screen.getByRole("main")).toHaveFocus();
    expect(screen.getByRole("heading", { name: "Make money make sense." })).toBeInTheDocument();
  });
});
