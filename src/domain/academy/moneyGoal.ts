import { roundCurrency } from "./money";

export interface MoneyGoalInputs {
  readonly targetAmount: number;
  readonly amountSaved: number;
  readonly timelineMonths: number;
  readonly monthlyContribution: number;
  readonly unexpectedExpense: number;
}

export interface MoneyGoalResult {
  readonly adjustedAmountSaved: number;
  readonly remainingAmount: number;
  readonly requiredMonthlySavings: number;
  readonly weeklyEquivalent: number;
  readonly progressPercent: number;
  readonly estimatedCompletionMonths: number | null;
  readonly isComplete: boolean;
}

export function calculateMoneyGoal(inputs: MoneyGoalInputs): MoneyGoalResult {
  const moneyValues = [
    inputs.targetAmount,
    inputs.amountSaved,
    inputs.monthlyContribution,
    inputs.unexpectedExpense,
  ];
  if (moneyValues.some((value) => !Number.isFinite(value) || value < 0)) {
    throw new RangeError("Goal amounts must be non-negative finite numbers.");
  }
  if (!Number.isInteger(inputs.timelineMonths) || inputs.timelineMonths < 1 || inputs.timelineMonths > 600) {
    throw new RangeError("Timeline must be a whole number between 1 and 600 months.");
  }

  const adjustedAmountSaved = Math.max(0, inputs.amountSaved - inputs.unexpectedExpense);
  const remainingAmount = Math.max(0, inputs.targetAmount - adjustedAmountSaved);
  const requiredMonthlySavings = remainingAmount / inputs.timelineMonths;
  const progressPercent = inputs.targetAmount === 0
    ? 100
    : Math.min(100, (adjustedAmountSaved / inputs.targetAmount) * 100);

  return {
    adjustedAmountSaved: roundCurrency(adjustedAmountSaved),
    remainingAmount: roundCurrency(remainingAmount),
    requiredMonthlySavings: roundCurrency(requiredMonthlySavings),
    weeklyEquivalent: roundCurrency((requiredMonthlySavings * 12) / 52),
    progressPercent: Math.round(progressPercent * 10) / 10,
    estimatedCompletionMonths: remainingAmount === 0
      ? 0
      : inputs.monthlyContribution > 0
        ? Math.ceil(remainingAmount / inputs.monthlyContribution)
        : null,
    isComplete: remainingAmount === 0,
  };
}

