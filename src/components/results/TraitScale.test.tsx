import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { assessmentQuestions } from "../../content/assessment/questions";
import {
  getQualitativeInterpretation,
  scoreAssessment,
  type DimensionScore,
  type ResponseValue,
} from "../../domain/assessment";
import { TraitScale } from "./TraitScale";

function scoreAtExtreme(value: -2 | 2): DimensionScore {
  const answers = Object.fromEntries(
    assessmentQuestions.map((question) => [
      question.id,
      question.reverse ? (value === -2 ? 2 : -2) : value,
    ]),
  ) as Record<string, ResponseValue>;

  return scoreAssessment(answers).dimensions.SE;
}

describe("TraitScale", () => {
  it("positions the marker consistently across the revised −10 to +10 range", () => {
    const negative = scoreAtExtreme(-2);
    const view = render(<TraitScale score={negative} />);

    expect(screen.getByRole("img").querySelector(".trait-marker")).toHaveStyle({ left: "0%" });

    const balanced: DimensionScore = {
      ...negative,
      total: 0,
      interpretation: getQualitativeInterpretation(0, "SE"),
    };
    view.rerender(<TraitScale score={balanced} />);
    expect(screen.getByRole("img").querySelector(".trait-marker")).toHaveStyle({ left: "50%" });

    view.rerender(<TraitScale score={scoreAtExtreme(2)} />);
    expect(screen.getByRole("img").querySelector(".trait-marker")).toHaveStyle({ left: "100%" });
  });
});
