# Plan

> EDITING DIRECTIVE: DEVELOPER AND AGENT EDIT THIS FILE COLLABORATIVELY. THE DEVELOPER MUST REVIEW AND APPROVE ITS CONTENT.

Purpose: Track the five-week map, the next build checkpoints, testing, and simplification reviews.

## Working agreement

Developer: Choose priorities, plan only the next few checkpoints in detail, test results directly, and keep the map current.

Agent: Read the project documents and inspect the project. Where practical, keep each checkpoint small enough to run and judge. Do not expand scope or mark the Developer's verification complete.

When you begin this step, start a fresh chat so its transcript stays clean. For example:

`Read the project documents, inspect the project, and help me complete the next checkpoint.`

## Five-week map

The current plan for each phase, starting from the map in your pitch. Update it as the project evolves.

### Phase 1 — Ideate and pitch (Oct. 26–Nov. 2)

- Define Moneywise's purpose, audience, ethical boundaries, and visual direction.
- Choose the combined personality-guided Academy concept.
- Define the four dimensions, complete 16-type matrix, and three-lesson Academy launch scope.
- Establish the proposed architecture, MVP, risks, and source requirements.
- Include `branding/assets/moneywise-logo.svg` as **Provisional — Subject to Refinement** for the Phase 1 snapshot; logo redesign or refinement remains later approved work.
- Obtain Developer review, then Studio director approval before application development. **Completed November 2, 2026:** the Studio director approved the pitch during the class meeting and recommended narrowing the target audience. The Developer refined the primary audience to young adults ages 18–25, especially college students, recent graduates, and people beginning financial independence. `pitch.md` remains unchanged after approval.

### Phase 2 — Prove the core (Nov. 2–9)

- Finalize 16 questions, keyed scoring, anchor tiebreaks, 16 personality records, and recommendation rules.
- Create the React/TypeScript/Vite application after the recorded pitch approval.
- Build and verify one end-to-end journey through separate Personality Results and Personalized Learning Recommendations screens to the First Paycheck lesson.
- Deploy the proof and present evidence at the milestone review.

### Phase 3 — Revise, expand, build, and test (Nov. 9–16)

- Respond to milestone findings before expanding.
- Implement Retirement Accounts Explained and The Power of Compound Growth using the shared lesson structure.
- Establish responsive design tokens, core components, trait visualization, and lesson visual language.
- Test new calculations, routing, and previously working assessment behavior.
- Complete the Phase 3 simplification review.

### Phase 4 — Integrate and prepare for peer review (Nov. 16–30)

- Complete content, source, accessibility, responsive, privacy, and error-state reviews.
- Add only approved progress persistence and visual polish that fit remaining time.
- Verify the GitHub Pages production build across target browsers and devices.
- Conduct formative User testing and revise priority usability issues.
- Complete the Phase 4 simplification review and end with a peer-review-ready version.

### Phase 5 — Finish and showcase (Nov. 30–Dec. 7)

- Record peer-review observations separately from interpretation.
- Fix high-priority stability, clarity, accessibility, and visual-coherence issues.
- Recheck time-sensitive content and every external credit.
- Verify the public release, complete the final simplification review, breakdown, and debrief, and prepare showcase material.

**Preparation status, December 6, 2026:** The Phase 5 working tree includes visual-density and branding refinements, character integration, updated 16-profile insights, Academy lesson illustrations and guided interactions, and local shareable Results cards. These changes remain local and uncommitted. The December 6 audit passed 280 tests across 27 files, TypeScript validation, and the Vite production build. A manual-only Pages workflow is prepared locally; the live GitHub Pages setting, public URL, mobile/browser experience, exported PNG appearance, and final submission ZIP are not verified. The breakdown PDF and professor-provided debrief are not complete.

**Final delivery sequence:** (1) Developer reviews current app, artwork provenance, and documentation; (2) complete manual browser/assistive-technology and exported-PNG checks, recording actual results; (3) receive and complete the professor's `debrief.md`; (4) approve the breakdown draft, add screenshots, export and inspect every PDF page; (5) review all untracked assets and source, run the final gates, then obtain approval for commit/push; (6) inspect GitHub Pages settings, obtain separate approval to run the manual deployment workflow, and verify the live URL; (7) regenerate `commit-log.txt` from real history and download/inspect the GitHub ZIP from the intended branch. Do not treat a build or a pushed commit as proof of public deployment.

## Checkpoints

The next few results to build, each with what it should produce and how you will test it against the acceptance checks in `spec.md`. Test each result before moving on, including related behavior that already worked, and commit meaningful working checkpoints.

### Phase 3 approved checkpoints — November 13, 2026

The Developer approved the Phase 3 specification and authorized implementation through these checkpoints without pausing for minor design decisions. The priority order is educational value and November 16 delivery risk: complete both Academy lessons and core regressions before persistence or visual polish. Do not modify `pitch.md`, commit, push, or deploy without separate authorization.

#### 1. Audit and Phase 3 plan

