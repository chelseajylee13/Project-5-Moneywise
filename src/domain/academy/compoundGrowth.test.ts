import { describe, expect, it } from "vitest";

import { calculateCompoundGrowth } from "./compoundGrowth";

describe("calculateCompoundGrowth", () => {
  it("applies monthly compounding before each end-of-month contribution", () => {
    const result = calculateCompoundGrowth({
      startingBalance: 1000,
      monthlyContribution: 100,
      years: 1,
      annualReturnPercent: 12,
    });

    expect(result).toMatchObject({
      endingBalance: 2395.08,
      totalContributed: 2200,
      modeledGrowth: 195.08,
    });
    expect(result.yearlyBreakdown).toEqual([
      { year: 1, endingBalance: 2395.08, totalContributed: 2200, modeledGrowth: 195.08 },
    ]);
  });

  it("separates contributions from growth when the modeled return is zero", () => {
    const result = calculateCompoundGrowth({
      startingBalance: 0,
      monthlyContribution: 100,
      years: 2,
      annualReturnPercent: 0,
    });

    expect(result.endingBalance).toBe(2400);
    expect(result.totalContributed).toBe(2400);
    expect(result.modeledGrowth).toBe(0);
    expect(result.yearlyBreakdown).toHaveLength(2);
  });

  it("supports a zero monthly contribution and a hypothetical loss", () => {
    const result = calculateCompoundGrowth({
      startingBalance: 1000,
      monthlyContribution: 0,
      years: 1,
      annualReturnPercent: -12,
    });

    expect(result.endingBalance).toBe(886.38);
    expect(result.totalContributed).toBe(1000);
    expect(result.modeledGrowth).toBe(-113.62);
  });

  it.each([
    [{ startingBalance: -1, monthlyContribution: 0, years: 1, annualReturnPercent: 0 }, "Starting balance"],
    [{ startingBalance: 0, monthlyContribution: -1, years: 1, annualReturnPercent: 0 }, "Monthly contribution"],
    [{ startingBalance: 0, monthlyContribution: 0, years: 0, annualReturnPercent: 0 }, "Years"],
    [{ startingBalance: 0, monthlyContribution: 0, years: 1.5, annualReturnPercent: 0 }, "Years"],
    [{ startingBalance: 0, monthlyContribution: 0, years: 1, annualReturnPercent: 101 }, "Annual return"],
  ] as const)("rejects invalid input %#", (inputs, message) => {
    expect(() => calculateCompoundGrowth(inputs)).toThrow(message);
  });
});
