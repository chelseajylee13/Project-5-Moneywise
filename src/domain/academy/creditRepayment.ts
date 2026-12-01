import { roundCurrency } from "./money";

export type CreditPaymentStrategy = "full" | "fixed" | "minimum";
export type CreditRepaymentStatus = "paid-off" | "payment-too-low" | "over-model-limit";

export interface CreditRepaymentInputs {
  readonly initialBalance: number;
  readonly annualAprPercent: number;
  readonly strategy: CreditPaymentStrategy;
  readonly fixedMonthlyPayment: number;
}

export interface CreditRepaymentResult {
  readonly status: CreditRepaymentStatus;
  readonly payoffMonths: number | null;
  readonly totalInterest: number;
  readonly totalRepaid: number;
  readonly firstPayment: number;
  readonly firstMonthInterest: number;
}

const MAX_MODEL_MONTHS = 600;
const MINIMUM_PAYMENT_PERCENT = 0.03;
const MINIMUM_PAYMENT_FLOOR = 35;

export function calculateCreditRepayment(
  inputs: CreditRepaymentInputs,
): CreditRepaymentResult {
  if (!Number.isFinite(inputs.initialBalance) || inputs.initialBalance < 0) {
    throw new RangeError("Initial balance must be a non-negative finite number.");
  }
  if (!Number.isFinite(inputs.annualAprPercent) || inputs.annualAprPercent < 0 || inputs.annualAprPercent > 100) {
    throw new RangeError("APR must be between 0% and 100%.");
  }
  if (!Number.isFinite(inputs.fixedMonthlyPayment) || inputs.fixedMonthlyPayment < 0) {
    throw new RangeError("Monthly payment must be a non-negative finite number.");
  }

  if (inputs.initialBalance === 0) {
    return {
      status: "paid-off",
      payoffMonths: 0,
      totalInterest: 0,
      totalRepaid: 0,
      firstPayment: 0,
      firstMonthInterest: 0,
    };
  }

  if (inputs.strategy === "full") {
    return {
      status: "paid-off",
      payoffMonths: 1,
      totalInterest: 0,
      totalRepaid: roundCurrency(inputs.initialBalance),
      firstPayment: roundCurrency(inputs.initialBalance),
      firstMonthInterest: 0,
    };
  }

  const monthlyRate = inputs.annualAprPercent / 100 / 12;
  let balance = inputs.initialBalance;
  let totalInterest = 0;
  let totalRepaid = 0;
  let firstPayment = 0;
  let firstMonthInterest = 0;

  for (let month = 1; month <= MAX_MODEL_MONTHS; month += 1) {
    const interest = balance * monthlyRate;
    const statementBalance = balance + interest;
    const scheduledPayment = inputs.strategy === "fixed"
      ? inputs.fixedMonthlyPayment
      : Math.max(statementBalance * MINIMUM_PAYMENT_PERCENT, MINIMUM_PAYMENT_FLOOR);
    const payment = Math.min(statementBalance, scheduledPayment);

    if (month === 1) {
      firstPayment = payment;
      firstMonthInterest = interest;
    }

    if (payment <= interest && statementBalance > payment) {
      return {
        status: "payment-too-low",
        payoffMonths: null,
        totalInterest: roundCurrency(interest),
        totalRepaid: 0,
        firstPayment: roundCurrency(firstPayment),
        firstMonthInterest: roundCurrency(firstMonthInterest),
      };
    }

    balance = statementBalance - payment;
    totalInterest += interest;
    totalRepaid += payment;

    if (balance < 0.005) {
      return {
        status: "paid-off",
        payoffMonths: month,
        totalInterest: roundCurrency(totalInterest),
        totalRepaid: roundCurrency(totalRepaid),
        firstPayment: roundCurrency(firstPayment),
        firstMonthInterest: roundCurrency(firstMonthInterest),
      };
    }
  }

  return {
    status: "over-model-limit",
    payoffMonths: null,
    totalInterest: roundCurrency(totalInterest),
    totalRepaid: roundCurrency(totalRepaid),
    firstPayment: roundCurrency(firstPayment),
    firstMonthInterest: roundCurrency(firstMonthInterest),
  };
}

export const creditMinimumPaymentAssumption = {
  percent: MINIMUM_PAYMENT_PERCENT,
  floor: MINIMUM_PAYMENT_FLOOR,
  maximumMonths: MAX_MODEL_MONTHS,
} as const;