**Produce:** Verify the Phase 2 Git snapshot, current source structure, tests, build, financial sources, known limitations, and reusable Academy patterns. Record the approved Phase 3 scope and acceptance checks.

**Accept when:** The Phase 2 baseline is reproducible; risks and deferrals are explicit; authoritative sources still support the planned claims; and the Developer approves the implementation direction.

**Status November 13, 2026:** Complete. `main` matched `origin/main` at `095987a`; 7 files and 107 tests passed; the production build passed with 46 transformed modules. The Developer approved fictional scenario tabs with an accessible comparison table for Retirement Accounts, a monthly compound-growth model, a small shared lesson structure, and versioned validated answer persistence after both lessons.

#### 2. Retirement Accounts Explained

**Produce:** A routed, source-reviewed lesson using Understand → See an Example → Interact → Reflect; three young-adult fictional scenarios; an accessible scenario selector; and a comparison of traditional 401(k), Roth 401(k), traditional IRA, and Roth IRA. Explain workplace versus individual access, general tax timing, possible employer matching, and the difference between contributing and investing. Do not include annual limits, tax rates, or personalized advice.

**Accept when:** Selecting each scenario visibly changes the contextual explanation and relevant account emphasis; all comparison information remains available as text; keyboard interaction works; source links and review date are visible; Academy and recommendation cards open the lesson; regression tests and the production build pass.

**Status November 13, 2026:** Agent implementation and automated verification complete; awaiting Developer visual/content review. Added the routed lesson, three changing fictional scenarios, keyboard-operable tabs, four-account comparison table, plain-language definitions, reflection, current IRS and Investor.gov sources, and shared lesson progress/section components used by both implemented lessons. Full verification passed 8 files and 111 tests; the production build passed with 49 transformed modules.

#### 3. The Power of Compound Growth

**Produce:** A routed lesson and pure domain calculator with starting balance, end-of-month monthly contributions, years, hypothetical annual return, monthly compounding, ending balance, total contributed, and modeled growth. Add an immediately updating visual breakdown and accessible yearly table.

**Accept when:** Assumptions and non-guarantee language are explicit; zero-return, zero-contribution, boundary, invalid-input, and hand-checkable cases pass; visual output has complete text/table equivalents; routes and Academy navigation work; all regressions and the build pass.

**Status November 13, 2026:** Agent implementation and automated verification complete; awaiting Developer visual/content review. Added the pure monthly calculator, routed simulator lesson, four immediately updating controls, ending/contribution/growth outputs, labeled visual comparison, yearly table, assumptions, risk language, sources, reflection, and cross-lesson navigation. Full verification passed 10 files and 122 tests; the production build passed with 52 transformed modules.

#### 4. Results, recommendations, and Academy navigation

**Produce:** Improve hierarchy and plain-language explanations without changing questions, scoring, classifications, or the separation between Results and Recommendations. Make recommendation reasons and navigation among Results, Recommendations, Academy, and lessons clear.

**Accept when:** Scoring and recommendation regression tests are unchanged and passing; every available lesson has a working action and return path; no percentage suggests scientific validation; and automated critical-journey checks pass.

**Status November 13, 2026:** Agent implementation and automated verification complete; awaiting Developer visual/content review. Improved the result identity and disclosure hierarchy, added growth suggestions, labeled recommendation reasons, added profile/recommendation return links, made every Academy lesson card functional, and added cross-lesson navigation. Approved scoring, questions, classifications, and recommendation rules are unchanged.

#### 5. Persistence, accessibility, and final verification

**Produce:** Versioned local persistence for validated assessment answers only; derived result recalculation; device-only privacy copy; reset/restart behavior; graceful invalid or incompatible data recovery; route-change focus management; targeted mobile, keyboard, Back/Forward, reduced-motion, and unavailable-route checks; documentation and simplification review.

**Accept when:** Valid saved answers recover after provider remount; malformed, stale, or incompatible records are ignored safely; reset removes saved data; Academy use does not require storage; automated tests and production build pass; unperformed physical-device and screen-reader checks remain explicitly manual.

**Status November 13, 2026:** Agent implementation and automated verification complete; manual Developer checks remain. Added versioned validated local answer persistence, derived result recovery, device-only privacy copy, reset/clear actions, blocked-storage fallback, route-change focus management, lesson progress controls compatible with hash routing, Back/Forward tests, and unknown-route regression coverage. Final automated verification passed 11 files and 136 tests; the production build passed with 55 transformed modules.

### Phase 3 completion checklist

