# Specification

> EDITING DIRECTIVE: DEVELOPER AND AGENT EDIT THIS FILE COLLABORATIVELY. THE DEVELOPER MUST REVIEW AND APPROVE ITS CONTENT.

Purpose: Keep a concise, testable description of what the project should do now and how the system is structured to do it.

## Working agreement

Developer: Approve the intended behavior and the system's structure, test directly, understand each part well enough to explain it in your own words, and update this file whenever either changes.

Agent: Read the project documents and inspect the project. Turn the Developer's decisions into acceptance checks without inventing product choices or freezing details that still need testing. Propose structures suited to the project's scope, with their trade-offs, in plain language. Keep the architecture consistent with the actual project and point out where they have drifted apart. Do not restructure the project without the Developer's approval.

When you begin this step, start a fresh chat so its transcript stays clean. For example:

`Read the project documents, inspect the project, and help me specify what the next version should do.`

## Intended experience

What Users should be able to do and experience in the current version, tied to the goals in your pitch.

**Status:** Requirements below are Developer-approved unless marked **Provisional** or **Outstanding**.

Moneywise should help young adults ages 18–25, especially college students, recent graduates, and people beginning financial independence, reflect on how their assessment answers relate to four money-behavior dimensions, then move into practical financial education without judgment. The intended journey is:

**Landing → 20-question assessment → Personality Results → Personalized Learning Recommendations → Academy → interactive lessons → Reflection**

Users may instead enter Moneywise Academy directly. The assessment personalizes suggested starting points but never restricts lesson access. The experience must not assume employment, income, access to benefits, prior knowledge, or investable money.

Results describe response patterns, not psychological probabilities, diagnoses, fixed traits, financial competence, or likelihood of success. Lessons provide general education using fictional examples, not personalized financial, investment, legal, or tax advice.

## Behavior and acceptance checks

For each feature or behavior you are building, describe what it should do and what counts as working, including failure cases and accessibility where they apply. Distinguish approved behavior from provisional ideas, and leave untested details open until they are needed.

### Landing and navigation — Approved

- Introduce Moneywise's purpose and the self-reflection limitation in plain language.
- Offer separate actions to begin the assessment or browse Academy.
- Allow browser-back and direct Academy lesson navigation through hash-based routes.
- On an unknown route, show a useful recovery path rather than a blank screen.
- Provide a visible keyboard focus state and logical heading and landmark structure.

### Assessment — Approved contract; working wording implemented

- Present exactly 20 questions covering four dimensions, with five questions per dimension.
- Require one valid response per question before calculating a result; never silently substitute an answer.
- Let Users review or change earlier answers before submitting.
- Show progress in text as well as visually.
- Support keyboard and touch input without relying on drag gestures.
- Explain before submission that the activity is an original educational self-reflection framework, not a validated psychological test.
- Explain that Users do not need a job, financial account, or previous financial experience and may answer hypothetical situations based on what feels most natural.
- Use eight agreement questions followed by twelve situational multiple-choice questions. Each dimension has two agreement items and three scenarios distributed through the assessment.
- Agreement questions use Strongly disagree, Disagree, Not sure, Agree, and Strongly agree. `Not sure` is a valid answered state scored `0`; it is not equivalent to missing data.
- Q9–Q12 use five meaningful choices scored `-2`, `-1`, `0`, `+1`, and `+2`. Their midpoint is a balanced behavioral response, not uncertainty. Q13–Q20 use four directional choices scored `-2`, `-1`, `+1`, and `+2`.
- Q13–Q16 remain the internally identified anchors. Q17–Q20 are equally weighted direct scenarios but are not anchors.
- A missing response has no score and blocks submission until answered. Do not silently convert it to `0`.
- Avoid language suggesting a correct or financially superior response. The internal anchor and reverse-score metadata must never be presented as a signal that one question is more important.
- Introduce Q1–Q8 with “Let's talk about your money habits” and Q9–Q20 with “Now, what would you do?” Remove repetitive per-question category headings.
- **Approved November 16, 2026:** The revised conversational wording, interleaved dimensions, scoring metadata, ±10 range, existing anchor rule, and persistence migration below replace the 16-question Phase 2 assessment. Small-scale usability testing is still required before treating the wording as final content.

### Personality dimensions and scoring — Approved contract and interpretation bands

The four axes are:

1. Security-focused (S) ↔ Experience-focused (E)
2. Analytical (A) ↔ Intuitive (I)
3. Planned (P) ↔ Flexible (F)
4. Cautious (C) ↔ Exploratory (O)

For every axis, the first listed pole is negative and the second is positive. A standard second-pole agreement item maps Strongly disagree, Disagree, Not sure, Agree, and Strongly agree to `-2`, `-1`, `0`, `+1`, and `+2`. A first-pole agreement item is explicitly marked `reverse: true`, multiplying that response value by `-1`. Scenario choices contain their direct signed contribution and are not reversed. Five equally weighted values are summed, giving an integer raw total from `-10` to `+10`. Q13–Q16 anchors and Q17–Q20 forced-choice scenarios never receive `0`.

- Negative total → first letter: S, A, P, or C.
- Positive total → second letter: E, I, F, or O.
- Zero total → use the keyed sign of that dimension's internally identified anchor response. Because the anchor scale has no neutral option, it always supplies a direction.

