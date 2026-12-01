export const compoundGrowthSources = [
  {
    title: "Investor.gov: Compound Interest Calculator",
    url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator",
  },
  {
    title: "Investor.gov: What is Risk?",
    url: "https://www.investor.gov/introduction-investing/investing-basics/what-risk",
  },
] as const;

export const compoundGrowthDefaults = {
  startingBalance: 500,
  monthlyContribution: 100,
  years: 10,
  annualReturnPercent: 5,
} as const;
