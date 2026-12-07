import type { LessonId } from "../../content/academy/lessons";

import firstPaycheck from "../../academy/Your First Paycheck & Employer Match.png";
import savingMoney from "../../academy/Saving Money, Made Simple.png";
import moneyGoals from "../../academy/Your Money, Your Goals.png";
import creditCards from "../../academy/Credit Cards Without the Confusion.png";
import retirementAccounts from "../../academy/Retirement Accounts Explained.png";
import compoundGrowth from "../../academy/The Power of Compound Growth.png";

export const lessonIllustrations = {
  "first-paycheck": firstPaycheck,
  "saving-money": savingMoney,
  "money-goals": moneyGoals,
  "credit-cards": creditCards,
  "retirement-accounts": retirementAccounts,
  "compound-growth": compoundGrowth,
} satisfies Record<LessonId, string>;