The anchor breaks classification ties only. A zero raw total must still display as balanced, and the question must not appear more authoritative in the interface. The result explanation states that a direct preference response supplied the code letter when the overall answers were evenly split. The same answers always produce the same four-letter code. Tests must demonstrate that all 16 codes are reachable.

**Approved interpretation bands:** absolute total `0` is balanced, `1–2` is nearly balanced, `3–5` is a moderate lean, and `6–10` is a stronger lean. Directional language describes response patterns, for example, “Your responses leaned toward analytical decision-making.” The interface states that preferences and habits may change.

The initial version does not display numerical percentages. Each dimension uses a visual position normalized to `-10…+10` plus the primary qualitative labels balanced, nearly balanced, moderate lean, or stronger lean. Every visual has an equivalent text statement and does not imply probability, accuracy, fixed trait strength, scientific measurement, or prediction of financial outcomes. If both agreement answers on one dimension are `Not sure`, its explanation notes that the result is based on fewer directional responses. A meaningful zero-valued scenario midpoint does not trigger that notice.

#### Assessment questions — Approved working content

The IDs, axis, key direction, reverse-score status, and anchor status are internal. Question language is shown to Users; metadata is not.

| ID | Dimension | Format | Working prompt | Scoring | Anchor |
| --- | --- | --- | --- | --- | --- |
| SE1 | S/E | Agreement | I'd rather have extra money saved than spend it on something fun right away. | S; reverse | No |
| AI1 | A/I | Agreement | Before spending money on something important, I like to compare prices and options. | A; reverse | No |
| PF1 | P/F | Agreement | I like knowing ahead of time how much money I can spend and save. | P; reverse | No |
| CO1 | C/O | Agreement | When something new could help me manage or grow my money, I'd rather wait and see how it works for others first. | C; reverse | No |
| SE2 | S/E | Agreement | I'd be willing to save a little less for a month if it meant making a great memory. | E; standard | No |
| AI2 | A/I | Agreement | When making a money decision, I sometimes trust my gut more than the numbers. | I; standard | No |
| PF2 | P/F | Agreement | Even when I have a spending plan, I like having the freedom to change it. | F; standard | No |
| CO2 | C/O | Agreement | I'm open to trying a new way to save or manage money if I see a benefit. | O; standard | No |
| SE3 | S/E | Scenario | A weekend with friends conflicts with rebuilding savings after an unexpected expense. | Direct `-2…+2` | No |
| AI3 | A/I | Scenario | Two phone plans have different prices and perks. | Direct `-2…+2` | No |
| PF3 | P/F | Scenario | Friends change plans and the new activity costs more than expected. | Direct `-2…+2` | No |
| CO3 | C/O | Scenario | A new savings app offers a feature the current bank does not. | Direct `-2…+2` | No |
| SE4 | S/E | Scenario | Extra trip money could fund a fun group activity. | Direct forced choice | Yes |
| AI4 | A/I | Scenario | Mixed headphone reviews conflict with personal preference. | Direct forced choice | Yes |
| PF4 | P/F | Scenario | An unexpected $100 has no urgent use. | Direct forced choice | Yes |
| CO4 | C/O | Scenario | A friend's new money-organizing method competes with a working current system. | Direct forced choice | Yes |
| SE5 | S/E | Scenario | A valued concert ticket would slow a savings goal. | Direct forced choice | No |
| AI5 | A/I | Scenario | Two part-time jobs differ in practical details and personal fit. | Direct forced choice | No |
| PF5 | P/F | Scenario | A last-minute birthday dinner conflicts with a monthly going-out budget. | Direct forced choice | No |
| CO5 | C/O | Scenario | A bank adds an automatic savings feature while the current setup works. | Direct forced choice | No |

Scenario choices are stored with their exact User-facing labels in `src/content/assessment/questions.ts`. Q9–Q12 have five meaningful choices mapped in order to `-2`, `-1`, `0`, `+1`, and `+2`; Q13–Q20 have four choices mapped to `-2`, `-1`, `+1`, and `+2`. Scenario values are direct contributions and are never reverse-scored. Agreement Q1 items are reverse-scored; agreement Q2 items are standard.

These questions and their metadata were approved for the November 16 assessment refinement. Before the assessment is considered content-final, test their reading level, double meanings, social desirability, scenario variety, and whether Users distinguish an agreement-item `Not sure` response from a scenario midpoint. Each scenario remains hypothetical and answerable without employment or financial-product experience.

### Sixteen personality types and families — Approved working matrix

Families are determined by the first two letters. Their identities summarize orientation and decision style; the last two letters create meaningful variations in planning and exploration. The matrix is approved working content for Phase 2 and still requires later usability review; it is not a validated taxonomy.

#### SA — Measured Builders

Security-focused and analytical. This family tends to protect stability through evidence, comparison, and deliberate trade-offs.

| Code | Working name | Short description | Potential strengths | Possible blind spots | Educational financial-growth suggestions |
| --- | --- | --- | --- | --- | --- |
| SAPC | The Architect | Builds orderly financial foundations and prefers well-tested plans. | Preparation, consistency, careful comparison | May delay action while seeking certainty or resist useful change | Compare retirement-account structures; test paycheck assumptions |
| SAPO | The Strategist | Uses structure and research to pursue promising new options without losing sight of security. | Long-range thinking, informed experimentation | May overengineer decisions or underestimate emotional priorities | Explore compound-growth assumptions; compare account trade-offs |
| SAFC | The Calibrator | Protects stability while adjusting plans as new facts appear. | Practical analysis, measured flexibility | May repeatedly revise instead of committing or focus heavily on downside | Practice paycheck trade-offs; examine how match rules change outcomes |
| SAFO | The Optimizer | Looks for flexible, evidence-based ways to improve financial outcomes. | Resourcefulness, comparison, adaptive problem-solving | May chase marginal improvements or make simple choices feel complex | Test employer-match scenarios; vary compound-growth inputs |

