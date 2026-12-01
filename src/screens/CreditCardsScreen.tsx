import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { routePaths } from "../app/routePaths";
import { KnowledgeCheck } from "../components/academy/KnowledgeCheck";
import { LessonLayout, LessonSection } from "../components/academy/LessonLayout";
import { creditCardDefaults, creditCardSources, creditTerms } from "../content/academy/creditCards";
import {
  calculateCreditRepayment,
  creditMinimumPaymentAssumption,
  type CreditPaymentStrategy,
} from "../domain/academy/creditRepayment";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const knowledgeQuestions = [
  {
    id: "apr",
    prompt: "What does APR help describe?",
    options: ["The price of borrowing expressed annually", "A guaranteed credit-score change", "The amount in a debit account"],
    correctIndex: 0,
    explanation: "APR expresses an annualized borrowing cost. Fees and different transaction types can still affect the actual cost.",
  },
  {
    id: "balance",
    prompt: "Does carrying a credit-card balance improve a credit score?",
    options: ["Yes, always", "No; carrying interest-bearing debt is not required", "Only when paying late"],
    correctIndex: 1,
    explanation: "You do not need to carry a balance or pay interest to build credit. On-time payment and account terms still matter.",
  },
] as const;

const strategyLabels: Record<CreditPaymentStrategy, string> = {
  full: "Pay the full statement balance",
  fixed: "Make a fixed partial payment",
  minimum: "Use the modeled minimum-payment strategy",
};

