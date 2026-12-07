import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { assessmentQuestions } from "../../content/assessment/questions";
import { traitDescriptions } from "../../content/assessment/traitDescriptions";
import { dimensionDefinitions } from "../../domain/assessment/dimensions";
import { dimensionIds } from "../../domain/assessment/types";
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
  it.each(dimensionIds)("uses the signed %s total for its personalized heading", (dimension) => {
    const definition = dimensionDefinitions[dimension];
    const base = scoreAtExtreme(-2);
    const cases = [
      { total: -10, heading: definition.firstLabel, band: "Stronger lean" },
      { total: -1, heading: definition.firstLabel, band: "Nearly balanced" },
      { total: 1, heading: definition.secondLabel, band: "Nearly balanced" },
      { total: 10, heading: definition.secondLabel, band: "Stronger lean" },
    ] as const;

    const view = render(
      <TraitScale score={{
        ...base,
        dimension,
        total: cases[0].total,
        interpretation: getQualitativeInterpretation(cases[0].total, dimension),
      }} />,
    );

    for (const { total, heading, band } of cases) {
      view.rerender(
        <TraitScale score={{
          ...base,
          dimension,
          total,
          interpretation: getQualitativeInterpretation(total, dimension),
        }} />,
      );
      expect(screen.getByRole("heading", { level: 3, name: heading })).toBeInTheDocument();
      expect(view.container.querySelector(".trait-heading p")?.textContent).toBe(band);
    }
  });

  it.each(dimensionIds)("shows a neutral %s heading for either anchor-resolved tie", (dimension) => {
    const definition = dimensionDefinitions[dimension];
    const base = scoreAtExtreme(-2);
    const tied = {
      ...base,
      dimension,
      total: 0,
      interpretation: getQualitativeInterpretation(0, dimension),
      anchorTiebreakerApplied: true,
    };
    const view = render(<TraitScale score={{ ...tied, assignedLetter: definition.firstLetter }} />);

    for (const assignedLetter of [definition.firstLetter, definition.secondLetter]) {
      view.rerender(<TraitScale score={{ ...tied, assignedLetter }} />);
      expect(screen.getByRole("heading", { level: 3, name: "Balanced" })).toBeInTheDocument();
      expect(view.container.querySelector(".trait-heading p")?.textContent).toBe(
        `${definition.firstLabel} / ${definition.secondLabel}`,
      );
    }
  });

  it.each(dimensionIds)("explains both traits for %s without repeating score copy", (dimension) => {
    const score = { ...scoreAtExtreme(-2), dimension };
    const { container } = render(<TraitScale score={score} />);
    const descriptions = container.querySelectorAll(".trait-descriptions p");

    expect(descriptions).toHaveLength(2);
    expect(descriptions[0]).toHaveTextContent(dimensionDefinitions[dimension].firstLabel + traitDescriptions[dimension][0]);
    expect(descriptions[1]).toHaveTextContent(dimensionDefinitions[dimension].secondLabel + traitDescriptions[dimension][1]);
    expect(container.querySelector(".trait-explanation")).not.toBeInTheDocument();
  });

  it("positions the marker consistently across the revised −10 to +10 range", () => {
    const negative = scoreAtExtreme(-2);
    const view = render(<TraitScale score={negative} />);

    expect(screen.getByRole("img").querySelector(".trait-marker")).toHaveStyle({ left: "0%" });
    expect(screen.getByRole("img").querySelector(".trait-fill")).toHaveStyle({ width: "0%" });

    const balanced: DimensionScore = {
      ...negative,
      total: 0,
      interpretation: getQualitativeInterpretation(0, "SE"),
    };
    view.rerender(<TraitScale score={balanced} />);
    expect(screen.getByRole("img").querySelector(".trait-marker")).toHaveStyle({ left: "50%" });
    expect(screen.getByRole("img").querySelector(".trait-fill")).toHaveStyle({ width: "50%" });

    view.rerender(<TraitScale score={scoreAtExtreme(2)} />);
    expect(screen.getByRole("img").querySelector(".trait-marker")).toHaveStyle({ left: "100%" });
    expect(screen.getByRole("img").querySelector(".trait-fill")).toHaveStyle({ width: "100%" });
  });
});
