import { useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";

import { routePaths } from "../app/routePaths";
import { LessonLayout, LessonSection } from "../components/academy/LessonLayout";
import {
  retirementAccountComparisons,
  retirementLessonSources,
  retirementScenarios,
} from "../content/academy/retirementAccounts";

export function RetirementAccountsScreen() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const scenario = retirementScenarios[selectedIndex];

  function selectRelativeScenario(event: KeyboardEvent<HTMLButtonElement>) {
    let nextIndex = selectedIndex;
    if (event.key === "ArrowRight") nextIndex = (selectedIndex + 1) % retirementScenarios.length;
    if (event.key === "ArrowLeft") nextIndex = (selectedIndex - 1 + retirementScenarios.length) % retirementScenarios.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = retirementScenarios.length - 1;

    if (nextIndex !== selectedIndex) {
      event.preventDefault();
      setSelectedIndex(nextIndex);
      document.getElementById(`scenario-tab-${retirementScenarios[nextIndex].id}`)?.focus();
    }
  }

  return (
    <LessonLayout
      lessonId="retirement-accounts"
      title="Retirement Accounts Explained"
      introduction="Learn what common retirement-account names tell you—and what they do not—through three fictional early-adulthood situations."
      sources={retirementLessonSources}
      reviewedDate="November 13, 2026"
    >
      <LessonSection step={1} title="An account is a container, not an investment.">
        <p>
          A retirement account is designed for long-term saving and offers particular tax rules.
          A <strong>401(k)</strong> is offered through an employer. An <strong>IRA</strong>, or
          individual retirement account, is opened by an individual through a financial institution.
        </p>
        <div className="definition-grid">
          <article>
            <h3>Traditional</h3>
            <p>Generally shifts income tax later. The exact treatment depends on the account and a person's circumstances.</p>
          </article>
          <article>
            <h3>Roth</h3>
            <p>Generally uses money included in taxable income now, with tax-free qualified withdrawals later.</p>
          </article>
          <article>
            <h3>Contribution</h3>
            <p>Money an employee, individual, or employer adds to an account.</p>
          </article>
          <article>
            <h3>Investment growth</h3>
            <p>Change in value after money is invested. Growth can be positive or negative and is not guaranteed.</p>
          </article>
        </div>
        <p className="callout-note">
          Contributing and investing are two steps. Money can enter an account without being invested
          in the way its owner expects, so investment selections or plan defaults still matter.
        </p>
      </LessonSection>

      <LessonSection step={2} title="The useful questions change with the situation." className="scenario-panel">
        <p>
          These fictional people are not receiving recommendations. Each situation highlights which
          account details they would need to understand next.
        </p>
        <div className="scenario-tabs" role="tablist" aria-label="Choose a fictional situation">
          {retirementScenarios.map((item, index) => (
            <button
              id={`scenario-tab-${item.id}`}
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === selectedIndex}
              aria-controls="scenario-panel"
              tabIndex={index === selectedIndex ? 0 : -1}
              onClick={() => setSelectedIndex(index)}
              onKeyDown={selectRelativeScenario}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div
          id="scenario-panel"
          className="scenario-detail"
          role="tabpanel"
          aria-labelledby={`scenario-tab-${scenario.id}`}
        >
          <p className="eyebrow">Selected situation</p>
          <h3>{scenario.title}</h3>
          <p>{scenario.situation}</p>
          <p className="scenario-focus"><strong>What changes here:</strong> {scenario.learningFocus}</p>
          <h4>Questions this person could investigate</h4>
          <ul>{scenario.questions.map((question) => <li key={question}>{question}</li>)}</ul>
        </div>
      </LessonSection>

      <LessonSection step={3} title="Compare the account features side by side." className="interactive-panel">
        <p id="comparison-help">
          Accounts most relevant to the selected situation are marked “In focus.” The complete table
          remains visible so you can compare every account without treating any one as universally best.
        </p>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Retirement account comparison" aria-describedby="comparison-help">
          <table className="comparison-table">
            <thead>
              <tr>
                <th scope="col">Account</th>
                <th scope="col">Opened through</th>
                <th scope="col">Who contributes</th>
                <th scope="col">General tax timing</th>
                <th scope="col">Employer match</th>
                <th scope="col">Investing</th>
              </tr>
            </thead>
            <tbody>
              {retirementAccountComparisons.map((account) => {
                const isRelevant = scenario.relevantAccounts.includes(account.id);
                return (
                  <tr key={account.id} className={isRelevant ? "is-relevant" : undefined}>
                    <th scope="row">
                      {account.name}
                      {isRelevant ? <span className="focus-badge">In focus</span> : null}
                    </th>
                    <td>{account.openedThrough}</td>
                    <td>{account.contribution}</td>
                    <td>{account.taxTiming}</td>
                    <td>{account.employerMatch}</td>
                    <td>{account.investing}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="fine-print">
          This high-level comparison is educational, not tax or investment advice. Eligibility,
          deductions, plan features, withdrawal rules, and tax results depend on current law and individual circumstances.
        </p>
      </LessonSection>

      <LessonSection step={4} title="Account name, contribution, and investment are separate choices.">
        <div className="reflection-prompts">
          <p>Which label now tells you where an account is opened: 401(k) or IRA?</p>
          <p>What would you check to learn whether an employer contribution is available?</p>
          <p>Why does adding money to an account not guarantee investment growth?</p>
        </div>
        <div className="action-row">
          <Link className="button-link" to={routePaths.academy}>Return to Academy</Link>
          <Link className="text-link" to={routePaths.compoundGrowth}>Continue to compound growth</Link>
        </div>
      </LessonSection>
    </LessonLayout>
  );
}