#### SI — Steady Guides

Security-focused and intuitive. This family tends to protect stability through values, lived experience, and awareness of what feels sustainable.

| Code | Working name | Short description | Potential strengths | Possible blind spots | Educational financial-growth suggestions |
| --- | --- | --- | --- | --- | --- |
| SIPC | The Steward | Follows a steady plan and treats money as something to protect with care. | Reliability, patience, responsibility | May avoid unfamiliar options or rely on comfortable rules without comparing them | Learn paycheck and deduction basics; compare traditional and Roth structures |
| SIPO | The Wayfinder | Uses a clear plan and personal judgment to explore opportunities selectively. | Purpose, commitment, thoughtful courage | May become attached to an initial direction or overlook disconfirming details | Compare retirement accounts; test long-term projections and assumptions |
| SIFC | The Anchor | Maintains a sense of security while adapting gently to changing circumstances. | Resilience, restraint, awareness of personal limits | May remain with familiar choices too long or leave goals loosely defined | Explore paycheck allocation; learn how time changes compound growth |
| SIFO | The Scout | Protects a secure base while using instinct to investigate new possibilities. | Curiosity with boundaries, adaptability | May act on a promising impression before checking costs or rules | Practice account comparison; inspect risk and assumptions in projections |

#### EA — Intentional Explorers

Experience-focused and analytical. This family tends to pursue meaningful possibilities through research, design, and explicit trade-offs.

| Code | Working name | Short description | Potential strengths | Possible blind spots | Educational financial-growth suggestions |
| --- | --- | --- | --- | --- | --- |
| EAPC | The Curator | Plans valued experiences carefully and selects opportunities with evidence. | Prioritization, research, intentional spending | May rationalize preferred experiences or make plans too rigid | Compare take-home and saving trade-offs; examine retirement-account constraints |
| EAPO | The Producer | Turns ambitious possibilities into researched plans and concrete next steps. | Initiative, organization, informed exploration | May take on too many goals or assume a detailed plan controls uncertainty | Test compound-growth scenarios; explore employer-match assumptions |
| EAFC | The Editor | Revises choices as circumstances change while keeping attention on what matters most. | Discernment, flexibility, evidence-based adjustment | May optimize after every new detail or struggle to settle on priorities | Practice paycheck allocation; compare account features side by side |
| EAFO | The Experimenter | Learns by testing new options, observing results, and adjusting quickly. | Curiosity, analytical learning, adaptability | May treat financial choices as low-cost experiments when consequences persist | Explore projection uncertainty; compare account rules before acting |

#### EI — Responsive Pioneers

Experience-focused and intuitive. This family tends to value possibility, personal meaning, and responsiveness to the moment.

| Code | Working name | Short description | Potential strengths | Possible blind spots | Educational financial-growth suggestions |
| --- | --- | --- | --- | --- | --- |
| EIPC | The Grounded Dreamer | Makes plans for meaningful experiences while keeping exploration within chosen limits. | Purpose, imagination, follow-through | May build a plan around optimistic assumptions or avoid less inspiring details | Work through paycheck deductions; compare retirement-account basics |
| EIPO | The Trailblazer | Commits to an exciting direction and is willing to explore beyond familiar choices. | Vision, momentum, openness | May move quickly past uncertainty or treat enthusiasm as evidence | Test long-term scenarios; examine employer-match and account rules |
| EIFC | The Navigator | Adapts by feel, values present experience, and avoids unnecessary uncertainty. | Responsiveness, practical self-awareness | May postpone long-term structure or default to the most comfortable option | Practice flexible paycheck trade-offs; build a foundation in account types |
| EIFO | The Catalyst | Responds quickly to possibilities and brings energy to trying new approaches. | Initiative, creativity, comfort with change | May underweight future costs, details, or consistency | Explore compound-growth trade-offs; slow decisions through account comparison |

The short learning suggestions above are possible starting points, not the final recommendation engine. Actual recommendations primarily use individual scores and response rules. All Users can access all lessons.

### Personality Results — Approved

- Show the four-letter code and personality name as an approachable summary, not a diagnosis or destiny.
- Show the personality family, a meaningful description of financial tendencies, financial strengths, and possible blind spots.
- Show all four response tendencies as bipolar horizontal scales whose marker positions are derived from the actual dimension totals. Pair every scale with a qualitative label and equivalent text explanation.
- Use qualitative labels such as balanced, nearly balanced, moderate lean, and stronger lean. Do not feature percentages or imply scientific probability or precision.
- Render all 16 records through one shared result-page structure rather than type-specific pages.
- Treat every name and description as editable content data rather than branching presentation code.
- Include changeable habits using neutral language and explain that people with the same code may behave differently.
- Provide an accessible, expandable "How was my result calculated?" section. It identifies the questions contributing to each dimension, response-value and reverse-scoring rules, dimension totals, letter selection, anchor tie handling, and why a balanced total can still receive a letter.
- Use the actual deterministic assessment output throughout the result; do not manufacture or separately edit result values.
- End with a clear action to continue to the separate Personalized Learning Recommendations screen.

