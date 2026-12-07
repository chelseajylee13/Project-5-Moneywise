import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";

import { useAssessment } from "../app/AssessmentContext";
import { routePaths } from "../app/routePaths";
import { QuestionCard } from "../components/assessment/QuestionCard";
import { assessmentQuestions } from "../content/assessment/questions";
import type { ResponseValue } from "../domain/assessment";

export function AssessmentScreen() {
  const { questionNumber } = useParams();
  const navigate = useNavigate();
  const { answers, answeredCount, resetAssessment, setAnswer, storageAvailable } = useAssessment();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const index = Number(questionNumber) - 1;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setErrorMessage(null);
  }, [index]);

  if (!Number.isInteger(index) || index < 0 || index >= assessmentQuestions.length) {
    return <Navigate to={routePaths.assessment} replace />;
  }

  const firstUnansweredIndex = assessmentQuestions.findIndex((item) => answers[item.id] === undefined);
  if (firstUnansweredIndex !== -1 && index > firstUnansweredIndex) {
    return <Navigate to={routePaths.assessmentQuestion(firstUnansweredIndex + 1)} replace />;
  }

  const question = assessmentQuestions[index];
  const selectedValue = answers[question.id];
  const isLast = index === assessmentQuestions.length - 1;
  const sectionIntroduction = index === 0
    ? {
        title: "Let's talk about your money habits.",
        description:
          "Everyone handles money a little differently. Tell us how you usually think about spending, saving, and making decisions. There are no right or wrong answers. Just choose what feels most like you.",
      }
    : index === 8
      ? {
          title: "Now, what would you do?",
          description:
            "Time for a few everyday situations. Imagine yourself in each one and pick what you'd most likely do—not what you think you should do.",
        }
      : null;

  function goNext() {
    if (selectedValue === undefined) {
      setErrorMessage("Choose a response before continuing.");
      return;
    }
    if (isLast) {
      navigate(routePaths.results, { state: { revealResult: true } });
    } else {
      navigate(routePaths.assessmentQuestion(index + 2));
    }
  }

  return (
    <section className="assessment-layout" aria-labelledby="assessment-heading">
      <div className="progress-region">
        <div className="progress-copy">
          <span>Question {index + 1} of {assessmentQuestions.length}</span>
          <span>{Math.round(((index + 1) / assessmentQuestions.length) * 100)}% complete</span>
        </div>
        <div className="assessment-progress-track" aria-hidden="true">
          <span style={{ width: `${((index + 1) / assessmentQuestions.length) * 100}%` }} />
        </div>
        <progress className="sr-only" aria-label="Assessment progress" value={index + 1} max={assessmentQuestions.length}>
          {index + 1} of {assessmentQuestions.length}
        </progress>
      </div>
      <h1 className="sr-only" id="assessment-heading">Moneywise personality assessment</h1>
      {sectionIntroduction ? (
        <div className="assessment-section-intro">
          <p className="eyebrow">New section</p>
          <h2>{sectionIntroduction.title}</h2>
          <p>{sectionIntroduction.description}</p>
        </div>
      ) : null}
      <div className="question-transition" key={question.id}>
        <QuestionCard
          question={question}
          selectedValue={selectedValue}
          errorMessage={errorMessage}
          onChange={(value) => {
            setAnswer(question.id, value);
            setErrorMessage(null);
          }}
        />
      </div>
      <div className="assessment-actions">
        <button
          className="button-secondary"
          type="button"
          disabled={index === 0}
          onClick={() => navigate(routePaths.assessmentQuestion(index))}
        >
          Back
        </button>
        <button className="button-primary" type="button" onClick={goNext}>
          {isLast ? "See my result" : "Next"}
        </button>
      </div>
      <div className="assessment-utility">
        <p>
          {storageAvailable
            ? "Your responses are saved only in this browser so a refresh does not erase your progress. Moneywise does not send them to an account or server."
            : "Browser storage is unavailable. Your responses work for this session but may be lost after a refresh or when you close the page. Moneywise does not send them to an account or server."}
        </p>
        {answeredCount > 0 ? (
          <button
            className="text-button"
            type="button"
            onClick={() => {
              resetAssessment();
              navigate(routePaths.assessment, { replace: true });
            }}
          >
            Restart and clear saved answers
          </button>
        ) : null}
      </div>
    </section>
  );
}