- [x] The approved 20-question assessment preserves all 16 types, profiles, and recommendation mappings; scoring regressions pass with the revised ±10 contract.
- [x] All three Academy lessons are routed, available, interactive, and free of catalog dead ends.
- [x] All lessons use the shared Understand → See an Example → Interact → Reflect structure.
- [x] Retirement and compound-growth claims link to reviewed IRS and Investor.gov sources.
- [x] Compound-growth results separate contributed money from modeled growth and expose yearly text/table output.
- [x] Valid assessment answers persist locally; results remain derived rather than stored.
- [x] Invalid, incompatible, and blocked storage recover without preventing use.
- [x] Restart clears memory and saved answers.
- [x] Route focus, unknown routes, and browser Back/Forward have automated coverage.
- [x] `npm.cmd test` and `npm.cmd run build` pass.
- [ ] Developer manual browser, narrow-width, enlarged-text, touch, content, and financial explanation review.
- [ ] Screen-reader and physical-device testing; do not claim these until performed.
- [ ] Commit, push, GitHub Pages verification, and submission ZIP remain unauthorized or incomplete.

### November 16 assessment refinement — 16 to 20 questions

**Produce:** Replace the working assessment with exactly 20 conversational questions: eight agreement statements and twelve realistic scenarios, five questions per dimension. Preserve Cautious/Exploratory labels, all 16 personality types, Q13–Q16 anchors, personality profiles, recommendations, Academy behavior, and branding. Expand scoring and visuals to ±10, migrate local answers to schema v2, and introduce the two assessment sections without repetitive question headings.

**Accept when:** Question metadata and choice counts match the approved contract; all 16 codes remain reachable; both anchor directions resolve exact ties for every dimension; midpoint scenarios are not described as uncertainty; legacy v1 answers cannot create revised results; the 20-question journey, Back navigation, keyboard input, refresh recovery, Results, and Recommendations pass; TypeScript and the production build pass.

**Status November 16, 2026:** Agent implementation and automated verification complete; direct Developer/User comprehension testing remains. The full suite passed 12 files and 154 tests. The production build passed TypeScript validation and Vite bundling with 55 transformed modules. No Academy calculation, personality profile, recommendation mapping, branding, deployment configuration, or `pitch.md` content changed.

### Phase 4 approved checkpoints — November 28, 2026

The Developer approved expansion from three to six Academy lessons, a separate versioned Academy-completion record, one minor Q20 clarification, recommendation integration, responsive and accessibility verification, and a Phase 4 simplification review. Assessment scoring, anchors, 16 profiles, existing financial calculations, `pitch.md`, commits, pushes, and deployment remain outside the authorized changes.

#### 1. Assessment follow-up and source review

**Produced:** Clarified Q20 as automatic payday saving through the existing bank and retained Q12 as evaluation of a separate savings app/provider. Rechecked CFPB and FDIC guidance for cash flow, saving, financial goals, credit cards, APR, grace periods, and repayment limitations.

**Verified:** The question ID, choices, signed values, non-anchor status, scoring engine, persistence schema, profiles, and all 16 classifications remain unchanged. A content test asserts the contextual distinction.

#### 2. Six-lesson structure and completion

**Produced:** Added the three routes and catalog records in the approved order. Added one shared reversible completion control to all six lessons, card indicators, `n of 6` summary, reset, context state, and `moneywise.academy-progress.v1` storage containing completed IDs only.

**Verified:** Automated tests cover exact catalog order, all direct routes, four shared steps, explicit completion, reversal, reset, remount persistence, duplicates, malformed JSON, incompatible versions, unknown IDs, and blocked storage. Opening or reaching a lesson does not complete it automatically.

#### 3. Saving Money, Made Simple

**Produced:** Four method comparisons, practical habit guidance, a live fictional monthly plan, over-budget warning, non-negative available money, savings rate, 3/6/12-month projections, allocation text/visual, reset, reflection, and ungated knowledge check.

**Verified:** Domain and screen tests cover normal calculations, zero income, projections, over-allocation, negative and non-finite inputs, method changes, live updates, visual text equivalents, and completion availability independent of the knowledge check.

#### 4. Your Money, Your Goals

**Produced:** Flexible timeframe examples, SMART-style definitions, multiple-priority framing, and a live goal planner with target, saved amount, timeline, monthly amount, progress, monthly/weekly targets, completion estimate, reset, and optional unexpected-expense scenario.

**Verified:** Tests cover monthly and weekly math, completed and zero-dollar goals, zero contribution, invalid and non-integer timelines, negative values, progress, and the what-if adjustment.

#### 5. Credit Cards Without the Confusion

**Produced:** Debit/credit comparison, statement and credit-history terminology, three repayment strategies, explicit conditional grace-period example, fixed payment, illustrative minimum strategy, non-amortizing warning, bounded payoff model, assumptions, reflection, and ungated knowledge check.

**Verified:** Tests cover zero balance, full payment, hand-calculated fixed repayment, minimum-versus-larger-payment cost, too-low payment detection, 600-month termination, invalid APR/balance, live strategy changes, and accessible warnings.

#### 6. Recommendations, responsive review, and final verification

**Produced:** Kept existing recommendation triggers and neutral defaults, added at most one relevant new lesson before them, retained a maximum of three unique suggestions, and verified all six lessons are reachable. Improved route focus so navigation starts at the top without hiding the site header or outlining the whole main region.