### Personalized Learning Recommendations — Approved

- Present recommendations on a dedicated screen after Personality Results, not inside the result page.
- Recommend lessons from actual dimension thresholds or meaningful answer patterns, not from the personality code alone.
- For every recommendation, show a brief explanation identifying the relevant response tendency without claiming a knowledge deficit.
- Show two or three recommended Academy lessons, a short preview of each lesson, and a clear action to enter a recommendation.
- Resolve multiple matches with a documented priority rule and show no more than three recommendations.
- If no specific rule matches, provide a neutral default recommendation.
- Always provide an option to browse the complete Academy.
- Recommendation boundary values and fallback behavior must have automated tests.

The Phase 2 rules recommend First Paycheck when S/E or P/F has an absolute total of at least `3`; Retirement Accounts when A/I or C/O has an absolute total of at least `3`; and Compound Growth when S/E or P/F leans at least `3` toward its first pole or C/O leans at least `3` toward exploration. If fewer than two rules match, deterministic neutral defaults fill the list to two. The interface shows two or three recommendations and each reason names the relevant response tendencies.

### Moneywise Academy — Approved

The current Academy catalog contains:

1. Your First Paycheck & Employer Match
2. Saving Money, Made Simple
3. Your Money, Your Goals
4. Credit Cards Without the Confusion
5. Retirement Accounts Explained
6. The Power of Compound Growth

Each lesson follows **Understand → See an Example → Interact → Reflect**. It includes concise source-verified copy, a fictional scenario, one meaningful interaction, plain-language assumptions, a reflection, source links, and a factual review date.

Financial content must distinguish workplace plans from IRAs and traditional from Roth tax treatment where relevant. A retirement account must not be presented as an investment by itself. Employer matching, eligibility, vesting, deductions, and tax situations vary; fictional examples must not be mistaken for universal rules. Annual contribution limits or other time-sensitive figures may appear only with a source and “reviewed on” date.

### Phase 4 practical-skills lessons — Approved and implemented

- **Saving Money, Made Simple:** Explain income, fixed and flexible expenses, needs and wants without judgment, and four flexible saving approaches. The calculator derives spending, non-negative available money, shortfall, savings rate, and 3-, 6-, and 12-month no-interest projections from fictional inputs.
- **Your Money, Your Goals:** Explain flexible timeframes, SMART-style goals, multiple priorities, and revisable plans. The calculator derives remaining amount, monthly target, weekly equivalent using `monthly × 12 ÷ 52`, progress, and completion time. An optional expense reduces the fictional amount already saved; no return is modeled.
- **Credit Cards Without the Confusion:** Explain debit and credit, statement terminology, credit-history basics, and repayment trade-offs. The calculator compares a conditional full-statement grace-period example, a fixed payment, and an explicitly assumed minimum payment. It detects payments that do not cover modeled interest and stops after 600 months.
- Every lesson remains accessible to every User, uses fictional values, labels limitations near its activity, and provides source links. Knowledge-check feedback never gates completion.

### Academy completion — Approved and implemented

- Completion is an explicit User action at the end of every lesson; opening a lesson or reaching Reflect never completes it automatically.
- Users may reverse completion and reset all Academy completion from the catalog.
- `moneywise.academy-progress.v1` stores only a version and validated completed lesson IDs. It never stores calculator inputs, assessment answers, scores, or financial data.
- Malformed, incompatible, unknown-ID, duplicated, or unavailable storage recovers safely. The current session remains usable when storage is blocked.
- Academy cards show a text completion indicator and the catalog reports `n of 6 lessons completed`; neither relies on color alone.

### Phase 2 First Paycheck lesson — Approved scope

- State that the User does not need a job or workplace benefits to learn from the scenario.
- Identify all salary, deduction, contribution, and employer-match figures as fictional assumptions.
- Let the User change at least a retirement contribution input and see employee contribution, hypothetical employer match, total retirement contribution, and estimated take-home trade-offs update deterministically.
- Do not imply that the scenario includes every payroll deduction or produces a real paycheck estimate.
- Explain the calculation and rounding in plain language.
- Allow zero contribution and boundary inputs without errors or misleading output.
- End with a reflection that describes trade-offs without prescribing a personally correct contribution.

The implemented fictional scenario uses `$3,000` monthly gross pay, `$450` illustrative withholding, a `$150` benefits deduction, and a fictional employer match equal to 50% of the employee contribution up to 6% of gross pay. The User changes an employee contribution from 0% through 10%. The fixed withholding is deliberately not recalculated and the result is labeled as an illustration, not a tax calculation or real paycheck estimate.

### Later launch lessons — Approved, not required for Phase 2

- **Retirement Accounts Explained:** Compare traditional 401(k), Roth 401(k), traditional IRA, and Roth IRA through an approachable interactive matrix or sorting activity. Do not recommend one account as universally best.
- **The Power of Compound Growth:** Adjust starting age, ending age, starting amount, monthly contribution, and hypothetical return. Separate contributions from hypothetical growth, label results as projections rather than promises, and explain that actual returns vary.

### Privacy, persistence, and restart — Approved and implemented

- Collect no accounts, credentials, income, balances, employer details, or other real personal financial data.
- Allow assessment restart and lesson replay.
- Core assessment and Academy browsing must work without local storage.
- Assessment answers and Academy completion use separate versioned, validated records. Both provide a clear reset and recover safely from missing, outdated, malformed, or unavailable storage.

