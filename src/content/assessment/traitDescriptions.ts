import type { DimensionId } from "../../domain/assessment/types";

export const traitDescriptions: Readonly<Record<DimensionId, readonly [string, string]>> = {
  SE: [
    "You feel more comfortable saving money and building a financial cushion.",
    "You value using money to enjoy experiences and make meaningful memories.",
  ],
  AI: [
    "You like comparing prices, numbers, and options before deciding.",
    "You often trust your instincts and what feels right when making a decision.",
  ],
  PF: [
    "You like organizing your money and knowing what to expect ahead of time.",
    "You prefer keeping your options open and adjusting plans as life changes.",
  ],
  CO: [
    "You feel more comfortable with familiar financial options and proven methods.",
    "You're open to trying new money tools and approaches when they seem useful.",
  ],
};
