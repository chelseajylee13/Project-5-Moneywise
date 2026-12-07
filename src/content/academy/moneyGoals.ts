export const moneyGoalDefaults = {
  goalName: "Weekend trip",
  targetAmount: 1200,
  amountSaved: 300,
  timelineMonths: 10,
  monthlyContribution: 100,
  unexpectedExpense: 0,
} as const;

export const smartGoalSlides = [
  { id: "specific", label: "Specific", icon: "◎", question: "What are you saving for?", explanation: "Name what the money is for.", example: "I want to save for a trip." },
  { id: "measurable", label: "Measurable", icon: "#", question: "How much do you need?", explanation: "Choose an amount you can track.", example: "I want to save $1,200 for a trip." },
  { id: "achievable", label: "Achievable", icon: "✓", question: "Does this fit your budget?", explanation: "Check the target against your available cash flow.", example: "I'll aim for $120 per month, if my budget allows." },
  { id: "relevant", label: "Relevant", icon: "★", question: "Why does this goal matter?", explanation: "Connect it to something that matters to you.", example: "This trip is important to me, so I'll prioritize it." },
  { id: "time-bound", label: "Time-bound", icon: "◷", question: "When do you want to reach your goal?", explanation: "Choose a timeline you can revisit.", example: "I want to save $1,200 for a trip in 10 months." },
] as const;

export const goalExampleComparison = {
  unclear: "I want to save more.",
  specific: "I want to save $1,200 for a trip in 10 months.",
} as const;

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
