# Moneywise Project Checkpoint — End of Phase 4

**Checkpoint date:** November 28, 2026  
**Status:** Implemented and verified locally; awaiting Developer design and usability review  
**Version-control status:** Changes remain local and uncommitted  
**Deployment status:** Not published or deployed

## Phase 1–4 progress

### Phase 1 — Research, direction, and pitch

- Defined Moneywise for young adults ages 18–25, especially college students, recent graduates, and people beginning financial independence.
- Selected the combined personality-reflection and financial-education Academy direction.
- Established the four assessment dimensions, 16-type framework, source requirements, educational boundaries, and static client architecture.
- Recorded Studio director pitch approval and audience refinement.

### Phase 2 — Core application

- Created the React, TypeScript, Vite, React Router, CSS, Vitest, and Testing Library application.
- Implemented the assessment, deterministic scoring, all 16 personality profiles, Results, separate Recommendations, Academy catalog, First Paycheck lesson, reflection, and critical route recovery.
- Kept financial and assessment rules in pure domain modules rather than React components.

### Phase 3 — Academy and reliability expansion

- Added Retirement Accounts Explained and The Power of Compound Growth.
- Introduced the shared Understand → See an Example → Interact → Reflect lesson structure.
- Improved Results and Recommendations hierarchy and navigation.
- Added versioned assessment-answer persistence, derived result recovery, clear reset, and route-change focus management.
- Expanded the assessment from 16 to 20 questions while preserving every personality code and profile.

### Phase 4 — Practical-skills expansion

- Expanded the Academy from three to six complete lessons.
- Added Saving Money, Made Simple; Your Money, Your Goals; and Credit Cards Without the Confusion.
- Added separate versioned Academy completion, reversible completion controls, card indicators, progress summary, and reset.
- Integrated all six lessons into routing and controlled recommendation fixtures.
- Completed responsive Chrome review, accessibility-oriented automated checks, financial edge-case testing, and the Phase 4 simplification review.

## Current assessment architecture

- Exactly 20 questions: eight agreement items followed by twelve scenarios.
- Five questions per dimension and one anchor per dimension.
- Dimensions:
  - Security-focused (S) ↔ Experience-focused (E)
  - Analytical (A) ↔ Intuitive (I)
  - Planned (P) ↔ Flexible (F)
  - Cautious (C) ↔ Exploratory (O)
- Raw dimension range: −10 through +10.
- Negative totals select the first pole; positive totals select the second.
- A zero total displays as balanced while Q13–Q16 supply the deterministic code-letter tiebreak.
- Strength descriptions:
  - 0: balanced
  - 1–2: nearly balanced
  - 3–5: moderate lean
  - 6–10: stronger lean
- All 16 four-letter types remain reachable and resolve to one complete personality record.
- Results are educational response-pattern summaries, not validated psychological diagnoses or measures of financial competence.
- Assessment persistence uses `moneywise.assessment.v2`, stores validated answers only, and recalculates results.

## Six Academy lessons

1. **Your First Paycheck & Employer Match**
   - Adjust a fictional retirement-contribution percentage.
   - Observe employee contribution, fictional employer match, total retirement contribution, and simplified take-home pay.

2. **Saving Money, Made Simple**
   - Compare 50/30/20, pay-yourself-first, automatic saving, and small saving habits.
   - Build a fictional monthly plan with income, essential expenses, flexible spending, and planned savings.
   - View shortfall, non-negative available money, savings rate, projections, and allocation breakdown.

3. **Your Money, Your Goals**
   - Turn a goal into a target, timeline, and monthly step.
   - View remaining amount, monthly and weekly targets, progress, and estimated completion.
   - Explore an unexpected expense that reduces fictional saved money.

4. **Credit Cards Without the Confusion**
   - Learn debit/credit differences, statement terminology, APR, grace periods, credit history, and payment consequences.
   - Compare conditional full-statement, fixed-payment, and modeled-minimum strategies.
   - View estimated payoff, interest, repayment cost, and warnings for insufficient payments.

5. **Retirement Accounts Explained**
   - Select among three fictional young-adult situations.
   - Compare traditional 401(k), Roth 401(k), traditional IRA, and Roth IRA in an accessible table.
   - Distinguish accounts, contributions, employer matching, tax timing, and investments.

