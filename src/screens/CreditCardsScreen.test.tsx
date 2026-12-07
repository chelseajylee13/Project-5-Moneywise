import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { AcademyProgressProvider } from "../app/AcademyProgressContext";
import { CreditCardsScreen } from "./CreditCardsScreen";

function renderLesson() {
  return render(<MemoryRouter><AcademyProgressProvider><CreditCardsScreen /></AcademyProgressProvider></MemoryRouter>);
}

describe("CreditCardsScreen", () => {
  it("compares full, partial, and modeled minimum approaches", () => {
    renderLesson();
    const results = screen.getByRole("region", { name: "Credit repayment estimate" });
    expect(within(results).getByText("Estimated interest paid").parentElement).toHaveTextContent("$0.00");

    fireEvent.click(screen.getByRole("radio", { name: "Make a fixed partial payment" }));
    expect(within(results).getByText("Estimated payoff time").parentElement).not.toHaveTextContent("1 month");
    expect(within(results).getByText("Estimated interest paid").parentElement).not.toHaveTextContent("$0.00");

    fireEvent.click(screen.getByRole("radio", { name: "Use the modeled minimum-payment strategy" }));
    expect(within(results).getByText("First modeled payment").parentElement).toHaveTextContent("$35.00");
  });

  it("warns when a fixed payment cannot reduce the balance", () => {
    renderLesson();
    fireEvent.change(screen.getByRole("spinbutton", { name: "Initial balance" }), { target: { value: "1000" } });
    fireEvent.change(screen.getByRole("spinbutton", { name: "Fixed partial monthly payment" }), { target: { value: "10" } });
    fireEvent.click(screen.getByRole("radio", { name: "Make a fixed partial payment" }));
    expect(screen.getByRole("alert")).toHaveTextContent("does not cover the first month’s estimated interest");
  });

  it("keeps the grace-period qualification below the flashcards", () => {
    renderLesson();
    expect(screen.getByRole("region", { name: "Credit card terms" })).toBeInTheDocument();
    expect(screen.getByText(/Grace periods and interest rules depend on the agreement and account history/)).toBeInTheDocument();
  });
});
