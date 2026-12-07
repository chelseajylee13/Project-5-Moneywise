import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { AcademyProgressProvider } from "../app/AcademyProgressContext";
import { MoneyGoalsScreen } from "./MoneyGoalsScreen";

function renderLesson() {
  return render(<MemoryRouter><AcademyProgressProvider><MoneyGoalsScreen /></AcademyProgressProvider></MemoryRouter>);
}

describe("MoneyGoalsScreen", () => {
  it("updates targets, progress, and the unexpected-expense scenario", () => {
    renderLesson();
    const results = screen.getByRole("region", { name: "Money goal results" });
    expect(within(results).getByText("Required each month").parentElement).toHaveTextContent("$90");
    expect(within(results).getByText("Goal reached").parentElement).toHaveTextContent("25%");

    fireEvent.click(screen.getByRole("button", { name: "Try a $200 unexpected expense" }));
    expect(within(results).getByText("Saved after what-if expense").parentElement).toHaveTextContent("$100");
    expect(within(results).getByText("Required each month").parentElement).toHaveTextContent("$110");
  });

  it("shows a clear error for an invalid timeline", () => {
    renderLesson();
    fireEvent.change(screen.getByRole("spinbutton", { name: "Desired timeline in months" }), { target: { value: "0" } });
    expect(screen.getByRole("alert")).toHaveTextContent("whole timeline from 1 to 600 months");
  });

  it("keeps the goal calculator and lesson completion independent of the slides", async () => {
    const user = userEvent.setup();
    renderLesson();
    const results = screen.getByRole("region", { name: "Money goal results" });
    const completion = screen.getByRole("button", { name: "Mark Lesson Complete" });

    for (let index = 0; index < 4; index += 1) {
      await user.click(screen.getByRole("button", { name: "Next Step" }));
    }

    expect(screen.getByRole("heading", { name: "The completed example" })).toBeInTheDocument();
    expect(within(results).getByText("Required each month").parentElement).toHaveTextContent("$90");
    expect(completion).toHaveAttribute("aria-pressed", "false");
    await user.click(screen.getByRole("button", { name: "Start Over" }));
    expect(within(results).getByText("Required each month").parentElement).toHaveTextContent("$90");
    expect(completion).toHaveAttribute("aria-pressed", "false");
  });
});
