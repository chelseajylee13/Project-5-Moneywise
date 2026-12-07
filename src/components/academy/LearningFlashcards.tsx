import { useId, useState } from "react";

export interface FlashcardItem {
  readonly id: string;
  readonly label: string;
  readonly definition: string;
}

interface LearningFlashcardsProps {
  readonly items: readonly FlashcardItem[];
  readonly groupLabel: string;
}

export function LearningFlashcards({ items, groupLabel }: LearningFlashcardsProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const instructionId = useId();
  const termsId = useId();
  const item = items[index];

  function showCard(nextIndex: number) {
    setIndex(nextIndex);
    setFlipped(false);
  }

  return (
    <div className="learning-flashcards" role="region" aria-label={groupLabel}>
      <p className="flashcard-progress">{index + 1} of {items.length}</p>
      <div className="flashcard-dots" aria-hidden="true">
        {items.map((term, dotIndex) => (
          <span className={dotIndex === index ? "is-current" : ""} key={term.id} />
        ))}
      </div>
      <button
        className={`flashcard${flipped ? " is-flipped" : ""}`}
        type="button"
        aria-label={flipped ? `Flip back to ${item.label}` : `Reveal definition of ${item.label}`}
        aria-pressed={flipped}
        aria-describedby={instructionId}
        onClick={() => setFlipped((current) => !current)}
      >
        <span className="flashcard-inner">
          <span className="flashcard-face flashcard-front" aria-hidden={flipped}>
            <strong>{item.label}</strong>
          </span>
          <span className="flashcard-face flashcard-back" aria-hidden={!flipped}>
            <span>{item.definition}</span>
          </span>
        </span>
      </button>
      <p className="flashcard-instruction" id={instructionId}>
        {flipped ? "Click to flip back" : "Click to reveal"}
      </p>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {flipped
          ? `${item.label}: ${item.definition}`
          : `${item.label}, card ${index + 1} of ${items.length}.`}
      </p>
      <div className="flashcard-actions">
        <button className="button-secondary" type="button" disabled={index === 0} onClick={() => showCard(index - 1)}>
          Previous
        </button>
        <button
          className="button-primary"
          type="button"
          onClick={() => showCard(index === items.length - 1 ? 0 : index + 1)}
        >
          {index === items.length - 1 ? "Review Again" : "Next"}
        </button>
      </div>
      <button
        className="text-button flashcard-view-all"
        type="button"
        aria-expanded={showAll}
        aria-controls={termsId}
        onClick={() => setShowAll((current) => !current)}
      >
        {showAll ? "Hide All Terms" : "View All Terms"}
      </button>
      <dl className="learning-terms-list" id={termsId} hidden={!showAll}>
        {items.map((term) => (
          <div key={term.id}>
            <dt>{term.label}</dt>
            <dd>{term.definition}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