**Verification November 28, 2026:** `npm.cmd test` passed 20 files and 195 tests. `npm.cmd run build` passed `tsc -b` and Vite with 68 transformed modules. Vite served locally at `http://127.0.0.1:5173/`, and an HTTP request returned 200 with the Moneywise title. Headless Chrome screenshots were visually reviewed at 1440×1000 and a scaled sub-480px CSS viewport; the catalog and representative lessons retained readable hierarchy, responsive grids, navigation, and no observed page-level overflow. This is browser rendering evidence, not physical-device, touch, screen-reader, enlarged-text, or participant testing.

### Phase 4 completion checklist

- [x] Six typed, routed, available lesson cards in the approved order.
- [x] Three new lessons have pure tested calculations, fictional defaults, source links, visible assumptions, reflections, and ungated knowledge checks.
- [x] Completion is explicit, reversible, separately persisted, validated, resettable, and safe when storage is unavailable.
- [x] All six lessons are reachable from the catalog and across controlled recommendation fixtures without duplicate suggestions.
- [x] Q20 is contextually distinct from Q12 without scoring or schema changes.
- [x] Automated keyboard semantics, native labels, live text feedback, text equivalents, focus transfer, and reduced-motion CSS remain present.
- [x] Desktop and narrow rendered screenshots received Agent visual review.
- [x] Full automated suite, TypeScript validation, and production build pass.
- [ ] Developer browser and content review.
- [ ] Physical touch-device, screen-reader, enlarged-text, and participant comprehension testing.
- [ ] Commit, push, deployment, and public URL verification remain unauthorized.

Studio director approval was confirmed by the Developer on November 9, 2026, as having occurred during the November 2 class meeting. Phase 2 may proceed through the approved checkpoints below. Do not modify the approved `pitch.md`.

### 1. Initialize the application and verify local development

**Produce:** Record the approval, audience refinement, and separate Personality Results and Personalized Learning Recommendations screens; initialize React, TypeScript, Vite, CSS, hash routing, Vitest, and the approved source structure. Do not implement scoring, assessment screens, results, recommendations, or Academy lessons in this checkpoint.

**Test:** Start the development server, run the initial automated test, and create a production build. Record the actual commands and outcomes without marking Developer verification complete.

**Status November 9, 2026:** Agent implementation and verification complete; awaiting Developer review. No commit, push, scoring, assessment screen, result screen, recommendation screen, or Academy lesson was created.

### 2. Implement and test the assessment scoring engine

**Produce:** Final four dimension definitions, 16 approved working questions, the five ordinary response states, the four forced-choice anchor states, numeric mapping, reverse-score markers, four internally identified anchor questions, qualitative balance language, deterministic code construction, explainability data, and 16 personality records. Recommendation rules and their screen remain outside this checkpoint.

**Test:** Calculate at least 16 controlled answer sets that produce every code, plus separate balanced, near-balanced, reverse-score, `Not sure yet`, missing-answer, invalid-answer, and exact-tie cases for every dimension. The Developer still reviews whether questions, names, family identities, and profile language feel neutral, distinct, age-appropriate, and understandable before content is considered final.

**Produce in code:** Typed question and personality records plus pure answer validation, dimension scoring, letter classification, qualitative interpretation, code construction, and profile lookup with automated tests.

**Test:** Verify missing and invalid answers are rejected; `Not sure yet` is accepted as `0` only on non-anchor questions; anchors reject `0`; repeated inputs are deterministic; all 16 codes are reachable; reverse-scored items, axis endpoints, raw zeroes, qualitative bands, and anchor tiebreaks are correct; two or more neutral answers trigger limited-response language; and every code resolves to exactly one complete content record.

**Status November 9, 2026:** Agent implementation and verification complete; awaiting Developer review. The assessment UI, Results UI, recommendation engine and screen, and Academy remain unimplemented.

### 3. Build the assessment interface

**Produce:** The one-question-per-screen assessment, interleaved order, progress, Back and Next navigation, answer revision, ordinary and anchor response options, and required-answer validation. Keep scoring in the tested domain layer.

**Test:** Complete the assessment by keyboard and pointer, revise earlier answers, distinguish missing from `Not sure yet`, verify unanswered recovery, and confirm the interface does not reveal anchor or scoring metadata.

**Status November 9, 2026:** Implemented one reusable question screen for eight agreement and eight scenario questions, hash-based question routes, progress, editable answers, native radio controls, required-answer recovery, responsive layouts, and session-only state. Automated tests cover missing-answer recovery, Back navigation, keyboard selection, and the complete 16-question path.

### 4. Build the 16-type results page

**Produce:** One shared data-driven Personality Results screen for all 16 codes, accessible bipolar trait scales, qualitative interpretations, strengths, blind spots, and expandable calculation disclosure.

**Test:** Sample all families and controlled codes; confirm displayed totals and marker positions match domain output; verify balanced and tied explanations, calculation details, keyboard access, and text equivalents without prominent percentages.

