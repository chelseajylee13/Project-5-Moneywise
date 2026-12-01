import { useState } from "react";

export interface KnowledgeCheckQuestion {
  readonly id: string;
  readonly prompt: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanation: string;
}

interface KnowledgeCheckProps {
  readonly questions: readonly KnowledgeCheckQuestion[];
}

export function KnowledgeCheck({ questions }: KnowledgeCheckProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  return (
    <div className="knowledge-check" aria-labelledby="knowledge-check-title">
      <div className="knowledge-check-heading">
        <p className="eyebrow">Quick knowledge check</p>
        <h3 id="knowledge-check-title">Check the idea, not your worth.</h3>
        <p>Choose an answer to see feedback. Your answers do not affect lesson completion.</p>
      </div>
      {questions.map((question, questionIndex) => {
        const selected = answers[question.id];
        return (
          <fieldset key={question.id}>
            <legend>{questionIndex + 1}. {question.prompt}</legend>
            <div className="knowledge-options">
              {question.options.map((option, optionIndex) => (
                <label key={option}>
                  <input
                    type="radio"
                    name={`knowledge-${question.id}`}
                    checked={selected === optionIndex}
                    onChange={() => setAnswers((current) => ({
                      ...current,
                      [question.id]: optionIndex,
                    }))}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {selected !== undefined ? (
              <p className="knowledge-feedback" role="status">
                <strong>{selected === question.correctIndex ? "That’s it." : "Not quite."}</strong>{" "}
                {question.explanation}
              </p>
            ) : null}
          </fieldset>
        );
      })}
    </div>
  );
}
