import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AppRouter } from "./AppRouter";
import { assessmentQuestions } from "../content/assessment/questions";
import { assessmentStorageKey, saveAssessmentAnswers } from "../storage/assessmentStorage";

describe("Moneywise core journey", () => {
  beforeEach(() => {
    window.location.hash = "#/assessment/1";
    window.scrollTo = vi.fn();
  });

  it("blocks an unanswered question and explains how to recover", async () => {
    const user = userEvent.setup();
    render(<AppRouter />);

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
      screen.getByRole("heading", { name: "The Method Maker" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /3D illustration of The Method Maker, Moneywise personality SAPC/ })).toHaveAttribute("src", expect.stringContaining("SAPC"));
    expect(screen.getByText("SAPC", { selector: ".personality-code" })).toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(5);
    expect(
      screen.getByText("How was my result calculated?"),
    ).toBeInTheDocument();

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

  it("recalculates a result from saved answers and clears them on restart", async () => {
    const user = userEvent.setup();
    const completeAnswers = Object.fromEntries(
      assessmentQuestions.map((question) => [question.id, question.responseOptions[0].value]),
    );
    saveAssessmentAnswers(completeAnswers);
    window.location.hash = "#/results";

    render(<AppRouter />);

    expect(screen.getByRole("heading", { name: "The Method Maker" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Moneywise personality SAPC/ })).toHaveAttribute("src", expect.stringContaining("SAPC"));
    await user.click(screen.getByRole("button", { name: "Restart and clear saved answers" }));

    expect(localStorage.getItem(assessmentStorageKey)).toBeNull();
    expect(window.location.hash).toBe("#/assessment/1");
    expect(screen.getByText("Question 1 of 20")).toBeInTheDocument();
  });

  it("moves focus to main content after route navigation", async () => {
    const user = userEvent.setup();
    window.location.hash = "#/";
    render(<AppRouter />);

    const academyLink = screen.getByRole("link", { name: "Browse the Academy" });
    academyLink.focus();
    await user.click(academyLink);

    expect(screen.getByRole("main")).toHaveFocus();
    expect(screen.getByRole("heading", { name: "Practical concepts, one clear step at a time." })).toBeInTheDocument();
  });
});
