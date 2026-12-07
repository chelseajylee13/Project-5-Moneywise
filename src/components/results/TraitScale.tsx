import { dimensionDefinitions } from "../../domain/assessment/dimensions";
import { getMaximumDimensionTotal, type DimensionScore } from "../../domain/assessment";
import { traitDescriptions } from "../../content/assessment/traitDescriptions";

export function TraitScale({ score }: { readonly score: DimensionScore }) {
  const definition = dimensionDefinitions[score.dimension];
  const [firstDescription, secondDescription] = traitDescriptions[score.dimension];
  const maximumTotal = getMaximumDimensionTotal(score.dimension);
  const position = ((score.total + maximumTotal) / (maximumTotal * 2)) * 100;
  const heading = score.total < 0
    ? definition.firstLabel
    : score.total > 0
      ? definition.secondLabel
      : "Balanced";
  const subheading = score.total === 0
    ? `${definition.firstLabel} / ${definition.secondLabel}`
    : score.interpretation.label;
  const direction =
    score.total === 0
      ? score.interpretation.label
      : `${score.interpretation.label} toward ${score.total < 0 ? definition.firstLabel : definition.secondLabel}`;

  return (
    <article className="trait-card">
      <div className="trait-heading">
        <h3>{heading}</h3>
        <p>{subheading}</p>
      </div>
      <div
        className="trait-scale"
        role="img"
        aria-label={`${definition.firstLabel} to ${definition.secondLabel}: ${direction}. ${score.interpretation.explanation}`}
      >
        <span className="trait-fill" style={{ width: `${position}%` }} aria-hidden="true" />
        <span className="trait-marker" style={{ left: `${position}%` }} />
      </div>
      <div className="trait-labels">
        <span>{definition.firstLabel}</span>
        <span>{definition.secondLabel}</span>
      </div>
      <div className="trait-descriptions">
        <p><strong>{definition.firstLabel}</strong>{firstDescription}</p>
        <p><strong>{definition.secondLabel}</strong>{secondDescription}</p>
      </div>
      {score.limitedResponse.applies ? (
        <p className="limited-note">{score.limitedResponse.explanation}</p>
      ) : null}
    </article>
  );
}
