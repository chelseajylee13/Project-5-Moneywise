import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { creditTerms } from "../../content/academy/creditCards";
import { retirementConcepts } from "../../content/academy/retirementAccounts";
import { LearningFlashcards } from "./LearningFlashcards";

describe("LearningFlashcards", () => {
  it.each([
    ["Credit card terms", creditTerms],
    ["Retirement account concepts", retirementConcepts],
  ] as const)("reveals every original definition in %s", async (groupLabel, items) => {
    const user = userEvent.setup();
    render(<LearningFlashcards items={items} groupLabel={groupLabel} />);
    const region = screen.getByRole("region", { name: groupLabel });

    for (const [index, item] of items.entries()) {
      expect(within(region).getByText(`${index + 1} of ${items.length}`)).toBeInTheDocument();
      const card = within(region).getByRole("button", { name: `Reveal definition of ${item.label}` });
      expect(card.querySelector(".flashcard-back")).toHaveAttribute("aria-hidden", "true");
      await user.click(card);
      expect(within(card).getByText(item.definition)).toBeInTheDocument();
      expect(card.querySelector(".flashcard-back")).toHaveAttribute("aria-hidden", "false");
      if (index < items.length - 1) await user.click(within(region).getByRole("button", { name: "Next" }));
    }

    expect(within(region).getByRole("button", { name: "Review Again" })).toBeInTheDocument();
    await user.click(within(region).getByRole("button", { name: "Review Again" }));
    expect(within(region).getByText(`1 of ${items.length}`)).toBeInTheDocument();
    expect(within(region).getByRole("button", { name: `Reveal definition of ${items[0].label}` })).toHaveAttribute("aria-pressed", "false");
  });

  it("flips back, resets on navigation, and shows all terms on request", async () => {
    const user = userEvent.setup();
    render(<LearningFlashcards items={creditTerms} groupLabel="Credit card terms" />);
    const region = screen.getByRole("region", { name: "Credit card terms" });

    await user.click(within(region).getByRole("button", { name: "Reveal definition of APR" }));
    await user.click(within(region).getByRole("button", { name: "Flip back to APR" }));
    expect(within(region).getByRole("button", { name: "Reveal definition of APR" })).toHaveAttribute("aria-pressed", "false");
    await user.click(within(region).getByRole("button", { name: "Next" }));
    expect(within(region).getByRole("button", { name: "Reveal definition of Statement Balance" })).toHaveAttribute("aria-pressed", "false");
    await user.click(within(region).getByRole("button", { name: "Previous" }));
    expect(within(region).getByRole("button", { name: "Reveal definition of APR" })).toBeInTheDocument();

    await user.click(within(region).getByRole("button", { name: "View All Terms" }));
    const list = region.querySelector(".learning-terms-list") as HTMLElement;
    expect(list).not.toHaveAttribute("hidden");
    expect(within(list).getAllByRole("term")).toHaveLength(creditTerms.length);
    await user.click(within(region).getByRole("button", { name: "Hide All Terms" }));
    expect(list).toHaveAttribute("hidden");
  });

  it("supports Enter and Space on the flashcard button", async () => {
    const user = userEvent.setup();
    render(<LearningFlashcards items={retirementConcepts} groupLabel="Retirement account concepts" />);
    const card = screen.getByRole("button", { name: "Reveal definition of Traditional" });
    card.focus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("button", { name: "Flip back to Traditional" })).toHaveAttribute("aria-pressed", "true");
    await user.keyboard("[Space]");
    expect(screen.getByRole("button", { name: "Reveal definition of Traditional" })).toHaveAttribute("aria-pressed", "false");
  });
});