**Status November 9, 2026:** Implemented the shared result screen using the scoring engine's actual question text, selected labels, contributions, totals, interpretations, code, and profile. Four bipolar scales expose qualitative text alternatives. Direct result routes without session data show a recovery action.

### 5. Build recommendations, Academy, and the First Paycheck lesson

**Produce:** A separate deterministic recommendations screen, three-lesson Academy catalog, source-reviewed First Paycheck lesson, fictional assumptions, calculation rules, rounding rules, and pure paycheck/employer-match function. Upcoming lessons must not appear functional.

**Test:** Compare hand calculations with function output for zero, typical, and boundary contribution values. Verify that no input requests real personal data and no output claims to be a real paycheck estimate or personal recommendation. The Developer reviews every factual claim against its recorded source.

**Status November 9, 2026:** Implemented two-or-three lesson recommendations from dimension thresholds, the complete catalog, and a functional First Paycheck lesson with Understand, Example, Interact, and Reflect stages. Retirement Accounts and Compound Growth are labeled upcoming and have no functional action. The calculator covers 0%, 3%, 6%, and 10% contributions and rejects invalid input.

### 6. Verify the complete journey and document remaining issues

**Produce:** Landing, assessment, separate Personality Results and Personalized Learning Recommendations screens, Academy catalog shell, complete First Paycheck lesson, reflection, restart, hash navigation, and a concise record of known limitations. Deploy to GitHub Pages only when separately authorized.

**Test:** Complete the flow with mouse, keyboard, and touch-sized controls; revise an earlier answer; distinguish unanswered from `Not sure yet`; verify an unanswered question blocks submission with a clear recovery message; sample all families and trigger known codes and recommendations; confirm balanced and nearly balanced visuals have text equivalents and no percentages; open Academy without an assessment; use browser back; recover from an unknown route; restart; and test narrow mobile and desktop widths. Confirm motion respects reduced-motion settings.

**Status November 9, 2026:** Automated integration and production checks pass. The session-only result state intentionally recovers to an assessment-start prompt after a result or recommendation page refresh. The Developer still needs direct visual review at mobile and desktop widths, browser Back/refresh usability review, manual touch testing, a screen-reader pass, and participant usability testing.

### Phase 2 completion checklist

- [x] Studio director approved `pitch.md` during the November 2, 2026, class meeting; the Developer recorded confirmation on November 9, 2026.
- [x] All 16 working questions, ordinary and anchor response states, score mapping, reverse-score flags, balance bands, and tie rules are approved for Phase 2 implementation in `spec.md`.
- [x] Missing, directional, and `Not sure yet` states remain distinct from input through scoring results.
- [x] All 16 codes resolve to complete shared-structure content records; wording still requires Developer usability review.
- [x] Personality Results and Personalized Learning Recommendations are separate screens with a clear transition between them.
- [x] Controlled fixtures reach all 16 codes and cover both anchor directions for all four exact-tie paths.
- [x] Reverse-score, qualitative-band boundary, neutral-response, and limited-response cases pass.
- [x] Recommendation rules are deterministic, tested, and documented; Developer content review remains.
- [x] Financial claims and fictional assumptions are sourced in `research.md`; Developer source review remains.
- [x] Scoring, recommendation, and lesson calculations pass automated checks.
- [x] The approved end-to-end journey passes local automated integration checks.
- [ ] GitHub Pages deployment remains unauthorized and untested.
- [ ] Automated keyboard, chart-text, and reduced-motion structure checks pass; manual responsive, touch, and browser checks remain.
- [ ] The Developer has directly reviewed the result language and financial explanation.
- [x] Known defects and deferred scope are recorded before the milestone snapshot.

## Testing and evidence

Record what you tested and what happened. For peer testing, note what people did or said separately from your interpretation, keep it non-identifying, and record the revisions you made and how you verified them.

### Phase 3 Checkpoint 2 evidence

- **November 13, 2026 — Source review:** Rechecked current IRS guidance for 401(k), designated Roth, traditional IRA, and Roth IRA distinctions and current Investor.gov IRA guidance. The lesson uses general tax timing only and intentionally omits annual limits, tax rates, and individualized eligibility conclusions.
- **November 13, 2026 — Shared lesson structure:** Added one reusable lesson header, four-section progress navigation, section wrapper, and source footer. Refactored First Paycheck to use this structure without changing its calculator or fictional assumptions.
- **November 13, 2026 — Retirement interaction:** Added three fictional young-adult situations. Pointer selection and Left/Right/Home/End keyboard interaction change the named person, context, investigation questions, and explicit “In focus” labels on the full account comparison.
- **November 13, 2026 — Focused automated test:** 3 files and 7 tests passed for Retirement Accounts interaction, First Paycheck regression, and application routing.
- **November 13, 2026 — Full automated test:** `npm.cmd test` passed 8 files and 111 tests.
- **November 13, 2026 — Production build:** `npm.cmd run build` passed TypeScript validation and Vite production bundling with 49 transformed modules.
- **Verification boundary:** No claim is made for manual browser layout, physical touch-device, screen-reader, or participant comprehension testing. The Developer still needs to review the comparison table at narrow and enlarged-text widths and judge the financial wording directly.

