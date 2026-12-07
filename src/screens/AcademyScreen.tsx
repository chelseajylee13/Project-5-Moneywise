import { Link } from "react-router-dom";

import { useAcademyProgress } from "../app/AcademyProgressContext";
import { useAssessment } from "../app/AssessmentContext";
import { routePaths } from "../app/routePaths";
import moneywiseLogo from "../assets/branding/moneywise-logo.png";
import { LessonCard } from "../components/academy/LessonCard";
import { lessonCatalog } from "../content/academy/lessons";

export function AcademyScreen() {
  const { result } = useAssessment();
  const { completedLessonIds, resetAcademyProgress } = useAcademyProgress();
  const completedCount = completedLessonIds.size;
  const lessonCount = lessonCatalog.length;

  return (
    <section className="catalog-page" aria-labelledby="academy-title">
      <header className="section-heading academy-intro">
        <div className="academy-intro-copy">
          <p className="eyebrow">MONEYWISE ACADEMY</p>
          <h1 id="academy-title">Make money make sense.</h1>
          <p className="lede">
            From your first paycheck to saving for the future, explore practical lessons that help you feel more confident about money.
          </p>
          <div className="academy-progress-summary" aria-live="polite">
            <div className="academy-progress-heading">
              <strong>Your learning progress</strong>
              <span>{completedCount} of {lessonCount} lessons completed.</span>
            </div>
            <div
              className="academy-progress-bar"
              role="progressbar"
              aria-label="Academy lessons completed"
              aria-valuenow={completedCount}
              aria-valuemin={0}
              aria-valuemax={lessonCount}
            >
              <span style={{ width: `${(completedCount / lessonCount) * 100}%` }} />
            </div>
            {completedCount > 0 ? (
              <button className="text-button" type="button" onClick={resetAcademyProgress}>
                Reset Academy progress
              </button>
            ) : null}
          </div>
        </div>
        <img className="academy-logo" src={moneywiseLogo} alt="Moneywise compass and sprout logo" />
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