### Shared accessibility and responsive checks — Approved

- All actions work by keyboard and touch; focus order remains logical.
- Text, controls, focus indicators, and meaningful graphics meet the selected WCAG contrast target.
- Do not use color alone to communicate traits, progress, or chart series.
- Charts have labels and equivalent text summaries.
- Motion respects `prefers-reduced-motion` and is never required to understand an outcome.
- Content remains usable at narrow mobile widths and enlarged text without horizontal page scrolling.
- Errors and unavailable state explain recovery in text.

## Phase 2 implementation status — November 9, 2026

- The complete MVP route sequence is implemented: Landing → 16-question Assessment → Personality Results → Personalized Learning Recommendations → Academy → First Paycheck lesson → Reflection.
- All 16 personality codes are reachable through deterministic fixtures. The Results screen reads the scoring engine's contribution records directly, so its question text, selected-answer text, reverse-scoring note, contribution, dimension total, qualitative band, assigned letter, and anchor-tie explanation share one source of truth.
- Recommendation rules are deterministic pure functions of dimension totals. They return two or three explained lesson suggestions and fall back to the documented neutral defaults when no threshold produces two matches.
- The Academy exposes three lesson records. Your First Paycheck & Employer Match is available and implemented. Retirement Accounts Explained and The Power of Compound Growth are upcoming and planned for Phase 3; they do not expose a functional lesson action in Phase 2.
- The First Paycheck calculator implements the fictional assumptions above and has automated examples at 0%, 3%, 6%, and 10%, including the match cap. It does not calculate taxes or a real paycheck.
- Final automated evidence: `npm.cmd test` passed 7 test files and 107 tests; `npm.cmd run build` passed TypeScript validation and produced the Vite production bundle from 46 transformed modules.
- Known limitation: assessment answers and the derived result are session-only. Refreshing or directly loading Results or Recommendations clears the active result and shows the documented recovery action. Persistence is deferred.
- Verification boundary: no completed manual mobile/desktop visual test, physical touch-device test, browser Back/refresh usability test, screenshot comparison, screen-reader session, or participant usability test is recorded. Those checks, content review, and deployment remain outstanding; automated structure checks are not substitutes for them.

## Phase 3 implementation status — November 13, 2026

### Checkpoint 2 — Retirement Accounts Explained

- Retirement Accounts Explained is available at `#/academy/retirement-accounts` from both the Academy catalog and recommendation cards.
- The lesson uses the shared Understand → See an Example → Interact → Reflect frame, progress navigation, typography, spacing, source footer, and return navigation now shared with First Paycheck.
- Three fictional scenarios cover a college student starting a first job, a recent graduate reviewing a workplace 401(k), and a young adult exploring an individually opened IRA. Selecting a scenario changes the context, learning focus, investigation questions, and text-labeled account emphasis.
- The accessible table compares traditional 401(k), Roth 401(k), traditional IRA, and Roth IRA across opening context, contribution source, general tax timing, possible employer match, and investing. It contains no annual contribution limit, tax rate, or universal recommendation.
- The content distinguishes account, contribution, employer contribution, and investment growth. It labels tax and eligibility explanations as high-level education rather than personal advice.
- Scenario tabs use tab semantics, selected state, managed tab stops, and Left/Right/Home/End keyboard behavior. The complete table remains present regardless of selection and uses an “In focus” text label rather than color alone.
- Automated evidence: 8 files and 111 tests pass, including scenario changes, keyboard tab behavior, all four account records, direct routing, and existing regressions. The production build passes with 49 transformed modules.
- Manual responsive, enlarged-text, physical-device, screen-reader, and participant comprehension review remain outstanding.

### Checkpoint 3 — The Power of Compound Growth

- The Power of Compound Growth is available at `#/academy/compound-growth` from the Academy catalog, recommendations, and the Retirement Accounts lesson.
- The pure domain calculator accepts starting balance, monthly contribution, whole years, and hypothetical annual return. It compounds monthly, adds contributions at month end, preserves precision between periods, and returns rounded ending balance, total contributed, modeled growth, and yearly records.
- The interface provides four range controls that update a live result region, labeled contribution/growth bars, and an accessible yearly table immediately. Negative hypothetical returns are supported so the visualization does not imply guaranteed growth.
- The lesson states that the constant return is a simplified educational assumption, excludes fees, taxes, and inflation, and does not predict performance.
- Automated evidence covers a hand-calculated monthly case, zero return, zero contribution, negative return, invalid inputs, immediate screen updates, text equivalents, yearly rows, direct routing, and existing regressions. Ten files and 122 tests pass; the production build passes with 52 transformed modules.
- Manual visual, enlarged-text, screen-reader, physical-device, and participant comprehension review remain outstanding.

### Checkpoints 4–5 — Results, navigation, persistence, and accessibility

- Results retain the shared data-driven personality structure and unchanged scoring output. The page gives the name priority over the four-letter code, displays strengths, blind spots, and existing growth suggestions, and states that the output is a self-reflection aid rather than a diagnostic or prediction.
- Recommendations remain on a separate route and use the unchanged deterministic rules. Each card labels its explanation as “Why this may fit,” and navigation connects Results, Recommendations, the full Academy, and all lesson routes.
- Assessment storage uses one versioned local record containing answers only. Question IDs and responses are validated against current structured question content before use. Results and recommendations are recalculated and never persisted as separate objects.
- Malformed JSON, unknown questions, invalid option values, anchor-neutral values, incompatible versions, and blocked storage fall back to empty in-memory state. Reset removes the local record and current answers.
- Assessment copy explains that saved responses remain in the current browser and are not sent to an account or server. Academy lessons work independently of storage.
- Route changes transfer focus to the main landmark. Lesson progress buttons scroll without changing the hash route. Browser Back/Forward, direct lesson routes, unknown-route recovery, and all three Academy actions have automated coverage.
- Final automated evidence is 11 files and 136 passing tests plus a successful 55-module production build. Real-browser visual, physical-device, touch, screen-reader, and participant testing remain manual.

