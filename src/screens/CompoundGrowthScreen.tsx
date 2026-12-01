import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { routePaths } from "../app/routePaths";
import { LessonLayout, LessonSection } from "../components/academy/LessonLayout";
import { compoundGrowthDefaults, compoundGrowthSources } from "../content/academy/compoundGrowth";
import { calculateCompoundGrowth } from "../domain/academy/compoundGrowth";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const preciseCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function CompoundGrowthScreen() {
  const [startingBalance, setStartingBalance] = useState<number>(compoundGrowthDefaults.startingBalance);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(compoundGrowthDefaults.monthlyContribution);
  const [years, setYears] = useState<number>(compoundGrowthDefaults.years);
  const [annualReturnPercent, setAnnualReturnPercent] = useState<number>(compoundGrowthDefaults.annualReturnPercent);

  const result = useMemo(
    () => calculateCompoundGrowth({ startingBalance, monthlyContribution, years, annualReturnPercent }),
    [startingBalance, monthlyContribution, years, annualReturnPercent],
  );
  const largestPart = Math.max(result.totalContributed, Math.abs(result.modeledGrowth), 1);

  return (
    <LessonLayout
      lessonId="compound-growth"
      title="The Power of Compound Growth"
      introduction="Explore how a starting amount, repeated contributions, time, and one hypothetical return interact in a simplified model."
      sources={compoundGrowthSources}
      reviewedDate="November 13, 2026"
    >
      <LessonSection step={1} title="Growth can build on earlier growth.">
        <p>
          Compounding means a modeled return is applied to the current balance, including earlier
          gains or losses. More time creates more compounding periods. Recurring contributions add
          new money that can participate in later periods.
        </p>
        <div className="definition-grid">
          <article><h3>Money contributed</h3><p>The starting balance plus every monthly amount added.</p></article>
          <article><h3>Modeled growth</h3><p>The ending balance minus contributed money. It can be positive or negative.</p></article>
        </div>
        <p className="callout-note">
          This lesson assumes the same return every month for illustration. Real investment returns
          change over time, may be negative, and are never guaranteed.
        </p>
      </LessonSection>

      <LessonSection step={2} title="Meet Sam’s fictional starting point." className="scenario-panel">
        <p>
          Sam begins with {currency.format(compoundGrowthDefaults.startingBalance)}, adds {currency.format(compoundGrowthDefaults.monthlyContribution)} at
          the end of each month for {compoundGrowthDefaults.years} years, and explores a constant {compoundGrowthDefaults.annualReturnPercent}% annual return.
          This is a math example, not a forecast or suggested return.
        </p>
        <dl className="assumption-grid">
          <div><dt>Compounding</dt><dd>Monthly</dd></div>
          <div><dt>Contribution timing</dt><dd>End of month</dd></div>
          <div><dt>Fees and taxes</dt><dd>Not included</dd></div>
          <div><dt>Return pattern</dt><dd>Constant for the model</dd></div>
        </dl>
      </LessonSection>

      <LessonSection step={3} title="Change one assumption and watch the model respond." className="interactive-panel">
        <div className="simulator-inputs">
          <label>
            <span>Starting balance <strong>{currency.format(startingBalance)}</strong></span>
            <input
              type="range"
              aria-label="Starting balance"
              min="0"
              max="10000"
              step="100"
              value={startingBalance}
              onChange={(event) => setStartingBalance(Number(event.target.value))}
            />
            <span className="range-labels" aria-hidden="true"><span>$0</span><span>$10,000</span></span>
          </label>
          <label>
            <span>Monthly contribution <strong>{currency.format(monthlyContribution)}</strong></span>
            <input
              type="range"
              aria-label="Monthly contribution"
              min="0"
              max="1000"
              step="25"
              value={monthlyContribution}
              onChange={(event) => setMonthlyContribution(Number(event.target.value))}
            />
            <span className="range-labels" aria-hidden="true"><span>$0</span><span>$1,000</span></span>
          </label>
          <label>
            <span>Number of years <strong>{years}</strong></span>
            <input
              type="range"
              aria-label="Number of years"
              min="1"
              max="40"
              step="1"
              value={years}
              onChange={(event) => setYears(Number(event.target.value))}
            />
            <span className="range-labels" aria-hidden="true"><span>1 year</span><span>40 years</span></span>
          </label>
          <label>
            <span>Hypothetical annual return <strong>{annualReturnPercent}%</strong></span>
            <input
              type="range"
              aria-label="Hypothetical annual return"
              min="-5"
              max="12"
              step="0.5"
              value={annualReturnPercent}
              onChange={(event) => setAnnualReturnPercent(Number(event.target.value))}
            />
            <span className="range-labels" aria-hidden="true"><span>−5%</span><span>12%</span></span>
          </label>
        </div>

        <div className="growth-results" role="region" aria-label="Compound growth results" aria-live="polite">
          <div className="output-total"><span>Ending balance</span><strong>{currency.format(result.endingBalance)}</strong></div>
          <div><span>Total money contributed</span><strong>{currency.format(result.totalContributed)}</strong></div>
          <div><span>Modeled investment growth</span><strong>{currency.format(result.modeledGrowth)}</strong></div>
        </div>

        <div
          className="growth-visual"
          role="img"
          aria-label={`Breakdown: ${currency.format(result.totalContributed)} contributed and ${currency.format(result.modeledGrowth)} in modeled growth, for an ending balance of ${currency.format(result.endingBalance)}.`}
        >
          <div>
            <span>Contributed</span>
            <span className="growth-track" aria-hidden="true"><span className="growth-bar contributed" style={{ width: `${(result.totalContributed / largestPart) * 100}%` }} /></span>
            <strong>{currency.format(result.totalContributed)}</strong>
          </div>
          <div>
            <span>Modeled growth</span>
            <span className="growth-track" aria-hidden="true"><span className={`growth-bar ${result.modeledGrowth < 0 ? "loss" : "gain"}`} style={{ width: `${(Math.abs(result.modeledGrowth) / largestPart) * 100}%` }} /></span>
            <strong>{currency.format(result.modeledGrowth)}</strong>
          </div>
        </div>

        <details className="yearly-details">
          <summary>View the yearly breakdown</summary>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Yearly compound growth breakdown">
            <table className="yearly-table">
              <thead><tr><th scope="col">Year</th><th scope="col">Contributed</th><th scope="col">Modeled growth</th><th scope="col">Ending balance</th></tr></thead>
              <tbody>
                {result.yearlyBreakdown.map((row) => (
                  <tr key={row.year}>
                    <th scope="row">{row.year}</th>
                    <td>{preciseCurrency.format(row.totalContributed)}</td>
                    <td>{preciseCurrency.format(row.modeledGrowth)}</td>
                    <td>{preciseCurrency.format(row.endingBalance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
        <p className="fine-print">
          Calculation: the annual return is divided by 12. Each month, that monthly rate is applied
          to the existing balance, then the contribution is added at month end. Values shown are rounded;
          the calculation keeps unrounded values between months.
        </p>
      </LessonSection>

      <LessonSection step={4} title="Time and contributions do different work.">
        <div className="reflection-prompts">
          <p>What changed when you increased time but kept the monthly contribution the same?</p>
          <p>How much of the ending balance came from contributions rather than modeled growth?</p>
          <p>Why should a constant-return illustration not be treated as a prediction?</p>
        </div>
        <div className="action-row">
          <Link className="button-link" to={routePaths.academy}>Return to Academy</Link>
          <Link className="text-link" to={routePaths.retirementAccounts}>Review retirement accounts</Link>
        </div>
      </LessonSection>
    </LessonLayout>
  );
}
