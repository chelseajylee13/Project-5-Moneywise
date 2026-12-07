import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAssessment } from "../app/AssessmentContext";
import { routePaths } from "../app/routePaths";
import { lessonCatalog } from "../content/academy/lessons";
import { TraitScale } from "../components/results/TraitScale";
import { personalityImages } from "../components/results/personalityImages";
import { ShareResultsDialog } from "../components/results/ShareResultsDialog";
import { dimensionIds } from "../domain/assessment";
import type { PersonalityInsight } from "../domain/assessment/types";

function InsightList({ items }: { readonly items: readonly PersonalityInsight[] }) {
  return (
    <ul className="profile-insights">
      {items.map((item) => {
        const relatedLesson = item.relatedLessonId
          ? lessonCatalog.find((lesson) => lesson.id === item.relatedLessonId)
          : undefined;

        return (
          <li key={item.label}>
            <strong>{item.label}</strong>
            <p>{item.description}</p>
            {relatedLesson ? (
              <Link className="insight-lesson-link" to={relatedLesson.path}>
                Related lesson: {relatedLesson.title}
              </Link>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function ResultsScreen() {
  const { result, resetAssessment } = useAssessment();
  const navigate = useNavigate();
  const [showRetakeConfirmation, setShowRetakeConfirmation] = useState(false);
  const retakeButtonRef = useRef<HTMLButtonElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (showRetakeConfirmation) cancelButtonRef.current?.focus();
  }, [showRetakeConfirmation]);

  function cancelRetake() {
    setShowRetakeConfirmation(false);
    requestAnimationFrame(() => retakeButtonRef.current?.focus());
  }

  if (!result) {
    return (
      <section className="empty-state">
        <p className="eyebrow">Result unavailable</p>
        <h1>Complete the assessment first.</h1>
        <p>Your result is calculated only after all 20 responses are present.</p>
        <Link className="button-link" to={routePaths.assessment}>Start assessment</Link>
      </section>
    );
  }

  return (
    <section className="results-page" aria-labelledby="result-title">
      <header className="result-hero">
        <div className="result-family">
          <p className="eyebrow">Your Moneywise profile · {result.personality.family.name}</p>
          <h1 id="result-title">{result.personality.name}</h1>
        </div>
        <figure className="result-character">
          <p className="personality-code" aria-label={`Personality code ${result.code}`}>{result.code}</p>
          <img
            src={personalityImages[result.code]}
            alt={`3D illustration of ${result.personality.name}, Moneywise personality ${result.code}.`}
            decoding="async"
            fetchPriority="high"
          />
          <figcaption>{result.personality.name}</figcaption>
        </figure>
        <div className="result-summary">
          <p className="lede">{result.personality.description}</p>
          <ShareResultsDialog profile={result} />
          <p className="family-description">{result.personality.family.description}</p>
          <p className="result-boundary">
            This profile reflects your answers today. It is a self-reflection aid, not a diagnosis,
            ability score, or prediction of financial success.
          </p>
        </div>
      </header>

      <div className="profile-grid">
        <article className="profile-panel">
          <h2>Your Financial Strengths</h2>
          <InsightList items={result.personality.strengths} />
        </article>
        <article className="profile-panel profile-panel-sage">
          <h2>Your Blind Spots</h2>
          <InsightList items={result.personality.blindSpots} />
        </article>
        <article className="profile-panel">
          <h2>Ways to Stretch</h2>
          <InsightList items={result.personality.growthSuggestions} />
        </article>
      </div>

      <section className="trait-section" aria-labelledby="trait-title">
        <p className="eyebrow">UNDERSTANDING YOUR RESULTS</p>
        <h2 id="trait-title">What your money personality means.</h2>
        <p>Your responses reveal how you approach four key areas of money management. Each dimension represents a preference, not a right or wrong answer.</p>
        <div className="trait-grid">
          {dimensionIds.map((dimension) => (
            <TraitScale key={dimension} score={result.dimensions[dimension]} />
          ))}
        </div>
      </section>

      <details className="calculation-details">
        <summary>How was my result calculated?</summary>
        <p>
          Agreement responses use values from −2 to +2. First-pole agreement statements are
          reverse-scored. Scenario choices map directly to their direction.
        </p>
        {dimensionIds.map((dimension) => {
          const score = result.dimensions[dimension];
          return (
            <section className="calculation-dimension" key={dimension}>
              <h3>{dimension}: total {score.total >= 0 ? "+" : ""}{score.total}</h3>
              <ol>
                {score.contributions.map((item) => (
                  <li key={item.questionId}>
                    <p><strong>{item.questionText}</strong></p>
                    <p>Your answer: “{item.selectedAnswer}”</p>
                    <p>
                      Contribution: {item.scoredContribution >= 0 ? "+" : ""}
                      {item.scoredContribution}
                      {item.reverseScored ? " after reverse scoring" : ""}
                    </p>
                  </li>
                ))}
              </ol>
              <p>Assigned <strong>{score.assignedLetter}</strong>. {score.interpretation.explanation}</p>
              {score.anchorTiebreakerApplied ? (
                <p className="tie-note">
                  The total was balanced, so the direct preference in {score.anchorQuestionId}
                  supplied the code letter.
                </p>
              ) : null}
            </section>
          );
        })}
      </details>

      <div className="page-cta">
        <div>
          <p className="eyebrow">Next step</p>
          <h2>Your money journey starts here.</h2>
        </div>
        <Link className="button-link" to={routePaths.recommendations}>
          Continue to my learning path
        </Link>
      </div>
      <button
        className="button-secondary retake-button"
        type="button"
        ref={retakeButtonRef}
        aria-expanded={showRetakeConfirmation}
        aria-controls="retake-confirmation"
        onClick={() => setShowRetakeConfirmation(true)}
      >
        Retake Assessment
      </button>
      {showRetakeConfirmation ? (
        <section
          className="retake-confirmation"
          id="retake-confirmation"
          role="alertdialog"
          aria-labelledby="retake-confirmation-title"
          aria-describedby="retake-confirmation-description"
          onKeyDown={(event) => {
            if (event.key === "Escape") cancelRetake();
          }}
        >
          <h2 id="retake-confirmation-title">Start a new assessment?</h2>
          <p id="retake-confirmation-description">
            Starting over will replace your saved assessment answers and result. Your Academy progress will stay saved.
          </p>
          <div className="retake-confirmation-actions">
            <button className="button-secondary" type="button" ref={cancelButtonRef} onClick={cancelRetake}>Cancel</button>
            <button
              className="button-primary"
              type="button"
              onClick={() => {
                resetAssessment();
                navigate(routePaths.assessment, { replace: true });
              }}
            >
              Start New Assessment
            </button>
          </div>
        </section>
      ) : null}
    </section>
  );
}