### November 16 assessment refinement — Approved and implemented

- Expanded the assessment from 16 to 20 questions while retaining the four dimensions, all 16 personality codes, existing profiles, and recommendation rules.
- Preserved Cautious/Exploratory as the public C/O labels. The revised C/O questions consistently contrast waiting for evidence or retaining a working approach with carefully exploring a potentially useful new option.
- Preserved Q13–Q16 as the only anchor questions. Controlled fixtures demonstrate that both anchor directions resolve exact five-item zero totals for every dimension and that all 16 codes remain reachable.
- Expanded the valid raw range to `-10…+10`, extended the stronger-lean band through `10`, and derived trait-marker placement from the current per-dimension maximum.
- Upgraded local assessment persistence to schema v2. Legacy v1 data is removed rather than interpreted as a complete result, and current results remain derived from validated answers.
- The Academy lessons, financial calculations, personality content, visual branding, and recommendation mappings are unchanged by this refinement.
- Automated verification passed 12 files and 154 tests; the TypeScript/Vite production build passed with 55 transformed modules.

## Phase 4 implementation status — November 28, 2026

- The Academy exposes six available lessons in the approved order. All use the shared Understand → See an Example → Interact → Reflect layout, source footer, explicit completion control, and direct hash route.
- Saving Money, Money Goals, and Credit Cards use dedicated typed content records and pure domain calculators. Their inputs remain screen state and are never persisted.
- The recommendation engine retains the three existing lesson conditions and neutral defaults. One relevant new lesson may be placed first from S/E and P/F patterns, or A/I when S/E and P/F are relatively balanced; output remains deterministic, explained, deduplicated, and capped at three.
- Q20 now distinguishes an automatic payday transfer offered by the existing bank from Q12’s separate savings-app/provider scenario. Question ID, answer choices, direction, anchor status, scoring, personalities, and assessment schema remain unchanged.
- Academy completion is separate from assessment persistence and uses `moneywise.academy-progress.v1`. Automated tests cover round trips, de-duplication, incompatible and malformed data, unknown IDs, reset, reversal, and blocked storage.
- Route focus now resets the document to the top and focuses the main landmark without scrolling it past the header or drawing a page-sized browser outline. Interactive controls retain visible focus styles.
- Final verification evidence is recorded in `plan.md`. Headless Chrome desktop and scaled narrow-width screenshots were visually reviewed; no physical-device, touch, screen-reader, enlarged-text, or participant session was performed.

## Phase 5 implementation status — December 6, 2026

- The current landing and Academy introductions use the Developer-supplied logo and artwork with the Deep Forest and Buttercream visual system. The shared navigation retains landing, assessment, results, recommendations, and Academy routes through `HashRouter`.
- The 20-question assessment remains five items per dimension. The scorer validates responses, applies direct or reverse scoring as defined by question content, sums each dimension from −10 to +10, and uses the designated anchor only for an exact zero when constructing one of 16 codes. A zero is displayed as balanced even when an anchor supplies the code letter.
- Every personality has one code, current name, character mapping, short description, family, four financial strengths, four blind spots, and four ways to stretch. The current names include SAPC **The Architect** and SAFO **The Optimizer**. Results show the character, qualitative dimension cards, measurement bars, both pole explanations, and calculation details. Suggestions may link to existing Academy lessons without altering recommendation scoring.
- The Academy has six individually routed lessons, each with a mapped hero illustration and shared four-step layout. Retirement Accounts and Credit Cards use interactive term flashcards; Money Goals includes guided SMART-goal slides. Paycheck, savings, goals, credit repayment, and compound-growth activities use pure domain calculations. Knowledge checks do not gate completion.
- Assessment answers persist as validated versioned local browser data and generate the result on load. Academy completion stores only valid completed lesson IDs separately. Retake clears assessment answers after confirmation while preserving Academy progress. Calculator inputs are temporary screen state.
- Results sharing draws a 1080 × 1350 PNG in the browser from the current profile, actual logo, and mapped character. The preview uses that same exported blob. Download and supported Web Share file handoff use the blob; unsupported native sharing offers download. A public landing link is available only when `VITE_PUBLIC_APP_URL` is configured as a valid public HTTPS URL; otherwise Copy Link is disabled. No assessment answers, dimension totals, or financial inputs are embedded in the card or sent to a Moneywise service.
- Accessibility implementation includes semantic headings, labeled controls, route focus management, keyboard operation, dialog close/focus restoration, visible focus styling, responsive layout rules, and reduced-motion CSS. Real-browser assistive-technology and mobile verification remain required.
- Local verification on December 6: 280 tests across 27 files passed, TypeScript validation passed, and the production build passed. The share PNG and latest Phase 5 screens have not been visually verified in an interactive browser in this preparation pass. Public deployment, live links, final content review, and manual accessibility checks are still open.

