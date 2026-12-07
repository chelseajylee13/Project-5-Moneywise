import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { RetirementAccountsScreen } from "./RetirementAccountsScreen";
import { AcademyProgressProvider } from "../app/AcademyProgressContext";

function renderLesson() {
  return render(
    <MemoryRouter>
      <AcademyProgressProvider><RetirementAccountsScreen /></AcademyProgressProvider>
    </MemoryRouter>,
  );
}

describe("RetirementAccountsScreen", () => {
  it("presents all four accounts and the complete lesson structure", () => {
    renderLesson();

    expect(screen.getByRole("heading", { name: "Retirement Accounts Explained" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Understand|See an Example|Interact|Reflect/ })).toHaveLength(4);

    const table = screen.getByRole("table");
    for (const account of ["Traditional 401(k)", "Roth 401(k)", "Traditional IRA", "Roth IRA"]) {
      expect(within(table).getByRole("rowheader", { name: new RegExp(account.replace(/[()]/g, "\\$&")) })).toBeInTheDocument();
    }
  });

  it("changes the situation and account emphasis when a scenario tab is selected", async () => {
    const user = userEvent.setup();
    renderLesson();

    expect(screen.getByRole("heading", { name: "Maya starts a part-time campus job" })).toBeInTheDocument();
    expect(screen.getAllByText("In focus")).toHaveLength(2);

    await user.click(screen.getByRole("tab", { name: "Open an IRA" }));

    expect(screen.getByRole("heading", { name: "Nia explores an account outside work" })).toBeInTheDocument();
    expect(screen.getByText(/An IRA is individually opened/)).toBeInTheDocument();
    expect(within(screen.getByRole("rowheader", { name: /Traditional IRA/ })).getByText("In focus")).toBeInTheDocument();
    expect(within(screen.getByRole("rowheader", { name: /Roth IRA/ })).getByText("In focus")).toBeInTheDocument();
  });

  it("supports arrow-key navigation between scenario tabs", async () => {
    const user = userEvent.setup();
    renderLesson();

    const firstTab = screen.getByRole("tab", { name: "First job" });
    firstTab.focus();
    await user.keyboard("[ArrowRight]");

    const nextTab = screen.getByRole("tab", { name: "401(k) offer" });
    expect(nextTab).toHaveFocus();
    expect(nextTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("heading", { name: "Andre reviews a new employer's 401(k)" })).toBeInTheDocument();
  });

  it("keeps the contribution-versus-investment explanation below the flashcards", () => {
    renderLesson();
    expect(screen.getByRole("region", { name: "Retirement account concepts" })).toBeInTheDocument();
    expect(screen.getByText(/Contributing and investing are two steps/)).toBeInTheDocument();
  });
});
