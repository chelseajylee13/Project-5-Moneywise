import { describe, expect, it } from "vitest";

import { calculateCreditRepayment } from "./creditRepayment";

describe("calculateCreditRepayment", () => {
  it("models the disclosed full-statement grace-period example without interest", () => {
    expect(calculateCreditRepayment({ initialBalance: 300, annualAprPercent: 24, strategy: "full", fixedMonthlyPayment: 0 })).toEqual({
      status: "paid-off",
      payoffMonths: 1,
      totalInterest: 0,
      totalRepaid: 300,
      firstPayment: 300,
      firstMonthInterest: 0,
    });
  });

  it("calculates fixed monthly repayment with interest before month-end payment", () => {
    const result = calculateCreditRepayment({ initialBalance: 300, annualAprPercent: 12, strategy: "fixed", fixedMonthlyPayment: 100 });
    expect(result.status).toBe("paid-off");
    expect(result.payoffMonths).toBe(4);
    expect(result.totalInterest).toBe(6.14);
    expect(result.totalRepaid).toBe(306.14);
    expect(result.firstMonthInterest).toBe(3);
  });

  it("uses the explicit minimum-payment assumption and costs more than a larger payment", () => {
    const minimum = calculateCreditRepayment({ initialBalance: 300, annualAprPercent: 24, strategy: "minimum", fixedMonthlyPayment: 75 });
    const partial = calculateCreditRepayment({ initialBalance: 300, annualAprPercent: 24, strategy: "fixed", fixedMonthlyPayment: 75 });
    expect(minimum.status).toBe("paid-off");
    expect(minimum.payoffMonths).toBeGreaterThan(partial.payoffMonths ?? 0);
    expect(minimum.totalInterest).toBeGreaterThan(partial.totalInterest);
    expect(minimum.firstPayment).toBe(35);
  });

  it("detects a payment that does not cover modeled interest", () => {
    const result = calculateCreditRepayment({ initialBalance: 1000, annualAprPercent: 24, strategy: "fixed", fixedMonthlyPayment: 10 });
    expect(result.status).toBe("payment-too-low");
    expect(result.payoffMonths).toBeNull();
    expect(result.firstMonthInterest).toBe(20);
  });

  it("stops at the bounded model limit rather than looping indefinitely", () => {
    const result = calculateCreditRepayment({ initialBalance: 1000, annualAprPercent: 12, strategy: "fixed", fixedMonthlyPayment: 10.01 });
    expect(result.status).toBe("over-model-limit");
    expect(result.payoffMonths).toBeNull();
  });

  it("handles zero balances and rejects invalid inputs", () => {
    expect(calculateCreditRepayment({ initialBalance: 0, annualAprPercent: 24, strategy: "minimum", fixedMonthlyPayment: 0 }).payoffMonths).toBe(0);
    expect(() => calculateCreditRepayment({ initialBalance: -1, annualAprPercent: 24, strategy: "full", fixedMonthlyPayment: 0 })).toThrow(RangeError);
    expect(() => calculateCreditRepayment({ initialBalance: 1, annualAprPercent: 101, strategy: "full", fixedMonthlyPayment: 0 })).toThrow(RangeError);
  });
});