### Phase 3 Checkpoint 3 evidence

- **November 13, 2026 — Calculation rule:** Implemented monthly compounding by applying `annual return ÷ 12` to the existing balance, then adding each contribution at month end. Intermediate balances keep full numeric precision; displayed money rounds to cents in the table and whole dollars in summary cards.
- **November 13, 2026 — Domain tests:** Verified a hand-calculated 12% one-year case, zero return, zero monthly contribution, hypothetical loss, yearly record count, negative money inputs, non-integer and out-of-range years, and out-of-range returns.
- **November 13, 2026 — Interaction tests:** Verified that changing all four sliders immediately updates ending balance, contributed money, modeled growth, visual text equivalent, and the number and contents of yearly rows.
- **November 13, 2026 — Source review:** Rechecked Investor.gov's compound-interest input model and its statement that investments involve risk. The lesson labels the return constant and hypothetical, includes negative-return exploration, and says the model is not a prediction.
- **November 13, 2026 — Full automated test:** `npm.cmd test` passed 10 files and 122 tests after the focused 3-file, 14-test set passed.
- **November 13, 2026 — Production build:** `npm.cmd run build` passed TypeScript validation and Vite production bundling with 52 transformed modules.
- **Verification boundary:** The visual breakdown and table have automated structure/text checks, not a screen-reader session. Manual narrow-width, enlarged-text, physical-input, and comprehension checks remain.

### Phase 3 Checkpoints 4–5 evidence

- **November 13, 2026 — Results and recommendations:** Reorganized the result name/code hierarchy, made the self-reflection boundary prominent, displayed existing growth suggestions, labeled each recommendation reason, and added explicit return paths. No scoring, question, type, or recommendation rule changed.
- **November 13, 2026 — Persistence:** Added a versioned record containing only a partial question-ID-to-response map. Every stored key and value is checked against current question options. Complete results are recalculated by the existing scorer; no result or financial input is stored. The November 16 assessment revision advances this record to schema v2 and removes the v1 key.
- **November 13, 2026 — Recovery:** Automated tests cover partial answer round trips, provider remount, direct Results recovery from complete saved answers, malformed JSON, incompatible versions, unknown questions, invalid responses, anchor-neutral corruption, blocked storage, and reset removal.
- **November 13, 2026 — Navigation and accessibility:** Added focus transfer to the main landmark on route changes. Automated tests cover keyboard scenario tabs, keyboard assessment controls, lesson progress without hash-route loss, all three lesson links, direct routes, unknown routes, and browser Back/Forward. Existing reduced-motion CSS remains in effect.
- **November 13, 2026 — Final automated test:** `npm.cmd test` passed 11 files and 136 tests.
- **November 13, 2026 — Final production build:** `npm.cmd run build` passed TypeScript validation and Vite production bundling with 55 transformed modules.
- **Verification boundary:** Responsive CSS and semantic structures were reviewed in source and jsdom, but no real-browser visual session, physical device, touch session, screen reader, screenshot comparison, or participant study was performed.

### November 16 assessment-refinement evidence

- **Question contract:** Automated data tests verify exactly 20 unique IDs; five questions and one anchor per dimension; eight agreement and twelve scenario items; five choices for Q1–Q12; four choices for Q13–Q20; direct scenario scoring; explicit reverse metadata; and retained Cautious/Exploratory labels.
- **Reachability and ties:** Controlled fixtures continue to reach all 16 personality codes. For every dimension, separate fixtures produce an exact zero with the existing anchor pointed toward each pole. Q17–Q20 remain non-anchor forced choices and offset the anchor in those tie fixtures.
- **Range and interpretation:** Domain tests verify ±10 extrema, qualitative boundaries through 10, invalid totals outside ±10, five contribution records per dimension, and marker positions at 0%, 50%, and 100% for −10, 0, and +10.
- **Response semantics:** Agreement `Not sure` answers score zero and can trigger limited-response language when both agreement items are uncertain. A meaningful Q9–Q12 midpoint also scores zero but does not trigger that uncertainty notice.
- **Persistence:** Schema v2 validates the expanded IDs and choices. Tests verify that the legacy 16-question v1 key is removed, incompatible v2 data is discarded, valid v2 answers recover, results are recalculated, blocked storage falls back to memory, and restart clears saved answers.
- **Journey:** Automated interaction completes all 20 questions, reaches Results and separate Recommendations, preserves edited and refreshed answers, displays both section introductions, reports progress out of 20, supports keyboard controls, and retains route-focus behavior.
- **Final verification:** `npm.cmd test` passed 12 files and 154 tests. `npm.cmd run build` passed TypeScript validation and produced the Vite bundle from 55 transformed modules.
- **Verification boundary:** Automated tests cannot establish that first-time Users find every question neutral or immediately understandable. Direct testing with ages 18–25 remains necessary, especially for the distinction between Q12's new provider and Q20's new feature, the midpoint choices, and completion time.

