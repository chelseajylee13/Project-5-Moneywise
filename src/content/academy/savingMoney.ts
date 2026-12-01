export const savingPlanDefaults = {
  monthlyIncome: 2400,
  essentialExpenses: 1450,
  flexibleSpending: 550,
  plannedSavings: 200,
} as const;

export const savingMethods = [
  {
    id: "503020",
    name: "50/30/20 guideline",
    description: "A flexible starting point that groups take-home income into needs, wants, and saving or debt payments.",
    example: "On $2,400 of take-home income, the guideline would begin with $1,200 for needs, $720 for wants, and $480 for saving or debt—but real needs may not fit those percentages.",
    advantage: "Offers a quick way to see the whole picture.",
    limitation: "Housing, caregiving, health costs, and lower income can make the percentages unrealistic.",
    fit: "Someone who wants a broad starting framework, not a fixed rule.",
  },
  {
    id: "pay-first",
    name: "Pay yourself first",
    description: "Choose a manageable saving amount after payday while still protecting essential bills.",
    example: "Jordan moves $25 to savings after each paycheck, then reviews the amount when work hours change.",
    advantage: "Makes saving intentional instead of depending only on leftovers.",
    limitation: "The amount must leave enough for bills and everyday cash flow.",
    fit: "Someone with reasonably predictable pay who prefers a simple routine.",
  },
  {
    id: "automatic",
    name: "Automatic savings",
    description: "Schedule a recurring transfer for an amount and date that fit your cash flow.",
    example: "Avery schedules $15 the day after each payday and sets a reminder to check the account balance first.",
    advantage: "Reduces the need to remember each transfer.",
    limitation: "Poor timing can contribute to overdrafts or missed bills.",
    fit: "Someone with regular deposits who monitors when bills leave the account.",
  },
  {
    id: "small-habit",
    name: "Small savings habit",
    description: "Start with a repeatable amount and adjust when circumstances change.",
    example: "Saving $10 each week adds up to $520 over 52 weeks before any interest.",
    advantage: "A small amount may feel more manageable and still builds consistency.",
    limitation: "It may take longer to reach a larger goal.",
    fit: "Someone with limited or changing room in their budget.",
  },
] as const;

export const savingMoneySources = [
  {
    title: "CFPB: An essential guide to building an emergency fund",
    url: "https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/",
  },
  {
    title: "CFPB: Your Money, Your Goals toolkit",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  },
  {
    title: "FDIC: Money Smart for Young Adults",
    url: "https://www.fdic.gov/consumer-resource-center/money-smart-young-adults",
  },
] as const;
