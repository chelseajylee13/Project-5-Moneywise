export const creditCardDefaults = {
  initialBalance: 300,
  annualAprPercent: 24,
  fixedMonthlyPayment: 75,
} as const;

export const creditTerms = [
  { id: "apr", label: "APR", definition: "Annual percentage rate: a yearly expression of the price of borrowing, excluding some fees." },
  { id: "statement-balance", label: "Statement Balance", definition: "The amount shown when a billing cycle closes." },
  { id: "current-balance", label: "Current Balance", definition: "The account balance now; it can include activity after the statement closed." },
  { id: "minimum-payment", label: "Minimum Payment", definition: "The smallest amount the issuer requires by the due date under the card agreement." },
  { id: "due-date", label: "Due Date", definition: "The date by which the issuer must receive at least the required payment." },
  { id: "grace-period", label: "Grace Period", definition: "A period when eligible purchases may avoid interest if the agreement provides one and its conditions are met." },
] as const;

export const creditCardSources = [
  {
    title: "CFPB: What is a grace period for a credit card?",
    url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-grace-period-for-a-credit-card-en-47/",
  },
  {
    title: "CFPB: How credit card interest is calculated",
    url: "https://www.consumerfinance.gov/ask-cfpb/how-does-my-credit-card-company-calculate-the-amount-of-interest-i-owe-en-51/",
  },
  {
    title: "CFPB: Know Before You Owe—credit cards",
    url: "https://www.consumerfinance.gov/data-research/credit-card-data/know-you-owe-credit-cards/",
  },
  {
    title: "FDIC: Money Smart for Young Adults",
    url: "https://www.fdic.gov/consumer-resource-center/money-smart-young-adults",
  },
] as const;
