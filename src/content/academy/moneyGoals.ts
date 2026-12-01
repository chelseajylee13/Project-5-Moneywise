export const moneyGoalDefaults = {
  goalName: "Weekend trip",
  targetAmount: 1200,
  amountSaved: 300,
  timelineMonths: 10,
  monthlyContribution: 100,
  unexpectedExpense: 0,
} as const;

export const smartGoalTerms = [
  ["Specific", "Name what the money is for."],
  ["Measurable", "Choose an amount you can track."],
  ["Achievable", "Check the target against your available cash flow."],
  ["Relevant", "Connect it to something that matters to you."],
  ["Time-bound", "Choose a timeline you can revisit."],
] as const;

export const moneyGoalsSources = [
  {
    title: "CFPB: Your Money, Your Goals toolkit",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  },
  {
    title: "FDIC: Money Smart for Young Adults",
    url: "https://www.fdic.gov/consumer-resource-center/money-smart-young-adults",
  },
] as const;
