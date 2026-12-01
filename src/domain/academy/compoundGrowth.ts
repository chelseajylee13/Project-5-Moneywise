function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export interface CompoundGrowthInputs {
  readonly startingBalance: number;
  readonly monthlyContribution: number;
  readonly years: number;
  readonly annualReturnPercent: number;
}

export interface CompoundGrowthYear {
  readonly year: number;
  readonly totalContributed: number;
  readonly modeledGrowth: number;
  readonly endingBalance: number;
}

export interface CompoundGrowthResult {
  readonly endingBalance: number;
  readonly totalContributed: number;
  readonly modeledGrowth: number;
  readonly yearlyBreakdown: readonly CompoundGrowthYear[];
}

function validateInputs(inputs: CompoundGrowthInputs) {
  const { startingBalance, monthlyContribution, years, annualReturnPercent } = inputs;

  if (!Number.isFinite(startingBalance) || startingBalance < 0) {
    throw new RangeError("Starting balance must be a non-negative finite number.");
  }
  if (!Number.isFinite(monthlyContribution) || monthlyContribution < 0) {
    throw new RangeError("Monthly contribution must be a non-negative finite number.");
  }
  if (!Number.isInteger(years) || years < 1 || years > 100) {
    throw new RangeError("Years must be a whole number between 1 and 100.");
  }
  if (!Number.isFinite(annualReturnPercent) || annualReturnPercent < -100 || annualReturnPercent > 100) {
    throw new RangeError("Annual return must be between -100% and 100%.");
  }
}

export function calculateCompoundGrowth(inputs: CompoundGrowthInputs): CompoundGrowthResult {
  validateInputs(inputs);

  const monthlyRate = inputs.annualReturnPercent / 100 / 12;
  let balance = inputs.startingBalance;
  let totalContributed = inputs.startingBalance;
  const yearlyBreakdown: CompoundGrowthYear[] = [];

  for (let month = 1; month <= inputs.years * 12; month += 1) {
    balance *= 1 + monthlyRate;
    balance += inputs.monthlyContribution;
    totalContributed += inputs.monthlyContribution;

    if (month % 12 === 0) {
      yearlyBreakdown.push({
        year: month / 12,
        totalContributed: roundCurrency(totalContributed),
        modeledGrowth: roundCurrency(balance - totalContributed),
        endingBalance: roundCurrency(balance),
      });
    }
  }

  return {
    endingBalance: roundCurrency(balance),
    totalContributed: roundCurrency(totalContributed),
    modeledGrowth: roundCurrency(balance - totalContributed),
    yearlyBreakdown,
  };
}

