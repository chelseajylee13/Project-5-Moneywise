import { describe, expect, it } from "vitest";

import { calculateMoneyGoal } from "./moneyGoal";

describe("calculateMoneyGoal", () => {
  it("calculates a transparent monthly and weekly goal", () => {
    const result = calculateMoneyGoal({
      targetAmount: 1200,
      amountSaved: 300,
      timelineMonths: 10,
      monthlyContribution: 100,
      unexpectedExpense: 0,
    });

    expect(result).toEqual({
      adjustedAmountSaved: 300,
      remainingAmount: 900,
      requiredMonthlySavings: 90,
      weeklyEquivalent: 20.77,
      progressPercent: 25,
      estimatedCompletionMonths: 9,
      isComplete: false,
    });
  });

  it("models an unexpected expense as a reduction in the saved amount", () => {
    const result = calculateMoneyGoal({
      targetAmount: 1200,
      amountSaved: 300,
      timelineMonths: 10,
      monthlyContribution: 100,
      unexpectedExpense: 200,
    });

    expect(result.adjustedAmountSaved).toBe(100);
    expect(result.remainingAmount).toBe(1100);
    expect(result.requiredMonthlySavings).toBe(110);
    expect(result.estimatedCompletionMonths).toBe(11);
  });

  it("handles completed and zero-dollar goals", () => {
    const complete = calculateMoneyGoal({ targetAmount: 1000, amountSaved: 1200, timelineMonths: 6, monthlyContribution: 0, unexpectedExpense: 0 });
    expect(complete.remainingAmount).toBe(0);
    expect(complete.progressPercent).toBe(100);
    expect(complete.estimatedCompletionMonths).toBe(0);
    expect(complete.isComplete).toBe(true);

    const zeroGoal = calculateMoneyGoal({ targetAmount: 0, amountSaved: 0, timelineMonths: 1, monthlyContribution: 0, unexpectedExpense: 0 });
    expect(zeroGoal.progressPercent).toBe(100);
  });

  it("handles a zero contribution without inventing a completion date", () => {
    const result = calculateMoneyGoal({ targetAmount: 500, amountSaved: 0, timelineMonths: 5, monthlyContribution: 0, unexpectedExpense: 0 });
    expect(result.estimatedCompletionMonths).toBeNull();
  });

  it("rejects invalid amounts and timelines", () => {
    expect(() => calculateMoneyGoal({ targetAmount: -1, amountSaved: 0, timelineMonths: 1, monthlyContribution: 0, unexpectedExpense: 0 })).toThrow(RangeError);
    expect(() => calculateMoneyGoal({ targetAmount: 1, amountSaved: 0, timelineMonths: 0, monthlyContribution: 0, unexpectedExpense: 0 })).toThrow(RangeError);
    expect(() => calculateMoneyGoal({ targetAmount: 1, amountSaved: 0, timelineMonths: 1.5, monthlyContribution: 0, unexpectedExpense: 0 })).toThrow(RangeError);
  });
});
