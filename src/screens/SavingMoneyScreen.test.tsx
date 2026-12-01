import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { AcademyProgressProvider } from "../app/AcademyProgressContext";
import { SavingMoneyScreen } from "./SavingMoneyScreen";

function renderLesson() {
  return render(<MemoryRouter><AcademyProgressProvider><SavingMoneyScreen /></AcademyProgressProvider></MemoryRouter>);
}

describe("SavingMoneyScreen", () => {
  it("updates the fictional plan immediately and never presents a negative available amount", () => {
    renderLesson();
    const results = screen.getByRole("region", { name: "Savings plan results" });
    expect(within(results).getByText("Available after expenses and savings").parentElement).toHaveTextContent("$200");
    expect(within(results).getByText("8.3%")).toBeInTheDocument();

    fireEvent.change(screen.getByRole("spinbutton", { name: "Essential expenses" }), { target: { value: "2500" } });

    expect(screen.getByRole("alert")).toHaveTextContent("$850 over income");
    expect(within(results).getByText("Available after expenses and savings").parentElement).toHaveTextContent("$0");
  });

  it("changes method content and provides ungated knowledge feedback", () => {
    renderLesson();
    expect(screen.getByRole("button", { name: "Mark Lesson Complete" })).toBeInTheDocument();
    fireEvent.change(screen.getByRole("combobox", { name: "Explore a saving method" }), { target: { value: "small-habit" } });
    expect(screen.getByRole("heading", { name: "Small savings habit" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("radio", { name: "Adjust the amount and review it later" }));
    expect(screen.getByRole("status")).toHaveTextContent("That’s it");
  });
});