### Phase 1 evidence

- **November 2, 2026:** Reviewed the Project 5 brief and the unchanged course templates before documentation edits.
- **November 2, 2026:** Verified the financial references listed in `research.md` on official IRS, Investor.gov, CFPB, and FDIC domains. No annual contribution amount has been adopted as a Moneywise requirement.
- **November 2, 2026:** Confirmed the repository contains documentation only; no application dependencies or implementation files have been created.
- **Not yet tested:** Provisionally approved assessment wording, interpretation bands, neutral-response comprehension, personality profiles, recommendations, financial calculations, interface behavior, accessibility, responsive behavior, and deployment. These remain planned work, not completed results.

### Phase 2 Checkpoint 1 evidence

- **November 9, 2026 — Environment:** Node 22.23.2 and npm 10.9.8 on the Developer's Windows workspace.
- **November 9, 2026 — Dependency install:** Direct runtime, build, and test dependencies installed; npm audited 100 packages and reported 0 vulnerabilities.
- **November 9, 2026 — Automated test:** `npm.cmd test` passed 1 test file and 2 tests covering the landing hash route and unknown-route recovery.
- **November 9, 2026 — Production build:** `npm.cmd run build` completed successfully with TypeScript project validation and Vite 8.3.7; 27 modules transformed and `dist/` produced.
- **November 9, 2026 — Local server:** `npm.cmd run dev -- --host 127.0.0.1` reported ready in 579 ms at `http://127.0.0.1:5173/`. An HTTP request returned status 200 and confirmed the `Moneywise` page title. The temporary server was stopped after verification.
- **Verification boundary:** No interactive browser or device review was performed in this environment. The Developer still needs to inspect the rendered shell directly; scoring, assessment, results, recommendations, Academy content, and deployment remain intentionally unimplemented.

### Phase 2 Checkpoint 2 evidence

- **November 9, 2026 — Structured content:** Implemented all 16 interleaved assessment questions with stable IDs, exact working wording, dimension, directional key, reverse flag, anchor flag, and valid response options. Implemented four family records and all 16 personality records from `spec.md`.
- **November 9, 2026 — Scoring architecture:** Implemented pure TypeScript validation, per-question contribution scoring, independent dimension totals, qualitative bands, neutral counts, limited-response notices, deterministic anchor tiebreaks, four-letter code construction, and profile lookup. Each result retains the data needed to explain its calculation.
- **November 9, 2026 — Automated test:** `npm.cmd test` passed 3 test files and 90 tests. Coverage includes all 16 codes; both anchor directions for all four dimensions; reverse scoring; positive and negative totals; missing, invalid, unknown, neutral, and anchor-zero inputs; limited-response notices; all qualitative boundaries; deterministic repeat results; data cardinality; and every profile lookup.
- **November 9, 2026 — Production build:** `npm.cmd run build` completed successfully with TypeScript project validation and Vite 8.3.7; 27 modules transformed and `dist/` produced.
- **Controlled example — SAPC / The Method Maker:** Agreeing strongly with first-pole statements and disagreeing strongly with second-pole statements produces `-8` on S/E, A/I, P/F, and C/O, selecting S, A, P, and C.
- **Controlled example — EIFO / The Catalyst:** Disagreeing strongly with first-pole statements and agreeing strongly with second-pole statements produces `+8` on all four dimensions, selecting E, I, F, and O.
- **Verification boundary:** Question wording, family identities, profile tone, and limited-response language still need direct Developer usability review. Recommendation rules and all Checkpoint 3+ interface and Academy work remain unimplemented.

### Phase 2 Checkpoints 3—6 evidence

