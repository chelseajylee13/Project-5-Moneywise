import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { routePaths } from "../app/routePaths";
import { KnowledgeCheck } from "../components/academy/KnowledgeCheck";
import { LessonLayout, LessonSection } from "../components/academy/LessonLayout";
import {
  savingMethods,
  savingMoneySources,
  savingPlanDefaults,
} from "../content/academy/savingMoney";
import { calculateSavingsPlan } from "../domain/academy/savingsPlan";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const knowledgeQuestions = [
  {
    id: "automatic",
    prompt: "What should you check before scheduling an automatic savings transfer?",
    options: ["Whether the timing leaves enough for bills", "Whether everyone saves the same percentage", "Whether the transfer is as large as possible"],
    correctIndex: 0,
    explanation: "Automatic saving should fit the timing of income and essential bills so it does not create an overdraft or missed payment.",
  },
  {
    id: "hard-month",
    prompt: "What can you do if a difficult month makes your usual saving amount unrealistic?",
    options: ["Treat the plan as a failure", "Adjust the amount and review it later", "Ignore essential bills"],
    correctIndex: 1,
    explanation: "A sustainable routine can change when income or expenses change. Consistency does not require an inflexible amount.",
  },
] as const;

export function SavingMoneyScreen() {
  const [monthlyIncome, setMonthlyIncome] = useState<number>(savingPlanDefaults.monthlyIncome);
  const [essentialExpenses, setEssentialExpenses] = useState<number>(savingPlanDefaults.essentialExpenses);
  const [flexibleSpending, setFlexibleSpending] = useState<number>(savingPlanDefaults.flexibleSpending);
  const [plannedSavings, setPlannedSavings] = useState<number>(savingPlanDefaults.plannedSavings);
  const [methodId, setMethodId] = useState<string>(savingMethods[1].id);

  const inputs = { monthlyIncome, essentialExpenses, flexibleSpending, plannedSavings };
  const result = useMemo(() => {
    try {
      return calculateSavingsPlan(inputs);
    } catch {
      return null;
    }
  }, [monthlyIncome, essentialExpenses, flexibleSpending, plannedSavings]);
  const selectedMethod = savingMethods.find((method) => method.id === methodId) ?? savingMethods[0];

  function resetPlan() {
    setMonthlyIncome(savingPlanDefaults.monthlyIncome);
    setEssentialExpenses(savingPlanDefaults.essentialExpenses);
    setFlexibleSpending(savingPlanDefaults.flexibleSpending);
    setPlannedSavings(savingPlanDefaults.plannedSavings);
    setMethodId(savingMethods[1].id);
  }

  return (
    <LessonLayout
      lessonId="saving-money"
      title="Saving Money, Made Simple"
      desktopTitleBreakAfter="Saving Money,"
      introduction="Learn practical ways to save on a limited or changing income, then build a fictional monthly plan that can flex with real life."
      sources={savingMoneySources}
      reviewedDate="November 28, 2026"
    >
      <LessonSection step={1} title="Start with what comes in, what goes out, and what remains.">
        <p>
          Income is money coming in. Expenses and spending are money going out. Fixed expenses tend
          to stay similar, while flexible expenses can change. Needs support daily life; wants add
          enjoyment or convenience. A want is not automatically wasteful—the point is to see the
          trade-offs without guilt.
        </p>
        <div className="definition-grid">
          <article><h3>Often fixed</h3><p>Rent, a transit pass, insurance, or a recurring phone plan.</p></article>
          <article><h3>Often flexible</h3><p>Groceries, coffee, entertainment, subscriptions, and eating out.</p></article>
        </div>
      </LessonSection>

      <LessonSection step={2} title="Choose a method that fits the situation." className="scenario-panel">
        <label className="select-label" htmlFor="saving-method">Explore a saving method</label>
        <select id="saving-method" value={methodId} onChange={(event) => setMethodId(event.target.value)}>
          {savingMethods.map((method) => <option key={method.id} value={method.id}>{method.name}</option>)}
        </select>
        <article className="method-detail" aria-live="polite">
          <h3>{selectedMethod.name}</h3>
          <p>{selectedMethod.description}</p>
          <p><strong>Example:</strong> {selectedMethod.example}</p>
          <dl className="method-tradeoffs">
            <div><dt>Possible advantage</dt><dd>{selectedMethod.advantage}</dd></div>
            <div><dt>Possible limitation</dt><dd>{selectedMethod.limitation}</dd></div>
            <div><dt>May suit</dt><dd>{selectedMethod.fit}</dd></div>
          </dl>
        </article>
      </LessonSection>

      <LessonSection step={3} title="Build a fictional monthly savings plan." className="interactive-panel">
        <p className="callout-note">These starting values are fictional. Use the controls to explore, not to enter private financial information.</p>
        <div className="calculator-grid">
          <label>Monthly take-home income<input type="number" min="0" step="50" value={monthlyIncome} onChange={(event) => setMonthlyIncome(Number(event.target.value))} /></label>
          <label>Essential expenses<input type="number" min="0" step="25" value={essentialExpenses} onChange={(event) => setEssentialExpenses(Number(event.target.value))} /></label>
          <label>Flexible spending<input type="number" min="0" step="25" value={flexibleSpending} onChange={(event) => setFlexibleSpending(Number(event.target.value))} /></label>
          <label>Preferred monthly savings<input type="number" min="0" step="10" value={plannedSavings} onChange={(event) => setPlannedSavings(Number(event.target.value))} /></label>
        </div>
        <button className="button-secondary" type="button" onClick={resetPlan}>Reset fictional example</button>

        {!result ? (
          <p className="error-message" role="alert">Use zero or positive numbers for every amount.</p>
        ) : (
          <div className="calculator-results" role="region" aria-label="Savings plan results" aria-live="polite">
            {result.shortfall > 0 ? (
              <p className="warning-message" role="alert">
                This plan is {currency.format(result.shortfall)} over income. Reduce expenses or planned savings before treating any money as available.
              </p>
            ) : null}
            <dl className="result-grid">
              <div><dt>Total monthly spending</dt><dd>{currency.format(result.totalSpending)}</dd></div>
              <div><dt>Available after expenses and savings</dt><dd>{currency.format(result.availableAfterPlan)}</dd></div>
              <div><dt>Savings share of take-home income</dt><dd>{result.savingsRatePercent === null ? "Not available at $0 income" : `${result.savingsRatePercent}%`}</dd></div>
              <div><dt>Projected after 3 months</dt><dd>{currency.format(result.projections.threeMonths)}</dd></div>
              <div><dt>Projected after 6 months</dt><dd>{currency.format(result.projections.sixMonths)}</dd></div>
              <div><dt>Projected after 12 months</dt><dd>{currency.format(result.projections.twelveMonths)}</dd></div>
            </dl>
            <div
              className="allocation-visual"
              role="img"
              aria-label={`${currency.format(monthlyIncome)} income: ${currency.format(essentialExpenses)} essentials, ${currency.format(flexibleSpending)} flexible spending, ${currency.format(plannedSavings)} planned savings, and ${currency.format(result.availableAfterPlan)} remaining.`}
            >
              {[
                ["Essentials", essentialExpenses, "essential"],
                ["Flexible", flexibleSpending, "flexible"],
                ["Savings", plannedSavings, "saving"],
                ["Remaining", result.availableAfterPlan, "remaining"],
              ].map(([label, amount, className]) => {
                const scale = Math.max(monthlyIncome, result.totalAllocated, 1);
                return (
                  <div key={String(label)}>
                    <span>{label}</span>
                    <span className="allocation-track" aria-hidden="true"><span className={`allocation-bar ${className}`} style={{ width: `${(Number(amount) / scale) * 100}%` }} /></span>
                    <strong>{currency.format(Number(amount))}</strong>
                  </div>
                );
              })}
            </div>
            <p className="fine-print">Projection assumption: the same deposit is made each month. Interest is not included, and the result is not personalized financial advice.</p>
          </div>
        )}
      </LessonSection>

      <LessonSection step={4} title="A useful routine can change when life changes.">
        <ul className="practice-list">
          <li>Look for manageable expenses to reduce without treating every want as a mistake.</li>
          <li>Separate savings by purpose when that makes goals easier to track.</li>
          <li>Start an emergency cushion at a size your current cash flow can support.</li>
          <li>Review transfers whenever income, bills, or responsibilities change.</li>
          <li>Adjust during a difficult month instead of treating one missed target as failure.</li>
        </ul>
        <div className="reflection-prompts">
          <p>Which expense could be adjusted without removing something you value?</p>
          <p>Could separate labels or accounts make an emergency cushion and another goal easier to track?</p>
          <p>If income dropped for a month, what saving amount would remain manageable?</p>
        </div>
        <KnowledgeCheck questions={knowledgeQuestions} />
        <Link className="text-link" to={routePaths.moneyGoals}>Continue to money goals</Link>
      </LessonSection>
    </LessonLayout>
  );
}