## Architecture

How the system works and the structural decisions that keep it coherent, consistent, and easy to change. Adapt these sections to your project and tech stack.

### Overview

The main parts of the system, what each is responsible for, and how they connect. Include a simple diagram.

Moneywise is a static client-side React application. Structured content supplies questions, 16 personality records, lesson prose, and sources. Pure TypeScript domain functions transform answers and fictional lesson inputs. React screens render those outputs and manage navigation; they do not contain hidden scoring or financial rules.

```text
question content → answers → dimension totals → four-letter code → personality record
                                      │
lesson catalog → recommendation rules ┴→ suggested lessons
      │
      └→ lesson content → activity calculation → reflection/progress

hash route + current state → React screens → accessible visual/text output
```

The current layers are:

- `domain/assessment`: dimension scoring and deterministic letter classification.
- `domain/recommendations`: deterministic lesson selection and explanation rules.
- `domain/academy`: paycheck, match, compound-growth, savings-plan, money-goal, and credit-repayment calculations plus shared currency rounding.
- `content`: questions, personality records, lessons, and source records.
- `screens`: route-level landing, assessment, Personality Results, Personalized Learning Recommendations, Academy, lesson, and reflection views.
- `components`: reusable interface, assessment, lesson, and chart pieces.
- `storage`: versioned assessment-answer and Academy-completion adapters.
- `styles`: global rules and design tokens.
- colocated `*.test.ts` and `*.test.tsx` files: domain rules and critical interaction tests.

### Data and state

What information the system keeps, where each piece lives, and how it moves and changes. Name the single source of truth for each important piece of state.

- **Question definitions:** static typed content; the single source for prompt, dimension, direction, response mapping, reverse-score flag, and anchor flag.
- **Current answers:** application assessment state; the only mutable source during an assessment. Missing is represented separately from a valid zero-scored answer. Agreement `Not sure` answers represent uncertainty; Q9–Q12 zeroes represent a meaningful midpoint; anchors cannot hold `0`.
- **Dimension profile and personality code:** derived from current answers by the scoring function; never separately hand-edited.
- **Personality name and profile copy:** one static record keyed by each of the 16 valid codes.
- **Recommendation list:** derived from the trait profile and documented answer-pattern rules.
- **Lesson catalog and factual sources:** a typed summary catalog plus lesson-specific static content and dated source links.
- **Activity inputs:** lesson-screen state; calculation outputs are derived rather than independently stored.
- **Navigation:** the URL hash is the source of the active route.
- **Assessment progress:** versioned, validated local storage saves answers only. Results are derived from those answers.
- **Academy progress:** a separate versioned, validated record saves completed lesson IDs only. Calculator inputs and knowledge-check answers are never stored. Storage failure falls back to in-memory use.

The implemented `LessonSummary` catalog record contains an ID, title, summary, preview, estimated time, and route path. Individual lesson screens hold their four-step composition and activity state; their supporting content and source links live in `src/content/academy/`. The shared `LessonLayout` receives source titles, URLs, and a reviewed date. This is a small typed catalog with dedicated lesson screens, rather than a configuration-driven lesson renderer.

The assessment sources of truth live in `src/content/assessment/`, with pure validation and scoring in `src/domain/assessment/`. The scoring result contains each dimension's question IDs and text, selected answer labels, original values, reverse-scoring multiplier, scored contributions, total, qualitative band and explanation, assigned letter, neutral-response count, limited-response notice, anchor ID, and whether the anchor resolved an exact tie. Personality records are retrieved by the resulting four-letter code. Recommendation and paycheck rules are also pure domain functions; React components do not redefine them.

### Interaction loop

How User input or other events lead to changes in state and then to what the User sees, hears, or receives.

```text
User answers a question
→ assessment state changes
→ after valid submission, pure scoring calculates four response scores
→ sign and documented anchor tiebreaks select four letters
→ the code selects one personality content record
→ Personality Results renders trait scales, explanations, and calculation details
→ User continues to the separate learning-path screen
→ recommendation rules select and explain lesson suggestions
→ User opens any lesson
→ fictional inputs change
→ pure lesson calculation returns new outputs
→ interface explains what changed and why
→ the User explicitly marks a lesson complete, updating separate browser-local Academy progress
```

Invalid, incomplete, unknown-route, or unavailable-saved-state paths must return a clear recovery action rather than manufacturing data.

### Visual and content rules

The shared rules that establish the art style and keep the presentation consistent, such as branding, layout, color, type, motion, sound, and asset conventions.

- Use a modern editorial hierarchy with a restrained responsive content width, large sans-serif display type, readable body type, generous spacing, and consistent alignment.
- Current Phase 5 tokens use Buttercream `#F6F1E8`, Deep Forest `#263F35`, Muted Sage `#75866A`, and Soft Gold `#E3B75C`. Red Hat Display is used for display headings and Inter for body and navigation. Manual visual and contrast review remain outstanding.
- The Phase 1 SVG at `branding/assets/moneywise-logo.svg` remains historical. The current app uses the Developer-supplied transparent compass-and-sprout PNG at `src/assets/branding/moneywise-logo.png` in navigation and the Academy introduction.
- Use clean cards, dividers, and minimal geometric illustrations. Avoid mascots, cartoon game language, saturated reward effects, and generic banking-dashboard chrome.
- Build every layout from shared container, spacing, type, color, radius, and motion tokens rather than page-specific values.
- Motion should explain state change or hierarchy, remain subtle, and have a reduced-motion alternative.
- Trait charts and simulations pair visual output with plain-language summaries and visible assumptions.
- Use conversational, concise, nonjudgmental language. Define a technical term before relying on it.
- Label fictional examples, hypothetical returns, limitations, and source review dates near the relevant content rather than hiding them in a general disclaimer.
- Do not copy the distinctive appearance, wording, type names, descriptions, codes beyond Moneywise's approved axes, or illustrations of another personality or education brand.