- **November 9, 2026 — Revised assessment:** Implemented eight agreement questions and eight scenarios, including four direct-scored non-anchor scenarios with neutral responses and four scenario anchors without neutral responses. All 16 codes and eight anchor-tie directions remain reachable in automated fixtures.
- **November 9, 2026 — Complete journey:** Automated interaction testing completes all 16 questions, reaches the detailed shared result, and continues to the separate recommendation screen. Additional tests cover missing-answer recovery, answer preservation through Back navigation, keyboard radio selection, unknown-route recovery, and direct-route recovery without a result.
- **November 9, 2026 — Results and recommendations:** Four accessible trait visuals render from actual totals; calculation details use the scoring output's exact question and selected-answer text. Recommendation tests cover triggered and balanced fallback paths and repeat determinism.
- **November 9, 2026 — Academy lesson:** Implemented and tested a fictional `$3,000` monthly paycheck with fixed illustrative deductions, employee contribution, capped employer match, total retirement contribution, take-home trade-off, and reflection.
- **November 9, 2026 — Automated test:** `npm.cmd test` passed 7 test files and 107 tests.
- **November 9, 2026 — Production build:** `npm.cmd run build` passed with TypeScript validation and Vite 8.3.7; 46 modules transformed and `dist/` produced.
- **November 9, 2026 — Local runtime:** Vite served the completed MVP at `http://127.0.0.1:5174/` after the default port was already occupied. The root returned HTTP 200 and the Moneywise document title. Both owned local preview processes were stopped after verification.
- **November 9, 2026 — Final rerun:** `npm.cmd test` again passed all 7 files and 107 tests. `npm.cmd run build` again passed TypeScript validation and the Vite production build with 46 transformed modules. This rerun did not add manual usability evidence.
- **Academy scope at snapshot:** Your First Paycheck & Employer Match is implemented and available. Retirement Accounts Explained and The Power of Compound Growth remain visible as upcoming and are planned for Phase 3.
- **Known refresh behavior:** Assessment answers and the derived result are held only in React memory. Refreshing or directly loading Results or Recommendations loses the active result and shows a recovery action to restart the assessment. Local persistence is deferred rather than silently manufacturing a result.
- **Verification boundary:** No interactive browser automation, screenshot comparison, screen-reader session, physical-device test, or participant usability test was available. CSS includes narrow-width layouts, visible focus, text equivalents, native controls, and reduced-motion overrides, but the Developer must directly inspect mobile and desktop rendering and complete manual browser, touch, assistive-technology, content-comprehension, and financial-explanation checks. GitHub Pages remains undeployed by instruction.

For later tests, record the date, build or commit tested, device/browser or test command, inputs, observed output, expected result, pass/fail status, and any follow-up change. Developer verification must be recorded separately from Agent verification.

## Simplification reviews

A project this size invites Agents to pile on code. Redirect them away from bloat, stacked patches, obsolete features, and edge cases that a simpler design or code-structure rule would prevent. At the end of Phases 3, 4, and 5, have the Agent identify these problems, then decide yourself what to change. Record what it found, what you decided and why, and the result. Update the architecture in `spec.md` if the structure changes.

### Phase 3 simplification review — November 13, 2026

- Replaced the First Paycheck-only lesson-card branch with one route field used by every available lesson.
- Replaced repeated lesson headers, step labels, progress, and source footers with a small shared lesson layout; retained lesson-specific screens and domain logic instead of building a generic lesson engine.
- Moved all Academy source lists into the content layer and reused route constants rather than duplicating route strings.
- Kept paycheck and compound-growth calculations in separate pure domain modules; no financial formula moved into React.
- Kept one assessment context and one versioned storage adapter; stored answers remain the only persisted assessment state.
- Retained the legacy separate First Paycheck reflection route because removing it would change established behavior without improving the milestone. The two new lessons include reflection within their shared four-step pages.
- No new dependency, illustration, animation system, scoring branch, personality component, or competing navigation/state approach was introduced.

### Phase 4 simplification review — November 28, 2026

- Reused the existing `LessonLayout` and added completion once there instead of duplicating controls across six screens.
- Added one reusable `KnowledgeCheck` for the three new lessons. It owns accessible radio groups and feedback but does not become a generic lesson engine or scoring system.
- Kept the three new financial formulas in separate pure domain modules and consolidated their duplicated cent rounding with the existing paycheck and compound-growth modules into `domain/academy/money.ts`.
- Removed the obsolete available/upcoming catalog branch and status field because all six approved lessons are functional. Every card now follows one route/action rule.
- Kept Academy completion in its own small context and storage adapter instead of expanding assessment state or storing calculator inputs. Validation derives allowed IDs from the typed lesson catalog.
- Preserved dedicated lesson screens because their interactions and financial assumptions differ materially; forcing them into one configuration-driven calculator would increase abstraction and weaken readability.
- Retained one global responsive/focus rule set and corrected the shared route-focus manager rather than patching individual screens after Chrome review.
- Kept the existing recommendation rules as candidate rules and added only one new-lesson selection step before them. This avoids six personality-specific maps, duplicate links, or claims that a personality measures competence.
- Added no dependency, animation, image asset, account connection, backend, or new saved financial state. The production dependency set is unchanged.
- Remaining intentional duplication is mostly lesson prose and local UI state. Currency formatters remain screen-local because display precision differs by activity; consolidating them would add options without simplifying the domain rules.

At the end of Phases 4 and 5, continue to inspect at minimum:

- scoring, recommendation, or financial rules duplicated in components;
- type-specific result components or conditions that should be one shared data-driven result structure;
- separate lesson layouts that should use the shared lesson structure;
- one-off responsive or accessibility patches that indicate a missing shared rule;
- unused dependencies, components, content fields, styles, and saved-state versions;
- obsolete experiments or conflicting navigation/state approaches;
- financial copy duplicated instead of linked to one reviewed content record; and
- stretch work that weakens core stability or polish.

For each review, record what was found, the Developer's decision, the reason, the resulting verification, and any architecture update made in `spec.md`.
