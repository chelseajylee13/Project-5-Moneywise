import { routePaths } from "../../app/routePaths";

export type LessonId =
  | "first-paycheck"
  | "saving-money"
  | "money-goals"
  | "credit-cards"
  | "retirement-accounts"
  | "compound-growth";

export interface LessonSummary {
  readonly id: LessonId;
  readonly title: string;
  readonly summary: string;
  readonly preview: string;
  readonly estimatedTime: string;
  readonly path: string;
}

export const lessonCatalog: readonly LessonSummary[] = [
  {
    id: "first-paycheck",
    title: "Your First Paycheck & Employer Match",
    summary: "See how gross pay, deductions, take-home pay, and a fictional 401(k) match connect.",
    preview: "Adjust a retirement contribution and watch the paycheck trade-offs update.",
    estimatedTime: "6 minutes",
    path: routePaths.firstPaycheck,
  },
  {
    id: "saving-money",
    title: "Saving Money, Made Simple",
    summary: "Build a realistic saving routine around the income and expenses available to you.",
    preview: "Compare flexible saving methods and make a fictional monthly plan.",
    estimatedTime: "8 minutes",
    path: routePaths.savingMoney,
  },
  {
    id: "money-goals",
    title: "Your Money, Your Goals",
    summary: "Turn a meaningful short- or long-term goal into manageable saving steps.",
    preview: "Adjust a goal, timeline, and monthly amount to see how the plan changes.",
    estimatedTime: "8 minutes",
    path: routePaths.moneyGoals,
  },
  {
    id: "credit-cards",
    title: "Credit Cards Without the Confusion",
    summary: "Understand card balances, APR, repayment choices, and the possible cost of interest.",
    preview: "Compare three ways to repay a fictional purchase with a transparent model.",
    estimatedTime: "9 minutes",
    path: routePaths.creditCards,
  },
  {
    id: "retirement-accounts",
    title: "Retirement Accounts Explained",
    summary: "Compare workplace plans, traditional and Roth choices, and IRAs without the jargon.",
    preview: "Learn what changes between account types and which questions to ask.",
    estimatedTime: "7 minutes",
    path: routePaths.retirementAccounts,
  },
  {
    id: "compound-growth",
    title: "The Power of Compound Growth",
    summary: "Explore how time, contributions, and hypothetical returns can shape long-term growth.",
    preview: "Separate what you contribute from hypothetical investment growth.",
    estimatedTime: "8 minutes",
    path: routePaths.compoundGrowth,
  },
];

export function getLesson(id: LessonId): LessonSummary {
  const lesson = lessonCatalog.find((item) => item.id === id);
  if (!lesson) {
    throw new Error(`Unknown lesson: ${id}`);
  }
  return lesson;
}
