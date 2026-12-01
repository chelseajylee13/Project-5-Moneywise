import { roundCurrency } from "./money";

export interface SavingsPlanInputs {
  readonly monthlyIncome: number;
  readonly essentialExpenses: number;
  readonly flexibleSpending: number;
  readonly plannedSavings: number;
}

export interface SavingsPlanResult {
  readonly totalSpending: number;
  readonly totalAllocated: number;
  readonly availableAfterPlan: number;
  readonly shortfall: number;
  readonly savingsRatePercent: number | null;
  readonly projections: {
    readonly threeMonths: number;
    readonly sixMonths: number;
    readonly twelveMonths: number;
  };
}

export function calculateSavingsPlan(inputs: SavingsPlanInputs): SavingsPlanResult {
  for (const [name, value] of Object.entries(inputs)) {
    if (!Number.isFinite(value) || value < 0) {
      throw new RangeError(`${name} must be a non-negative finite number.`);
    }
  }

  const totalSpending = inputs.essentialExpenses + inputs.flexibleSpending;
  const totalAllocated = totalSpending + inputs.plannedSavings;
  const difference = inputs.monthlyIncome - totalAllocated;

  return {
    totalSpending: roundCurrency(totalSpending),
    totalAllocated: roundCurrency(totalAllocated),
    availableAfterPlan: roundCurrency(Math.max(0, difference)),
    shortfall: roundCurrency(Math.max(0, -difference)),
    savingsRatePercent: inputs.monthlyIncome === 0
      ? null
      : Math.round((inputs.plannedSavings / inputs.monthlyIncome) * 1000) / 10,
    projections: {
      threeMonths: roundCurrency(inputs.plannedSavings * 3),
      sixMonths: roundCurrency(inputs.plannedSavings * 6),
      twelveMonths: roundCurrency(inputs.plannedSavings * 12),
    },
  };
}

