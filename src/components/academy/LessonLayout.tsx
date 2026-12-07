import type { PropsWithChildren, ReactNode } from "react";

import { useAcademyProgress } from "../../app/AcademyProgressContext";
import type { LessonId } from "../../content/academy/lessons";
import { lessonIllustrations } from "./lessonIllustrations";

export const lessonSteps = ["Understand", "See an Example", "Interact", "Reflect"] as const;

interface LessonLayoutProps extends PropsWithChildren {
  readonly lessonId: LessonId;
  readonly title: string;
  readonly desktopTitleBreakAfter?: string;
  readonly introduction: string;
  readonly sources: readonly {
    readonly title: string;
    readonly url: string;
  }[];
  readonly reviewedDate: string;
}

export function LessonLayout({
  lessonId,
  title,
  desktopTitleBreakAfter,
  introduction,
  sources,
  reviewedDate,
  children,
}: LessonLayoutProps) {
  const { completedLessonIds, toggleLessonCompletion } = useAcademyProgress();
  const isComplete = completedLessonIds.has(lessonId);
  const titleBreakIndex = desktopTitleBreakAfter && title.startsWith(desktopTitleBreakAfter)
    ? desktopTitleBreakAfter.length
    : null;

  return (
    <article className="lesson-page" aria-labelledby="lesson-title">
      <header className="lesson-hero">
        <div className="lesson-hero-main">
          <div className="lesson-hero-copy">
            <p className="eyebrow">Moneywise Academy · Interactive lesson</p>
            <h1 id="lesson-title">
              {titleBreakIndex === null ? title : (
                <>
                  <span className="lesson-title-line">{title.slice(0, titleBreakIndex)}</span>{" "}
                  <span className="lesson-title-line">{title.slice(titleBreakIndex).trimStart()}</span>
                </>
              )}
            </h1>
            <p className="lede">{introduction}</p>
          </div>
          <img
            className="lesson-illustration"
            src={lessonIllustrations[lessonId]}
            alt=""
            aria-hidden="true"
            decoding="async"
          />
        </div>
        <nav className="lesson-progress" aria-label="Lesson sections">
          <ol>
            {lessonSteps.map((step, index) => (
              <li key={step}>
                <button
                  type="button"
                  onClick={() => document.getElementById(`lesson-step-${index + 1}`)?.scrollIntoView?.()}
                >
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {step}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      {children}

      <section className="lesson-completion" aria-labelledby="lesson-completion-title">
        <div>
          <p className="eyebrow">Lesson progress</p>
          <h2 id="lesson-completion-title">
            {isComplete ? "Marked complete" : "Ready to finish?"}
          </h2>
          <p aria-live="polite">
            {isComplete
              ? "This lesson counts toward your Academy progress. You can reverse this at any time."
              : "Completion is your choice. Knowledge-check answers do not affect it."}
          </p>
        </div>
        <button
          className={isComplete ? "button-secondary" : "button-primary"}
          type="button"
          aria-pressed={isComplete}
          onClick={() => toggleLessonCompletion(lessonId)}
        >
          {isComplete ? "Mark Lesson Incomplete" : "Mark Lesson Complete"}
        </button>
      </section>

      <footer className="source-note">
        <h2>Sources reviewed {reviewedDate}</h2>
        <ul>
          {sources.map((source) => (
            <li key={source.url}><a href={source.url}>{source.title}</a></li>
          ))}
        </ul>
      </footer>
    </article>
  );
}

interface LessonSectionProps extends PropsWithChildren {
  readonly step: 1 | 2 | 3 | 4;
  readonly title: string;
  readonly className?: string;
  readonly headingAside?: ReactNode;
}

export function LessonSection({
  step,
  title,
  className = "",
  headingAside,
  children,
}: LessonSectionProps) {
  return (
    <section
      className={`lesson-section ${className}`.trim()}
      id={`lesson-step-${step}`}
      aria-labelledby={`lesson-step-${step}-title`}
    >
      <div className="lesson-section-heading">
        <div>
          <p className="step-label">{String(step).padStart(2, "0")} · {lessonSteps[step - 1]}</p>
          <h2 id={`lesson-step-${step}-title`}>{title}</h2>
        </div>
        {headingAside}
      </div>
      {children}
    </section>
  );
}
