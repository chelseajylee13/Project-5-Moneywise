import { describe, expect, it } from "vitest";

import { calculateSavingsPlan } from "./savingsPlan";

describe("calculateSavingsPlan", () => {
  it("calculates spending, remaining money, savings rate, and projections", () => {
    const result = calculateSavingsPlan({
      monthlyIncome: 2400,
      essentialExpenses: 1450,
      flexibleSpending: 550,
      plannedSavings: 200,
    });

    expect(result).toEqual({
      totalSpending: 2000,
      totalAllocated: 2200,
      availableAfterPlan: 200,
      shortfall: 0,
      savingsRatePercent: 8.3,
      projections: { threeMonths: 600, sixMonths: 1200, twelveMonths: 2400 },
    });
  });

  it("reports a shortfall without presenting a negative amount as available", () => {
    const result = calculateSavingsPlan({
      monthlyIncome: 1000,
      essentialExpenses: 900,
      flexibleSpending: 200,
      plannedSavings: 100,
    });

    expect(result.availableAfterPlan).toBe(0);
    expect(result.shortfall).toBe(200);
  });

  it("does not manufacture a percentage when income is zero", () => {
    expect(calculateSavingsPlan({
      monthlyIncome: 0,
      essentialExpenses: 0,
      flexibleSpending: 0,
      plannedSavings: 0,
    }).savingsRatePercent).toBeNull();
  });

  it("rejects negative and non-finite inputs", () => {
    expect(() => calculateSavingsPlan({ monthlyIncome: -1, essentialExpenses: 0, flexibleSpending: 0, plannedSavings: 0 })).toThrow(RangeError);
    expect(() => calculateSavingsPlan({ monthlyIncome: 1, essentialExpenses: Number.NaN, flexibleSpending: 0, plannedSavings: 0 })).toThrow(RangeError);
  });
});
