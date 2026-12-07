import { useState } from "react";

export interface GuidedLearningStep {
  readonly id: string;
  readonly label: string;
  readonly icon: string;
  readonly question: string;
  readonly explanation: string;
  readonly example: string;
}

interface GuidedLearningSlidesProps {
  readonly steps: readonly GuidedLearningStep[];
  readonly comparison: {
    readonly unclear: string;
    readonly specific: string;
  };
}

export function GuidedLearningSlides({ steps, comparison }: GuidedLearningSlidesProps) {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const isLast = index === steps.length - 1;

  return (
    <div className="guided-learning" role="region" aria-label="SMART goal walkthrough">
      <p className="guided-progress" aria-live="polite">Step {index + 1} of {steps.length}</p>
      <div
        className="guided-segments"
        role="progressbar"
        aria-label="SMART goal steps"
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-valuenow={index + 1}
        aria-valuetext={`Step ${index + 1} of ${steps.length}: ${step.label}`}
      >
        {steps.map((item, segmentIndex) => (
          <span className={segmentIndex <= index ? "is-complete" : ""} key={item.id} aria-hidden="true" />
        ))}
      </div>
      <div className="guided-slide-stage" aria-live="polite">
        <article className="guided-slide" key={step.id}>
          <p className="step-label">Step {index + 1}</p>
          <div className="guided-slide-heading">
            <span className="guided-slide-icon" aria-hidden="true">{step.icon}</span>
            <h3>{step.label}</h3>
          </div>
          <p className="guided-question">{step.question}</p>
          <p>{step.explanation}</p>
          {isLast ? (
            <div className="guided-example guided-summary">
              <h4>The completed example</h4>
              <p><strong>Unclear:</strong> “{comparison.unclear}”</p>
              <p><strong>More specific:</strong> “{comparison.specific}”</p>
            </div>
          ) : (
            <div className="guided-example">
              <span>Example goal</span>
              <p>“{step.example}”</p>
            </div>
          )}
        </article>
      </div>
      <div className="guided-actions">
        <button className="button-secondary" type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>
          Back
        </button>
        <button className="button-primary" type="button" onClick={() => setIndex(isLast ? 0 : index + 1)}>
          {isLast ? "Start Over" : "Next Step"}
        </button>
      </div>
    </div>
  );
}
