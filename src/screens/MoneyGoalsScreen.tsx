import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { routePaths } from "../app/routePaths";
import { KnowledgeCheck } from "../components/academy/KnowledgeCheck";
import { LessonLayout, LessonSection } from "../components/academy/LessonLayout";
import { moneyGoalDefaults, moneyGoalsSources, smartGoalTerms } from "../content/academy/moneyGoals";
import { calculateMoneyGoal } from "../domain/academy/moneyGoal";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const knowledgeQuestions = [
  {
    id: "specific",
    prompt: "Which goal is easier to turn into a plan?",
    options: ["I want to save more someday", "I want to save $1,200 for a trip in 10 months", "I should never change my goal"],
    correctIndex: 1,
    explanation: "A named amount and timeframe make the next step measurable while leaving room to revise it.",
  },
  {
    id: "change",
    prompt: "What should happen when income, responsibilities, or priorities change?",
    options: ["Review and adjust the plan", "Ignore the change", "Assume recreational goals never matter"],
    correctIndex: 0,
    explanation: "Goals are tools. Adjusting a target, timeline, or contribution can make a plan more realistic.",
  },
] as const;

export function MoneyGoalsScreen() {
  const [goalName, setGoalName] = useState<string>(moneyGoalDefaults.goalName);
  const [targetAmount, setTargetAmount] = useState<number>(moneyGoalDefaults.targetAmount);
  const [amountSaved, setAmountSaved] = useState<number>(moneyGoalDefaults.amountSaved);
  const [timelineMonths, setTimelineMonths] = useState<number>(moneyGoalDefaults.timelineMonths);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(moneyGoalDefaults.monthlyContribution);
  const [unexpectedExpense, setUnexpectedExpense] = useState<number>(moneyGoalDefaults.unexpectedExpense);

  const result = useMemo(() => {
    try {
      return calculateMoneyGoal({ targetAmount, amountSaved, timelineMonths, monthlyContribution, unexpectedExpense });
    } catch {
      return null;
    }
  }, [targetAmount, amountSaved, timelineMonths, monthlyContribution, unexpectedExpense]);

  function resetGoal() {
    setGoalName(moneyGoalDefaults.goalName);
    setTargetAmount(moneyGoalDefaults.targetAmount);
    setAmountSaved(moneyGoalDefaults.amountSaved);
    setTimelineMonths(moneyGoalDefaults.timelineMonths);
    setMonthlyContribution(moneyGoalDefaults.monthlyContribution);
    setUnexpectedExpense(moneyGoalDefaults.unexpectedExpense);
  }

  return (
    <LessonLayout
      lessonId="money-goals"
      title="Your Money, Your Goals"
      introduction="Turn something meaningful into a flexible plan, then see how the amount, timeline, and unexpected changes affect the next step."
      sources={moneyGoalsSources}
      reviewedDate="November 28, 2026"
    >
      <LessonSection step={1} title="Timeframe helps organize a goal—but it does not define its value.">
        <p>
          A short-term goal might be concert tickets, a weekend trip, a laptop, or an initial
          emergency cushion. A longer-term goal might be a car, moving, graduate school, a home, or
          retirement. The useful dividing line depends on the goal and your circumstances.
        </p>
        <p className="callout-note">Essential expenses, emergency savings, debt payments, meaningful experiences, and long-term plans can all matter. Prioritizing means making trade-offs, not declaring every recreational goal unimportant.</p>
      </LessonSection>

      <LessonSection step={2} title="Turn “save more” into something you can examine." className="scenario-panel">
        <div className="definition-grid">
          {smartGoalTerms.map(([term, definition]) => <article key={term}><h3>{term}</h3><p>{definition}</p></article>)}
        </div>
        <div className="before-after-example">
          <p><strong>Unclear:</strong> “I want to save more.”</p>
          <p><strong>More specific:</strong> “I want to save $1,200 for a trip in 10 months.”</p>
        </div>
      </LessonSection>

      <LessonSection step={3} title="Build and adjust a fictional goal." className="interactive-panel">
        <p className="callout-note">The calculator uses fictional values, no investment return, and no stored inputs.</p>
        <div className="calculator-grid">
          <label>Goal name<input type="text" value={goalName} onChange={(event) => setGoalName(event.target.value)} /></label>
          <label>Target amount<input type="number" min="0" step="50" value={targetAmount} onChange={(event) => setTargetAmount(Number(event.target.value))} /></label>
          <label>Amount already saved<input type="number" min="0" step="25" value={amountSaved} onChange={(event) => setAmountSaved(Number(event.target.value))} /></label>
          <label>Desired timeline in months<input type="number" min="1" max="600" step="1" value={timelineMonths} onChange={(event) => setTimelineMonths(Number(event.target.value))} /></label>
          <label>Monthly amount you could save<input type="number" min="0" step="10" value={monthlyContribution} onChange={(event) => setMonthlyContribution(Number(event.target.value))} /></label>
          <label>What-if expense taken from saved amount<input type="number" min="0" step="25" value={unexpectedExpense} onChange={(event) => setUnexpectedExpense(Number(event.target.value))} /></label>
        </div>
        <div className="inline-actions">
          <button className="button-secondary" type="button" onClick={() => setUnexpectedExpense(unexpectedExpense === 0 ? 200 : 0)}>
            {unexpectedExpense === 0 ? "Try a $200 unexpected expense" : "Remove what-if expense"}
          </button>
          <button className="text-button" type="button" onClick={resetGoal}>Reset fictional example</button>
        </div>

        {!result ? (
          <p className="error-message" role="alert">Use zero or positive amounts and a whole timeline from 1 to 600 months.</p>
        ) : (
          <div className="calculator-results" role="region" aria-label="Money goal results" aria-live="polite">
            <h3>{goalName.trim() || "Unnamed goal"}</h3>
            <dl className="result-grid">
              <div><dt>Saved after what-if expense</dt><dd>{currency.format(result.adjustedAmountSaved)}</dd></div>
              <div><dt>Remaining amount</dt><dd>{currency.format(result.remainingAmount)}</dd></div>
              <div><dt>Required each month</dt><dd>{currency.format(result.requiredMonthlySavings)}</dd></div>
              <div><dt>Weekly equivalent</dt><dd>{currency.format(result.weeklyEquivalent)}</dd></div>
              <div><dt>Goal reached</dt><dd>{result.progressPercent}%</dd></div>
              <div><dt>At your monthly amount</dt><dd>{result.estimatedCompletionMonths === null ? "No completion estimate at $0" : result.estimatedCompletionMonths === 0 ? "Already complete" : `${result.estimatedCompletionMonths} months`}</dd></div>
            </dl>
            <div className="goal-progress" role="img" aria-label={`${result.progressPercent}% of the ${goalName.trim() || "goal"} is saved after the what-if expense.`}>
              <span aria-hidden="true"><span style={{ width: `${result.progressPercent}%` }} /></span>
            </div>
            {result.isComplete ? <p className="success-message">The current saved amount meets or exceeds this target.</p> : null}
            <p className="fine-print">
              Remaining = target minus saved amount after the what-if expense, never below zero.
              Monthly target = remaining divided by the chosen months. Weekly equivalent = monthly
              target × 12 ÷ 52. Fractions are rounded for display; no interest or investment return is assumed.
            </p>
          </div>
        )}
      </LessonSection>

      <LessonSection step={4} title="A changed plan can still be a useful plan.">
        <div className="reflection-prompts">
          <p>Would changing the target, timeline, or monthly amount make this goal more realistic?</p>
          <p>Which priority would you protect first if available money changed?</p>
        </div>
        <KnowledgeCheck questions={knowledgeQuestions} />
        <Link className="text-link" to={routePaths.creditCards}>Continue to credit cards</Link>
      </LessonSection>
    </LessonLayout>
  );
}
