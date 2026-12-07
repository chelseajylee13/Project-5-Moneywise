export type RetirementAccountId =
  | "traditional-401k"
  | "roth-401k"
  | "traditional-ira"
  | "roth-ira";

export interface RetirementAccountComparison {
  readonly id: RetirementAccountId;
  readonly name: string;
  readonly openedThrough: string;
  readonly contribution: string;
  readonly taxTiming: string;
  readonly employerMatch: string;
  readonly investing: string;
}

export interface RetirementScenario {
  readonly id: "first-job" | "workplace-plan" | "individual-ira";
  readonly label: string;
  readonly title: string;
  readonly situation: string;
  readonly learningFocus: string;
  readonly questions: readonly string[];
  readonly relevantAccounts: readonly RetirementAccountId[];
}

export const retirementConcepts = [
  { id: "traditional", label: "Traditional", definition: "Generally shifts income tax later. The exact treatment depends on the account and a person's circumstances." },
  { id: "roth", label: "Roth", definition: "Generally uses money included in taxable income now, with tax-free qualified withdrawals later." },
  { id: "contribution", label: "Contribution", definition: "Money an employee, individual, or employer adds to an account." },
  { id: "investment-growth", label: "Investment Growth", definition: "Change in value after money is invested. Growth can be positive or negative and is not guaranteed." },
] as const;

export const retirementScenarios: readonly RetirementScenario[] = [
  {
    id: "first-job",
    label: "First job",
    title: "Maya starts a part-time campus job",
    situation:
      "Maya is 19 and has never had workplace benefits. Before comparing account names, she needs to find out whether her employer offers a retirement plan and whether she is eligible to join it.",
    learningFocus:
      "A job does not automatically mean access to a 401(k). The employer's plan documents explain eligibility, available traditional or Roth features, and whether a match exists.",
    questions: [
      "Does this employer offer a retirement plan?",
      "When could Maya participate?",
      "Would money contributed to the account be invested automatically or require a selection?",
    ],
    relevantAccounts: ["traditional-401k", "roth-401k"],
  },
  {
    id: "workplace-plan",
    label: "401(k) offer",
    title: "Andre reviews a new employer's 401(k)",
    situation:
      "Andre is 23 and his employer offers both traditional and Roth 401(k) contributions. The plan also describes a possible employer match, so he wants to separate his own contribution from the employer's contribution.",
    learningFocus:
      "Traditional and Roth describe general tax timing, not two different employers. Both options can live inside the same workplace plan, and any match follows the plan's rules.",
    questions: [
      "What traditional and Roth choices does the plan offer?",
      "What contribution is required before any employer match is added?",
      "Which investments are available inside the plan?",
    ],
    relevantAccounts: ["traditional-401k", "roth-401k"],
  },
  {
    id: "individual-ira",
    label: "Open an IRA",
    title: "Nia explores an account outside work",
    situation:
      "Nia is 22 and wants to learn about an account she could open with a financial institution rather than through an employer. She compares traditional and Roth IRAs without assuming either is automatically the right choice.",
    learningFocus:
      "An IRA is individually opened. It does not include an employer match, and contributing cash is separate from choosing investments inside the account.",
    questions: [
      "Does Nia meet the current eligibility rules for contributing?",
      "How does the general tax timing differ between traditional and Roth?",
      "What investments and fees would the account provider offer?",
    ],
    relevantAccounts: ["traditional-ira", "roth-ira"],
  },
];

export const retirementAccountComparisons: readonly RetirementAccountComparison[] = [
  {
    id: "traditional-401k",
    name: "Traditional 401(k)",
    openedThrough: "An employer that offers this workplace plan feature.",
    contribution: "An employee directs part of eligible pay into the plan through payroll.",
    taxTiming: "Contributions are generally made before federal income tax; withdrawals are generally taxable.",
    employerMatch: "A match may be available if the plan offers one. The formula and conditions are plan-specific.",
    investing: "The plan provides investment choices or a default. Account growth depends on what is invested and how it performs.",
  },
  {
    id: "roth-401k",
    name: "Roth 401(k)",
    openedThrough: "An employer plan that includes a designated Roth feature.",
    contribution: "An employee directs part of eligible pay into the designated Roth account through payroll.",
    taxTiming: "Contributions are included in current taxable income; qualified withdrawals are generally tax-free.",
    employerMatch: "A match may be available if the plan offers one. Match rules and tax treatment follow the plan and current law.",
    investing: "The plan provides investment choices or a default. Roth describes tax treatment, not the investment itself.",
  },
  {
    id: "traditional-ira",
    name: "Traditional IRA",
    openedThrough: "An individual opens it through a financial institution; it is not a workplace plan.",
    contribution: "The individual contributes, subject to current eligibility and tax rules.",
    taxTiming: "A contribution may be deductible if the person qualifies; taxable withdrawals generally occur later.",
    employerMatch: "No employer match. It is individually opened and funded.",
    investing: "The owner chooses from investments offered by the provider. Depositing money alone may leave it as cash.",
  },
  {
    id: "roth-ira",
    name: "Roth IRA",
    openedThrough: "An individual opens it through a financial institution; it is not a workplace plan.",
    contribution: "The individual contributes if they meet current compensation and income rules.",
    taxTiming: "Contributions are not deductible; qualified withdrawals are generally tax-free.",
    employerMatch: "No employer match. It is individually opened and funded.",
    investing: "The owner chooses from investments offered by the provider. Roth describes tax treatment, not the investment itself.",
  },
];

export const retirementLessonSources = [
  {
    title: "IRS: 401(k) plan overview",
    url: "https://www.irs.gov/retirement-plans/plan-sponsor/401k-plan-overview",
  },
  {
    title: "IRS: Roth account in your retirement plan",
    url: "https://www.irs.gov/retirement-plans/roth-acct-in-your-retirement-plan",
  },
  {
    title: "IRS: Traditional and Roth IRAs",
    url: "https://www.irs.gov/retirement-plans/traditional-and-roth-iras",
  },
  {
    title: "Investor.gov: Individual Retirement Accounts (IRAs)",
    url: "https://www.investor.gov/introduction-investing/investing-basics/investment-accounts/tax-advantaged-accounts/retirement-savings/individual-retirement-accounts-iras",
  },
] as const;
