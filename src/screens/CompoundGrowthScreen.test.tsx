import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { CompoundGrowthScreen } from "./CompoundGrowthScreen";
import { AcademyProgressProvider } from "../app/AcademyProgressContext";

function renderLesson() {
  return render(
    <MemoryRouter>
      <AcademyProgressProvider><CompoundGrowthScreen /></AcademyProgressProvider>
    </MemoryRouter>,
  );
}

describe("CompoundGrowthScreen", () => {
  it("updates the result and yearly table immediately from the model inputs", () => {
    renderLesson();

    fireEvent.change(screen.getByRole("slider", { name: "Starting balance" }), { target: { value: "0" } });
    fireEvent.change(screen.getByRole("slider", { name: "Monthly contribution" }), { target: { value: "100" } });
    fireEvent.change(screen.getByRole("slider", { name: "Number of years" }), { target: { value: "1" } });
    fireEvent.change(screen.getByRole("slider", { name: "Hypothetical annual return" }), { target: { value: "0" } });

    const results = screen.getByRole("region", { name: "Compound growth results" });
    expect(within(results).getByText("Ending balance").parentElement).toHaveTextContent("$1,200");
    expect(within(results).getByText("Total money contributed").parentElement).toHaveTextContent("$1,200");
    expect(within(results).getByText("Modeled investment growth").parentElement).toHaveTextContent("$0");

    const table = screen.getByRole("table");
    expect(within(table).getAllByRole("row")).toHaveLength(2);
    expect(within(table).getByRole("rowheader", { name: "1" }).parentElement).toHaveTextContent("$1,200.00");
  });

  it("provides text equivalents for the visual breakdown and assumptions", () => {
    renderLesson();

    expect(screen.getByRole("img", { name: /Breakdown:/ })).toHaveAccessibleName(/contributed.*modeled growth.*ending balance/i);
    expect(screen.getByText(/annual return is divided by 12/i)).toBeInTheDocument();
    expect(screen.getByText(/Real investment returns change over time/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Investor.gov: Compound Interest Calculator" })).toBeInTheDocument();
  });
});
