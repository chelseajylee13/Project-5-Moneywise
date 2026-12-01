import { Link } from "react-router-dom";

import { useAcademyProgress } from "../app/AcademyProgressContext";
import { useAssessment } from "../app/AssessmentContext";
import { routePaths } from "../app/routePaths";
import { LessonCard } from "../components/academy/LessonCard";
import { lessonCatalog } from "../content/academy/lessons";

export function AcademyScreen() {
  const { result } = useAssessment();
  const { completedLessonIds, resetAcademyProgress } = useAcademyProgress();

  return (
    <section className="catalog-page" aria-labelledby="academy-title">
      <header className="section-heading">
        <p className="eyebrow">Moneywise Academy</p>
        <h1 id="academy-title">Practical concepts, one clear step at a time.</h1>
        <p className="lede">
          Browse freely. Recommendations suggest a starting point, but they never lock content.
        </p>
        <div className="academy-progress-summary" aria-live="polite">
          <strong>{completedLessonIds.size} of {lessonCatalog.length} lessons completed.</strong>
          {completedLessonIds.size > 0 ? (
            <button className="text-button" type="button" onClick={resetAcademyProgress}>
              Reset Academy progress
            </button>
          ) : null}
        </div>
      </header>
      <div className="lesson-grid">
        {lessonCatalog.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            completed={completedLessonIds.has(lesson.id)}
          />
        ))}
      </div>
      {result ? <Link className="text-link" to={routePaths.recommendations}>Return to my recommendations</Link> : null}
    </section>
  );
}