export function CreditCardsScreen() {
  const [initialBalance, setInitialBalance] = useState<number>(creditCardDefaults.initialBalance);
  const [annualAprPercent, setAnnualAprPercent] = useState<number>(creditCardDefaults.annualAprPercent);
  const [fixedMonthlyPayment, setFixedMonthlyPayment] = useState<number>(creditCardDefaults.fixedMonthlyPayment);
  const [strategy, setStrategy] = useState<CreditPaymentStrategy>("full");

  const result = useMemo(() => {
    try {
      return calculateCreditRepayment({ initialBalance, annualAprPercent, fixedMonthlyPayment, strategy });
    } catch {
      return null;
    }
  }, [initialBalance, annualAprPercent, fixedMonthlyPayment, strategy]);

  return (
    <LessonLayout
      lessonId="credit-cards"
      title="Credit Cards Without the Confusion"
      introduction="See how debit and credit differ, decode common statement terms, and compare the estimated cost of three fictional repayment choices."
      sources={creditCardSources}
      reviewedDate="November 28, 2026"
    >
      <LessonSection step={1} title="Debit uses deposited money; credit uses borrowed money.">
        <div className="definition-grid">
          <article><h3>$100 with debit</h3><p>The purchase typically removes $100 from a linked bank account. Overdraft rules or fees may still matter.</p></article>
          <article><h3>$100 with credit</h3><p>The card issuer pays the merchant and adds $100 to the account balance. The borrower must repay it under the card agreement.</p></article>
        </div>
        <p>
          A credit limit is the approved borrowing ceiling, not extra income. Credit cards can involve
          interest and fees. Reviewing statements and paying on time can help avoid expensive mistakes;
          carrying a balance is not required to build credit.
        </p>
      </LessonSection>

      <LessonSection step={2} title="Six terms make a statement easier to read." className="scenario-panel">
        <dl className="term-list">
          {creditTerms.map(([term, definition]) => <div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}
        </dl>
        <p className="callout-note">
          Grace periods and interest rules depend on the agreement and account history. Paying a full
          statement balance may avoid purchase interest only when a grace period applies and its conditions are met.
        </p>
        <div className="credit-history-note">
          <h3>Credit history affects future borrowing decisions</h3>
          <p>
            Payment history and amounts owed are among the information used in credit-scoring models,
            although models and lenders differ. Pay at least the required amount on time, avoid debt
            you do not need, review statements for errors, and understand the borrowing cost. A missed
            payment can lead to fees, interest consequences, and negative credit-history information.
          </p>
        </div>
      </LessonSection>

      <LessonSection step={3} title="Compare ways to repay a fictional $300 purchase." className="interactive-panel">
        <div className="calculator-grid">
          <label>Initial balance<input type="number" min="0" step="25" value={initialBalance} onChange={(event) => setInitialBalance(Number(event.target.value))} /></label>
          <label>Example purchase APR<input type="number" min="0" max="100" step="0.5" value={annualAprPercent} onChange={(event) => setAnnualAprPercent(Number(event.target.value))} /></label>
          <label>Fixed partial monthly payment<input type="number" min="0" step="5" value={fixedMonthlyPayment} onChange={(event) => setFixedMonthlyPayment(Number(event.target.value))} /></label>
        </div>
        <fieldset className="strategy-choices">
          <legend>Payment approach</legend>
          {(Object.keys(strategyLabels) as CreditPaymentStrategy[]).map((value) => (
            <label key={value}>
              <input type="radio" name="payment-strategy" value={value} checked={strategy === value} onChange={() => setStrategy(value)} />
              <span>{strategyLabels[value]}</span>
            </label>
          ))}
        </fieldset>

        {!result ? (
          <p className="error-message" role="alert">Use a non-negative balance and payment with an APR from 0% to 100%.</p>
        ) : (
          <div className="calculator-results" role="region" aria-label="Credit repayment estimate" aria-live="polite">
            <h3>{strategyLabels[strategy]}</h3>
            {result.status === "payment-too-low" ? (
              <p className="warning-message" role="alert">The modeled payment does not cover the first month’s estimated interest, so this balance would not shrink under these assumptions.</p>
            ) : null}
            {result.status === "over-model-limit" ? (
              <p className="warning-message">The model did not reach payoff within {creditMinimumPaymentAssumption.maximumMonths} months. No payoff date is shown.</p>
            ) : null}
            <dl className="result-grid">
              <div><dt>Estimated payoff time</dt><dd>{result.payoffMonths === null ? "No payoff estimate" : result.payoffMonths === 1 ? "1 month" : `${result.payoffMonths} months`}</dd></div>
              <div><dt>{result.status === "over-model-limit" ? "Interest through model limit" : "Estimated interest paid"}</dt><dd>{currency.format(result.totalInterest)}</dd></div>
              <div><dt>Estimated total repaid</dt><dd>{result.status === "paid-off" ? currency.format(result.totalRepaid) : "Not available without a payoff"}</dd></div>
              <div><dt>First modeled payment</dt><dd>{currency.format(result.firstPayment)}</dd></div>
            </dl>
            <p className="fine-print">
              {strategy === "full"
                ? "Full-payment example assumption: this is an eligible purchase, no balance was already being carried, the card provides a grace period, and the full statement balance is paid by the due date."
                : `Repayment model: APR ÷ 12 is applied once at the start of each modeled month, then the payment is made at month end. The minimum strategy uses the greater of 3% of the modeled statement balance or $${creditMinimumPaymentAssumption.floor}, capped at the amount owed.`}
            </p>
            <p className="fine-print">
              This educational estimate assumes no new purchases, fees, rate changes, missed payments,
              or daily balance changes. Many issuers calculate interest daily, and actual minimum-payment
              formulas and grace-period rules vary. Use the card agreement and statement for real decisions.
            </p>
          </div>
        )}
      </LessonSection>

      <LessonSection step={4} title="The agreement and statement are the source of the real cost.">
        <div className="reflection-prompts">
          <p>How did the payoff time and interest change between the partial and minimum strategies?</p>
          <p>Which statement fields would you check before choosing a payment amount?</p>
          <p>Why is a monthly simulation different from an issuer’s daily interest calculation?</p>
        </div>
        <KnowledgeCheck questions={knowledgeQuestions} />
        <div className="action-row">
          <Link className="button-link" to={routePaths.academy}>Return to Academy</Link>
          <Link className="text-link" to={routePaths.retirementAccounts}>Continue to retirement accounts</Link>
        </div>
      </LessonSection>
    </LessonLayout>
  );
}