### Structure rules

The conventions that keep the system lean: how files and code are organized, where new features belong, and the general rules that handle cases by design instead of one-off fixes.

- Domain functions may not import React or read the browser directly.
- Components render passed data and emit events; they do not redefine scoring, recommendation, or financial formulas.
- Content records reference source IDs instead of duplicating citation text.
- New lesson content uses the shared lesson structure; only its meaningful activity receives lesson-specific domain logic.
- Use one route-level screen per major experience stage and shared primitives for repeated interface patterns.
- Add dependencies only when they replace substantial reliable work; record their version, license, and purpose in `research.md`.
- Prefer native HTML controls and CSS/SVG over large UI or chart libraries.
- Do not create a generic visual lesson-builder or plugin system for the six known lessons.
- Handle invalid content and state through shared validation and recovery rules, not screen-specific patches.

### Decisions and changes

Consequential structural decisions, the alternatives considered, and why you chose as you did, including later changes to the structure.

- **November 2, 2026 — Combined product:** Chose personality-guided Academy over assessment-only or Academy-only concepts to connect a distinctive entry point with practical learning. Scope is controlled through three launch lessons.
- **November 2, 2026 — Static client architecture:** Chose React, TypeScript, Vite, and structured local content over a backend because the approved experience needs no accounts, live data, or private information.
- **November 2, 2026 — Pure domain logic:** Scoring, recommendations, and calculators stay separate from presentation so results can be explained and tested.
- **November 2, 2026 — Hash routes:** Chose hash-based navigation over server-style paths to support individual Academy views and browser history on GitHub Pages without rewrite configuration.
- **November 2, 2026 — Source-linked content:** Chose structured source records and review dates because financial rules can change and factual maintenance must not depend on searching interface components.
- **November 2, 2026 — Runtime AI excluded:** Chose predefined reviewed content over generated explanations to protect accuracy, privacy, reliability, and scope. AI-assisted development decisions will be documented separately.
- **November 2, 2026 — Sixteen-type classification:** Replaced four nearest prototypes with four binary score classifications and an internally identified anchor tiebreak for each axis. This makes every code explainable but increases content and test coverage.
- **November 9, 2026 — Explainable scoring payload:** Implemented assessment validation and scoring as pure TypeScript. Results retain raw responses and every scored contribution so the later Results screen can explain the calculation without recalculating or inventing values. Profile content remains separate from the scorer and React.
- **November 9, 2026 — Mixed assessment formats:** Replaced the all-agreement assessment with eight agreement questions and eight approved scenarios. Scenario options map directly to signed contributions; only agreement Q1 items are reverse-scored. This preserves the `-8` to `+8` totals, all 16 codes, qualitative bands, and anchor tie rule while allowing User-facing answers to be conversational.
- **November 9, 2026 — Session-only MVP state:** Assessment answers and the derived result remain in React session memory. A refreshed result URL shows a recovery action instead of manufacturing or persisting a result. Local storage remains deferred.
- **November 13, 2026 — Versioned answer persistence:** Phase 3 replaced the session-only limitation with a versioned local answer record. Stored data is validated against current questions, results remain derived, reset clears the record, and invalid or unavailable storage recovers to memory-only operation.
- **November 13, 2026 — Shared Academy structure:** All three lessons use one small layout and step-navigation component while retaining dedicated lesson screens and pure domain calculations. This creates consistent structure without a generic lesson-builder abstraction.
- **November 16, 2026 — Twenty-question assessment:** Added one forced-choice scenario per dimension, retained the four existing anchors, expanded domain totals and trait visualization to ±10, and separated meaningful scenario midpoints from uncertain agreement responses. Cautious/Exploratory remains the public C/O label.
- **November 16, 2026 — Persistence schema v2:** The changed question contract invalidates the 16-question saved-answer shape. The storage adapter removes the v1 key and validates only v2 question IDs and response options, preventing a legacy partial record from silently producing a revised result.
- **November 28, 2026 — Six-lesson Academy:** Expanded the typed catalog and hash routes rather than creating a second lesson system. Dedicated screens retain lesson-specific content while the shared layout owns four-step navigation, completion, and sources.
- **November 28, 2026 — Academy completion schema v1:** Added a separate completed-ID record rather than extending assessment storage or persisting calculator state. This keeps reset, validation, and privacy boundaries explicit.
- **November 28, 2026 — Credit repayment model:** Chose a transparent bounded monthly simulation over imitating issuer-specific daily-balance rules. The lesson states the monthly-rate, payment-timing, grace-period, minimum-payment, no-new-purchase, and 600-month-limit assumptions next to the results.
- **Outstanding as recorded November 28:** Usability-review the implemented question, profile, limited-response, near-balance, recommendation, and financial-explanation language; review recommendation thresholds after User testing; and decide on final branding. Phase 5 subsequently replaced the provisional in-app logo and refined typography and design tokens. Manual usability, content, and accessibility review are still open; no participant findings are recorded here.
