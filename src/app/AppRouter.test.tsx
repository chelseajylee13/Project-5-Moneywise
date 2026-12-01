import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";

import { AppRouter } from "./AppRouter";
import { academyProgressStorageKey } from "../storage/academyProgressStorage";

describe("AppRouter", () => {
  beforeEach(() => {
    window.location.hash = "#/";
  });

  it("renders the Moneywise landing route", () => {
    render(<AppRouter />);

    expect(
      screen.getByRole("heading", { name: "Meet the way you think about money." }),
    ).toBeInTheDocument();
  });

  it("provides a recovery path for an unknown route", () => {
    window.location.hash = "#/not-a-route";
    render(<AppRouter />);

    expect(screen.getByRole("heading", { name: "That page is not available." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Return home" })).toHaveAttribute("href", "#/");
  });

  it("routes directly to the Retirement Accounts lesson", () => {
    window.location.hash = "#/academy/retirement-accounts";
    render(<AppRouter />);

    expect(screen.getByRole("heading", { name: "Retirement Accounts Explained" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "First job" })).toHaveAttribute("aria-selected", "true");
  });

  it("routes directly to the Compound Growth lesson", () => {
    window.location.hash = "#/academy/compound-growth";
    render(<AppRouter />);

    expect(screen.getByRole("heading", { name: "The Power of Compound Growth" })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "Hypothetical annual return" })).toHaveValue("5");
  });

  it.each([
    ["#/academy/saving-money", "Saving Money, Made Simple"],
    ["#/academy/money-goals", "Your Money, Your Goals"],
    ["#/academy/credit-cards", "Credit Cards Without the Confusion"],
  ])("routes directly to %s", (hash, heading) => {
    window.location.hash = hash;
    render(<AppRouter />);
    expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
  });

  it("keeps the lesson route when a progress control is used", async () => {
    const user = userEvent.setup();
    window.location.hash = "#/academy/compound-growth";
    render(<AppRouter />);

    await user.click(screen.getByRole("button", { name: "Interact" }));

    expect(window.location.hash).toBe("#/academy/compound-growth");
    expect(screen.getByRole("heading", { name: "The Power of Compound Growth" })).toBeInTheDocument();
  });

  it("offers a working route for every Academy lesson", () => {
    window.location.hash = "#/academy";
    render(<AppRouter />);

    expect(screen.getAllByRole("link", { name: "Start lesson" })).toHaveLength(6);
    expect(within(screen.getByRole("heading", { name: "Your First Paycheck & Employer Match" }).closest("article")!).getByRole("link", { name: "Start lesson" })).toHaveAttribute("href", "#/academy/first-paycheck");
    expect(within(screen.getByRole("heading", { name: "Retirement Accounts Explained" }).closest("article")!).getByRole("link", { name: "Start lesson" })).toHaveAttribute("href", "#/academy/retirement-accounts");
    expect(within(screen.getByRole("heading", { name: "The Power of Compound Growth" }).closest("article")!).getByRole("link", { name: "Start lesson" })).toHaveAttribute("href", "#/academy/compound-growth");
  });

  it.each([
    ["#/academy/first-paycheck", "Your First Paycheck & Employer Match"],
    ["#/academy/saving-money", "Saving Money, Made Simple"],
    ["#/academy/money-goals", "Your Money, Your Goals"],
    ["#/academy/credit-cards", "Credit Cards Without the Confusion"],
    ["#/academy/retirement-accounts", "Retirement Accounts Explained"],
    ["#/academy/compound-growth", "The Power of Compound Growth"],
  ])("gives %s the shared four-step and completion controls", (hash, heading) => {
    window.location.hash = hash;
    render(<AppRouter />);

    expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Understand|See an Example|Interact|Reflect/ })).toHaveLength(4);
    expect(screen.getByRole("button", { name: "Mark Lesson Complete" })).toHaveAttribute("aria-pressed", "false");
  });

  it("persists, displays, reverses, and resets explicit lesson completion", async () => {
    const user = userEvent.setup();
    window.location.hash = "#/academy";
    render(<AppRouter />);

    expect(screen.getByText("0 of 6 lessons completed.")).toBeInTheDocument();
    const savingCard = screen.getByRole("heading", { name: "Saving Money, Made Simple" }).closest("article")!;
    await user.click(within(savingCard).getByRole("link", { name: "Start lesson" }));
    await user.click(screen.getByRole("button", { name: "Mark Lesson Complete" }));
    expect(localStorage.getItem(academyProgressStorageKey)).toContain("saving-money");

    await user.click(screen.getByRole("link", { name: "Academy" }));
    expect(screen.getByText("1 of 6 lessons completed.")).toBeInTheDocument();
    expect(within(screen.getByRole("heading", { name: "Saving Money, Made Simple" }).closest("article")!).getByText("Completed")).toBeInTheDocument();

    await user.click(within(screen.getByRole("heading", { name: "Saving Money, Made Simple" }).closest("article")!).getByRole("link", { name: "Start lesson" }));
    await user.click(screen.getByRole("button", { name: "Mark Lesson Incomplete" }));
    await user.click(screen.getByRole("link", { name: "Academy" }));
    expect(screen.getByText("0 of 6 lessons completed.")).toBeInTheDocument();

    await user.click(within(screen.getByRole("heading", { name: "Your Money, Your Goals" }).closest("article")!).getByRole("link", { name: "Start lesson" }));
    await user.click(screen.getByRole("button", { name: "Mark Lesson Complete" }));
    await user.click(screen.getByRole("link", { name: "Academy" }));
    await user.click(screen.getByRole("button", { name: "Reset Academy progress" }));
    expect(screen.getByText("0 of 6 lessons completed.")).toBeInTheDocument();
    expect(localStorage.getItem(academyProgressStorageKey)).toBeNull();
  });

  it("follows browser Back and Forward history between routes", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "#/" );
    render(<AppRouter />);

    await user.click(screen.getByRole("link", { name: "Browse the Academy" }));
    expect(window.location.hash).toBe("#/academy");

    act(() => window.history.back());
    await waitFor(() => expect(window.location.hash).toBe("#/"));
    expect(screen.getByRole("heading", { name: "Meet the way you think about money." })).toBeInTheDocument();

    act(() => window.history.forward());
    await waitFor(() => expect(window.location.hash).toBe("#/academy"));
    expect(screen.getByRole("heading", { name: "Practical concepts, one clear step at a time." })).toBeInTheDocument();
  });
});