6. **The Power of Compound Growth**
   - Adjust starting balance, monthly contribution, years, and hypothetical return.
   - View ending balance, total contributed, modeled growth, visual breakdown, and yearly table.
   - Uses monthly compounding and end-of-month contributions.

All six lessons include the shared four-step structure, source links, fictional examples, limitations, reflection, and an explicit completion action. The three new lessons include knowledge checks that never gate completion.

## Scoring, recommendations, and completion

### Scoring

- Structured question content is the single source for prompts, choices, dimensions, reverse scoring, direct values, and anchors.
- Pure domain logic validates responses, calculates contribution records and totals, applies qualitative bands, resolves anchors, and selects one of 16 profiles.
- React screens render scorer output rather than reproducing scoring rules.

### Recommendations

- Recommendations derive from dimension totals and patterns, not personality names alone.
- Existing First Paycheck, Retirement Accounts, and Compound Growth conditions remain.
- Saving, Goals, or Credit may be added as one relevant new starting point.
- Output remains deterministic, explained, deduplicated, and limited to two or three lessons.
- Every lesson remains accessible from the complete Academy regardless of result.

### Academy completion

- Stored separately under `moneywise.academy-progress.v1`.
- Contains only a version and validated completed lesson IDs.
- Completion is never automatic.
- Users can mark a lesson complete, reverse it, or reset all Academy progress.
- Cards show text completion indicators and the Academy reports `n of 6 lessons completed`.
- Calculator inputs and knowledge-check answers are not persisted.
- Disabled or invalid storage falls back safely to in-memory use.

## Latest verification

- `npm.cmd test`: **20 test files, 195 tests passed**.
- `npm.cmd run build`: **passed**.
  - TypeScript `tsc -b`: passed.
  - Vite production build: passed.
  - 68 modules transformed.
- Local development server: returned HTTP 200 with the Moneywise title.
- Patch validation: clean except expected Windows LF-to-CRLF notices.
- `pitch.md`: unchanged.
- No commit, push, publication, or deployment.

Automated coverage includes:

- all 16 personality codes and both anchor directions;
- ±10 score limits and qualitative bands;
- 20-question journey and answer persistence;
- all six Academy cards and direct routes;
- four-step navigation and route focus;
- recommendations and deduplication;
- calculator normal, boundary, zero, invalid, and non-amortizing cases;
- completion persistence, reversal, reset, malformed data, unknown IDs, and blocked storage;
- native labels, keyboard-oriented controls, live feedback, alerts, text equivalents, and reduced-motion CSS.

## Financial model limitations

- Savings projections assume identical monthly deposits and exclude interest.
- Goal calculations exclude investment return; weekly amounts use `monthly × 12 ÷ 52`.
- Compound Growth assumes one constant annual return divided monthly, end-of-month deposits, and no fees, taxes, or inflation.
- Credit repayment uses `APR ÷ 12`, monthly interest before month-end payment, no new purchases or fees, and a 600-month limit.
- The credit minimum strategy—greater of 3% or `$35`—is a fictional disclosed assumption, not an issuer requirement.
- Actual cards may calculate interest daily and apply different APR, grace-period, fee, and minimum-payment rules.
- All activities are general educational simulations, not individualized financial, tax, legal, or investment advice.

## Known limitations and manual verification remaining

- Developer visual and content review remains outstanding.
- Physical mobile and tablet testing has not been performed.
- Physical touch testing has not been performed.
- No real screen-reader session has been completed.
- Enlarged-text and browser-zoom review remains.
- Firefox and Safari visual review remains.
- First-time participant comprehension and usability testing remains, including assessment neutrality and Q12/Q20 distinctiveness.
- Academy completion is browser-local and does not synchronize across devices.
- GitHub Pages or other public deployment remains unauthorized and unverified.

## Recommended next review

Before any further code or deployment decision, review:

1. Overall visual hierarchy and page spacing on desktop and mobile.
2. Long-lesson pacing and whether text blocks feel concise enough.
3. Calculator labels, default fictional values, and assumption language.
4. Completion controls and Academy progress visibility.
5. Recommendation wording and whether the new lesson suggestions feel helpful without stereotyping.
6. Keyboard, zoom, and screen-reader behavior in a real browser.

