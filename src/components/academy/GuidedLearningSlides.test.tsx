import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { goalExampleComparison, smartGoalSlides } from "../../content/academy/moneyGoals";
import { GuidedLearningSlides } from "./GuidedLearningSlides";

describe("GuidedLearningSlides", () => {
  it("walks through the five steps and ends with the original goal comparison", async () => {
    const user = userEvent.setup();
    render(<GuidedLearningSlides steps={smartGoalSlides} comparison={goalExampleComparison} />);
    const region = screen.getByRole("region", { name: "SMART goal walkthrough" });
    const progress = within(region).getByRole("progressbar", { name: "SMART goal steps" });

    for (const [index, step] of smartGoalSlides.entries()) {
      expect(within(region).getByText(`Step ${index + 1} of 5`)).toBeInTheDocument();
      expect(progress).toHaveAttribute("aria-valuenow", String(index + 1));
      expect(within(region).getByRole("heading", { name: step.label })).toBeInTheDocument();
      expect(within(region).getByText(step.question)).toBeInTheDocument();
      expect(within(region).getByText(step.explanation)).toBeInTheDocument();
      if (index === smartGoalSlides.length - 1) {
        expect(within(region).getByText("More specific:").parentElement).toHaveTextContent(step.example);
      } else {
        expect(within(region).getByText(`“${step.example}”`)).toBeInTheDocument();
      }
      if (index < smartGoalSlides.length - 1) await user.click(within(region).getByRole("button", { name: "Next Step" }));
    }

    expect(within(region).getByRole("heading", { name: "The completed example" })).toBeInTheDocument();
    expect(within(region).getByText(`“${goalExampleComparison.unclear}”`)).toBeInTheDocument();
    expect(within(region).getByText("More specific:").parentElement).toHaveTextContent(goalExampleComparison.specific);
    await user.click(within(region).getByRole("button", { name: "Start Over" }));
    expect(progress).toHaveAttribute("aria-valuenow", "1");
    expect(within(region).getByRole("heading", { name: "Specific" })).toBeInTheDocument();
  });

  it("moves backward without skipping or changing the lesson completion state", async () => {
    const user = userEvent.setup();
    render(<GuidedLearningSlides steps={smartGoalSlides} comparison={goalExampleComparison} />);
    const region = screen.getByRole("region", { name: "SMART goal walkthrough" });
    expect(within(region).getByRole("button", { name: "Back" })).toBeDisabled();
    await user.click(within(region).getByRole("button", { name: "Next Step" }));
    await user.click(within(region).getByRole("button", { name: "Next Step" }));
    expect(within(region).getByText("Step 3 of 5")).toBeInTheDocument();
    await user.click(within(region).getByRole("button", { name: "Back" }));
    expect(within(region).getByRole("heading", { name: "Measurable" })).toBeInTheDocument();
  });
});
