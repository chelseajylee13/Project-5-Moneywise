import { Link } from "react-router-dom";

import type { LessonRecommendation } from "../../domain/recommendations/recommendLessons";
import type { LessonSummary } from "../../content/academy/lessons";

interface LessonCardProps {
  readonly lesson: LessonSummary;
  readonly recommendation?: LessonRecommendation;
  readonly completed?: boolean;
}

export function LessonCard({ lesson, recommendation, completed = false }: LessonCardProps) {
  return (
    <article className="lesson-card">
      <div className="lesson-meta">
        <span>{lesson.estimatedTime}</span>
        <span className="status available">Available now</span>
        {completed ? <span className="status completed">Completed</span> : null}
      </div>
      <h3>{lesson.title}</h3>
      <p>{lesson.summary}</p>
      {recommendation ? (
        <div className="recommendation-reason">
          <strong>Why this may fit</strong>
          <p>{recommendation.reason}</p>
        </div>
      ) : null}
      <p className="lesson-preview">{lesson.preview}</p>
      <Link className="button-link" to={lesson.path}>
        Start lesson
      </Link>
    </article>
  );
}
