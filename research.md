# Research

> EDITING DIRECTIVE: DEVELOPER AND AGENT EDIT THIS FILE COLLABORATIVELY. THE DEVELOPER MUST REVIEW AND APPROVE ITS CONTENT.

Purpose: Keep the evidence, decisions, and current scope that guide the build.

## Working agreement

Developer: Direct the inquiry toward what the next decision needs, judge sources and options, make the consequential decisions, and keep this file current.

Agent: Read the project documents and inspect the project. Help investigate, compare options, and test assumptions quickly. Verify sources directly.

When you begin this step, start a fresh chat so its transcript stays clean. For example:

`Read the project documents and help me research what I need for the next build decision.`

## Inquiry and decisions

Record what informs your build decisions: the questions you investigated, useful sources and what they support, experiments and their results, and the decisions you made with your reasons. Distinguish evidence from assumptions; an Agent's recommendation alone is not evidence.

### Current status

The Developer approved the combined personality-assessment and Moneywise Academy direction on November 2, 2026. The Studio director approved the Moneywise pitch during the November 2, 2026, class meeting and recommended narrowing the audience from high school students through young adults to a more focused young-adult audience. The items below marked **Approved** define the current scope. Items marked **Provisional** or **Outstanding** require further research or Developer review before implementation.

### Product and audience

- **Approved refinement following Studio director feedback:** Moneywise is an educational web application for young adults ages 18–25, especially college students, recent graduates, and people beginning to navigate financial independence.
- **Approved:** Users are not assumed to have employment, income, investable money, or access to workplace retirement benefits.
- **Approved:** The experience combines a 20-question self-reflection assessment, four response-based binary dimensions, 16 four-letter personality types, transparent lesson recommendations, and a six-lesson Academy.
- **Approved:** The assessment is not scientifically validated, diagnostic, predictive of success, or a measure of financial ability. No personality, pole, or family is superior.
- **Approved:** The application requests no account, income, balance, credential, or other sensitive financial information.

### Assessment and personalization inquiry

- **Approved:** The four dimensions are Security-focused (S) versus Experience-focused (E), Analytical (A) versus Intuitive (I), Planned (P) versus Flexible (F), and Cautious (C) versus Exploratory (O). Selecting one letter from each axis creates all 16 possible codes.
- **Approved and implemented November 16, 2026:** Deterministic dimensional classification remains unchanged in purpose. Each dimension now has two agreement questions and three scenarios. Agreement Q1 items are reverse-scored; agreement Q2 items are standard. The first scenario uses five direct choices from `-2` through `+2`; the remaining two scenarios use `-2`, `-1`, `+1`, and `+2`. Negative totals indicate the first letter and positive totals indicate the second.
- **Approved:** If a dimension's five-item total equals zero, the keyed sign of its existing Q13–Q16 anchor response selects the classification letter. The interface still describes the raw dimension as balanced and explains that a direct preference response supplied the code letter. The anchor is a deterministic implementation tiebreaker, not a more authoritative question and is not presented that way to Users.
- **Approved:** A raw absolute total of `0` is “balanced,” `1–2` is “nearly balanced,” `3–5` is a moderate lean, and `6–10` is a stronger lean. Wording and thresholds still require direct usability review.
- **Approved working direction:** Families use the first two letters (SA, SI, EA, EI), and the 16 working names in `spec.md` are approved. Descriptions, strengths, blind spots, and learning suggestions remain provisional content pending usability review.
- **Approved:** The initial result uses qualitative labels and an accessible visual position rather than numerical percentages. It describes patterns in responses, not personality probabilities, fixed traits, scientific measurements, or predictions of financial outcomes.
- **Approved:** Recommendations use dimension scores and meaningful response patterns, never the personality label alone. Each rule explains why a lesson may be useful, and every lesson remains available to every User.
- **November 2026 working names:** SAPC was The Method Maker and SAFO was The Refiner at this stage. In Phase 5 the Developer renamed them The Architect and The Optimizer to match the supplied character artwork; codes and descriptions did not change.
- **Outstanding:** Usability-test the approved working questions for social-desirability bias, reading level, scenario variety, and how Users interpret the agreement-item `Not sure` response. In particular, review whether security-oriented scenario choices sound more responsible than experience-oriented choices. Review every profile for distinctiveness, tone, and consistency with its code.

### November 16 assessment refinement research review

- **Developer decision:** Retain Cautious/Exploratory as the public C/O labels. The five C/O questions use different contexts—general openness, a new app/provider, a friend's organizing method, and a new feature within an existing bank—to reduce repetition while preserving the shared wait-and-observe versus investigate-and-try preference.
- **Overlap review:** S/E scenarios consistently frame preserving savings against a valued experience; A/I scenarios frame detailed comparison against personal fit or instinct; P/F scenarios frame adherence to an existing plan against adjustment; C/O scenarios frame a working familiar approach against careful exploration. Some everyday situations naturally contain more than one consideration, but answer wording keeps the scored contrast tied to the assigned dimension.
- **Neutrality review:** Removed the claim that Q20's new feature could reach goals “faster,” because that implied the exploratory response was beneficial. Directional options avoid moral labels such as responsible, smart, careless, or bad. References to affordability and legitimacy preserve realistic safeguards without assigning extra score weight.
- **CFPB evidence reviewed November 16, 2026:** The CFPB financial well-being framework distinguishes financial security from freedom of choice and enjoyment of life. This supports using everyday security/experience trade-offs as educational reflection topics, but the validated CFPB scale does not validate Moneywise's types or scoring.
- **OECD/INFE evidence reviewed November 16, 2026:** The 2026 toolkit measures financial knowledge, behavior, attitudes, inclusion, resilience, and well-being among adults. This supports using concrete planning, comparison, and product-use situations as conceptual references, not copying its instrument or claiming equivalence.
- **Dew and Xiao evidence reviewed November 16, 2026:** The Financial Management Behavior Scale covers multiple observable financial-management behaviors. It supports behaviorally specific wording, but Moneywise remains an original non-psychometric self-reflection framework.
- **Remaining evidence need:** First-time Users ages 18–25 must still test comprehension, perceived neutrality, answer distinctiveness, completion time, and whether Q12 and Q20 feel sufficiently different in context.
- **Implementation evidence November 16, 2026:** Automated tests verify the 20-question structure, all 16 codes, both anchor directions, ±10 range, visual endpoints, v1-to-v2 storage incompatibility, full journey, and recommendation regressions. `npm.cmd test` passed 12 files and 154 tests; `npm.cmd run build` passed with 55 transformed modules.

### Academy and financial-content inquiry

- **Approved current catalog:** Your First Paycheck & Employer Match; Saving Money, Made Simple; Your Money, Your Goals; Credit Cards Without the Confusion; Retirement Accounts Explained; and The Power of Compound Growth.
- **Approved:** Each lesson follows **Understand → See an Example → Interact → Reflect** and uses predefined, source-verified content and deterministic calculations.
- **Approved:** Phase 2 fully implements only the First Paycheck lesson. The other two follow after the core journey works.
- **Evidence:** IRS guidance describes a 401(k) as a workplace-plan feature that permits employee wage deferrals and may include employer contributions. Eligibility, available features, vesting, and matching depend on the employer's plan; therefore, the lesson must label its scenario and match formula as fictional assumptions.
- **Evidence:** IRS guidance distinguishes a Roth IRA from a designated Roth account within a workplace plan. The comparison lesson must not use “Roth” as if it were one product, and must distinguish account structure, access, contribution eligibility, and tax treatment without claiming one option is best.
- **Evidence:** Investor.gov explains compound growth and investment risk and provides a public compound-interest calculator. The Moneywise simulator must label returns as hypothetical, allow for non-guaranteed outcomes in its explanation, and show contributions separately from projected growth.
- **Evidence:** FDIC Money Smart for Young Adults uses practical scenarios covering income, spending, saving, and credit. CFPB financial-education tools similarly use concrete activities and cash-flow exercises. This supports Moneywise's scenario-first, short-interaction lesson format.
- **Implemented Phase 2 assumptions:** The First Paycheck lesson uses fictional `$3,000` monthly gross pay, `$450` illustrative withholding, `$150` in benefits deductions, and a fictional 50% match on employee contributions up to 6% of gross pay. The fixed withholding is not a tax calculation and does not change with the contribution slider. Results use nominal dollars only; inflation and annual contribution limits are unnecessary for this lesson.
- **Evidence reviewed November 9, 2026:** CFPB defines gross income as pay before taxes and deductions and net income as take-home pay after deductions. IRS guidance confirms that traditional 401(k) plans may allow payroll deferrals and optional employer matching, and that plan-specific eligibility, match, and vesting terms vary. This supports the lesson's visible fictional assumptions and plan-variation caveats.

### Phase 4 practical-skills research review — November 28, 2026

- **CFPB saving evidence:** The emergency-fund guide describes cash flow as the timing of income and expenses, supports small and recurring saving habits, and warns that automatic transfers should be timed to avoid overdrafts. It also emphasizes that an appropriate emergency amount depends on the person’s situation. Moneywise therefore avoids mandatory percentages and treats 50/30/20 only as a flexible starting guideline.
- **CFPB goals evidence:** The Your Money, Your Goals toolkit provides tools for setting and revising goals, savings plans, spending tracking, cash-flow budgets, and debt decisions. Moneywise uses a transparent target-minus-saved calculation and makes the goal, timeline, and monthly amount revisable.
- **FDIC evidence:** Money Smart for Young Adults includes modules on setting goals, spending and saving plans, saving for goals, credit history, borrowing, and credit-card terms. This supports the selected lesson topics and short scenario/activity format; Moneywise does not reproduce the curriculum or claim equivalent instruction.
- **CFPB credit evidence:** CFPB explains that many issuers calculate interest daily, cards can have multiple APRs, minimum formulas vary, and a purchase grace period is not required. A full payment avoids purchase interest only when the card provides a grace period, the User is not carrying the relevant balance, and the agreement’s conditions are met. Moneywise therefore labels its monthly simulation as an estimate rather than a statement calculation.
- **Credit-model decision:** The fictional minimum strategy uses the greater of 3% of the modeled statement balance or `$35`, capped at the amount owed. This is an explicit educational assumption, not an issuer rule. Interest is applied once per modeled month at `APR ÷ 12`, payment follows at month end, new purchases and fees are excluded, non-amortizing payments are detected, and iteration stops at 600 months.
- **Savings-model decision:** Available money is `max(0, income − expenses − planned savings)`. A separate shortfall reports over-allocation. Projections multiply the same monthly deposit by 3, 6, and 12 and exclude interest.
- **Goal-model decision:** Remaining is `max(0, target − adjusted saved)`. The what-if expense reduces saved money without making it negative. Required monthly saving is remaining divided by whole months; weekly equivalent is monthly × 12 ÷ 52; completion time is rounded up to a whole month and omitted for a zero contribution.
- **Educational boundary:** All values are fictional defaults, no calculator input is stored, and no output is individualized financial advice. Direct comprehension testing remains necessary.

### Technical inquiry and decisions

- **Approved:** React, TypeScript, Vite, CSS, hash-based routing, and GitHub Pages. No backend, accounts, paid APIs, or runtime generative AI.
- **Approved:** Dimension scoring, letter classification, recommendations, and financial calculations remain pure TypeScript domain functions separate from React components and lesson prose.
- **Approved:** Lesson content and source references are structured data so factual claims can be reviewed without rewriting interface code.
- **Implemented November 28, 2026:** A separate `moneywise.academy-progress.v1` record stores validated completed lesson IDs only. It does not contain assessment or calculator data, and the Academy continues in memory if storage is unavailable.
- **Selected November 9, 2026:** React Router provides hash-based routes, browser history behavior, and unknown-route recovery without custom navigation code. Vitest uses the Vite configuration and TypeScript source directly; Testing Library and jsdom support behavior-focused component tests in a browser-like environment.
- **Implemented November 9, 2026:** Assessment answers remain in session-only React state for the MVP. Scores, recommendations, and paycheck outputs are derived rather than stored. This avoids stale or private persistence while keeping browser navigation within the active session.
- **Implemented November 13, 2026:** Phase 3 saves only a versioned map of assessment answers in local browser storage. Stored keys and values are checked against the current question records; results and recommendations remain derived. Invalid, incompatible, or blocked storage falls back to empty in-memory state, and reset clears saved answers.

### Phase 2 final verification — November 9, 2026

- **Implemented and verified by automation:** The MVP connects the landing page, 16-question assessment, dedicated Personality Results, separate Personalized Learning Recommendations, Academy catalog, First Paycheck lesson, and reflection through hash routes. A behavior test completes all 16 questions and reaches both post-assessment screens.
- **Assessment evidence:** Controlled fixtures reach every one of the 16 personality codes. Scoring tests preserve the exact selected answer, original value, reverse-scoring adjustment, scored contribution, total, qualitative interpretation, assigned letter, and anchor-tie status used by the Results explanation.
- **Recommendation evidence:** Recommendation rules derive only from dimension totals, return the same output for identical results, exercise triggered and balanced fallback paths, and return two or three lessons.
- **First Paycheck evidence:** Hand-checkable automated cases at 0%, 3%, 6%, and 10% employee contribution match the stated fictional `$3,000` gross pay, `$450` withholding, `$150` benefits deduction, and 50% employer match capped at 6% of gross pay. The lesson is implemented; Retirement Accounts Explained and The Power of Compound Growth remain planned Phase 3 lessons and are visibly marked upcoming.
- **Final command evidence:** `npm.cmd test` passed 7 files and 107 tests; `npm.cmd run build` completed TypeScript validation and a Vite production build with 46 transformed modules.
- **Known limitations:** Results and answers live only in React memory, so refreshing or directly opening a result or recommendation URL loses the active result and presents a recovery action. No completed manual mobile or desktop visual review, touch-device test, browser Back/refresh usability test, screenshot comparison, screen-reader session, or participant usability study is recorded. Assessment wording, personality and recommendation tone, the provisional logo, and financial explanation still require direct Developer and User review. GitHub Pages deployment remains unauthorized and untested.

### Phase 3 Retirement Accounts review — November 13, 2026

- **Developer-approved interaction:** Three fictional young-adult scenarios use tabs paired with one accessible comparison table. Selection changes the scenario explanation, investigation questions, and text-labeled relevant rows; it does not prescribe an account choice.
- **Verified IRS evidence:** The current IRS 401(k) overview supports employer-sponsored payroll deferrals, traditional and designated Roth tax treatment, optional employer contributions, and plan-specific matching. The IRS traditional/Roth IRA page supports individual IRA contribution eligibility, conditional traditional deductions, nondeductible Roth contributions, and general withdrawal tax distinctions.
- **Verified Investor.gov evidence:** Its IRA guidance describes IRAs as accounts an individual can open through a provider with investment choices. This supports the lesson's distinction between opening or contributing to an account and selecting investments within it.
- **Accuracy boundary:** The lesson omits annual contribution limits, tax rates, personalized eligibility answers, and claims that one account is best. Tax language remains deliberately general because deductions, qualified distributions, plan features, and eligibility depend on current law and individual circumstances.
- **Implementation evidence:** Retirement Accounts Explained is routed and available. Automated tests verify four account entries, all four lesson stages, scenario-dependent content, account emphasis, keyboard tab changes, and direct routing. On November 13, `npm.cmd test` passed 8 files and 111 tests and the production build passed with 49 transformed modules.

### Phase 3 Compound Growth review — November 13, 2026

- **Developer-approved model:** Starting balance, end-of-month monthly contributions, whole years, and a hypothetical annual return use monthly compounding. The annual rate is divided by 12; growth is applied before each month's contribution.
- **Verified Investor.gov evidence:** The current compound-interest calculator uses initial investment, monthly contribution, length of time, estimated annual interest rate, and compounding frequency. Investor.gov's risk guidance states that investments involve uncertainty and potential loss.
- **Model boundary:** Moneywise uses a constant monthly rate for education, not a sequence of real returns. It excludes fees, taxes, and inflation; permits negative hypothetical returns; separates contributions from modeled growth; and says explicitly that the result is not a prediction or guarantee.
- **Mathematical evidence:** A one-year `$1,000` start, `$100` end-of-month contribution, and 12% nominal annual return produces `$2,395.08`: `$2,200.00` contributed and `$195.08` modeled growth. Zero-return and loss cases also pass.
- **Implementation evidence:** The simulator, text-labeled visual, yearly table, routes, and sources are implemented. On November 13, `npm.cmd test` passed 10 files and 122 tests and `npm.cmd run build` passed with 52 transformed modules.

## Scope

### Stretch goals

Keep the current stretch goals in priority order, starting from your approved pitch, noting cuts and additions.

1. Budgeting and emergency-savings lessons.
2. Credit cards, credit scores, and debt lesson.
3. Investing risk and diversification lesson.
4. **Completed in Phase 3:** Versioned local assessment-answer persistence and recovery.
5. Additional scenario variants, geometric illustrations, and motion polish.
6. Extra assessment questions, family-specific layouts, or type-specific illustrations beyond the shared results structure.

**December 6 status:** The assessment expansion, emergency-saving and credit-card lessons, 16 character illustrations, six lesson illustrations, and restrained motion work were completed in later approved phases. An investing-risk/diversification lesson and family-specific result layouts remain outside the six-lesson app. This note updates outcomes without rewriting the earlier priority list.

### Scope changes

Record consequential changes to the approved scope: what changed, why, and what was added or cut. Update `spec.md` when a change alters the intended behavior.

- **November 2, 2026 — Studio director approval and audience refinement:** The Studio director approved the pitch during the class meeting and recommended narrowing the audience. The Developer refined the primary audience from ages 16–25 to young adults ages 18–25, especially college students, recent graduates, and people beginning financial independence. This changes audience emphasis, not the approved beginner-friendly approach: Moneywise still assumes no prior financial knowledge, employment experience, income, or access to workplace benefits. Per the course template, `pitch.md` remains unchanged after approval.
- **November 2, 2026 — Academy added during Phase 1 ideation:** The concept expanded from a personality assessment with three challenges into a personality-guided learning platform. To keep five-week scope realistic, the Developer approved exactly three launch lessons and one shared lesson structure. Only one lesson is required for the Phase 2 MVP.
- **November 2, 2026 — Ethical score presentation clarified:** Results use qualitative labels and a visual position, not numerical percentages. They summarize assessment answers rather than psychological probabilities, fixed characteristics, or financial predictions.
- **November 2, 2026 — Routing approved:** Individual Academy lessons will use hash-based routes to support browser navigation and GitHub Pages without server rewrite rules.
- **November 2, 2026 — Sixteen personalities approved:** The earlier four-archetype nearest-prototype model was replaced before development with four deterministic binary classifications producing 16 codes. The assessment increased from 12 to 16 questions. This expands content and testing scope, so all types must share one result structure and recommendations remain trait-driven.
- **November 2, 2026 — Assessment contract finalized for implementation review:** Added zero-scored `Not sure yet` to the 12 non-anchor questions, preserved forced-choice anchors, distinguished neutral from missing state, provisionally approved revised scenario wording, retained provisional qualitative score bands, and renamed SAPC and SAFO. Implementation remains pending Developer approval of this finalized contract.
- **November 2, 2026 — Temporary logo retained:** The Developer reviewed `branding/assets/moneywise-logo.svg` and chose to retain it for the Phase 1 submission as **Provisional — Subject to Refinement**. The Developer plans to redesign or refine the logo in a later phase; retaining this asset does not approve it as final branding.
- **November 9, 2026 — Situational assessment approved:** The Developer replaced the all-agreement working assessment with eight agreement questions and eight everyday scenarios, including four scenario anchors. The scoring range, four dimensions, 16 codes, qualitative bands, and anchor tie behavior remain unchanged.
- **November 9, 2026 — Phase 2 Academy proof completed:** Implemented the Academy catalog and First Paycheck lesson. Retirement Accounts and Compound Growth remain visible but explicitly upcoming and nonfunctional.
- **November 2, 2026 — Deferred or cut from launch:** Accounts, sensitive data, live financial connections, a backend, live AI explanations, paid APIs, a large Academy, unique result-page layouts, and bespoke illustrations for all 16 types.

## Sources and credits

List every external source, code library, asset, and dataset you use, with its link, license or usage terms, and required credit.

Reviewed November 2, 2026. These government sources are currently used as factual references only: Moneywise will paraphrase concepts, link to the source, and will not reproduce agency text, calculators, illustrations, seals, or branding. Before publishing copied or adapted media, verify that asset's specific usage terms. Time-sensitive claims must be rechecked near release.

### Financial education references

- **Consumer Financial Protection Bureau, “Financial well-being: The goal of financial education.”** https://www.consumerfinance.gov/data-research/research-reports/financial-well-being/ — Rechecked November 16, 2026. Supports the conceptual distinction between financial security and freedom of choice. Moneywise does not reproduce the CFPB scale or claim equivalent validation.
- **OECD/INFE, “Toolkit for Measuring Financial Literacy, Inclusion and Well-Being 2026.”** https://doi.org/10.1787/92f2d439-en — Reviewed November 16, 2026. Supports research-informed attention to financial behavior, attitudes, inclusion, resilience, and well-being. Moneywise is not an OECD instrument.
- **Jeffery Dew and Jing Jian Xiao, “The Financial Management Behavior Scale: Development and Validation” (2011).** https://www.afcpe.org/news-and-publications/journal-of-financial-counseling-and-planning/volume-22-1/the-financial-management-behavior-scale-development-and-validation/ — Reviewed November 16, 2026. Supports behaviorally specific financial-management questions. No Moneywise personality type is derived from or validated by this scale.

- **Internal Revenue Service, “401(k) plans.”** https://www.irs.gov/retirement-plans/401k-plans — Supports the basic definition of a 401(k), wage deferrals, employer contributions, and traditional versus designated Roth treatment.
- **Internal Revenue Service, “Retirement topics — Designated Roth account.”** https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-designated-roth-account — Supports workplace Roth account structure and tax-treatment distinctions. Annual figures on this or any page require a current-year check before use.
- **Internal Revenue Service, “Ten differences between a Roth IRA and a designated Roth account.”** https://www.irs.gov/retirement-plans/ten-differences-between-a-roth-ira-and-a-designated-roth-account — Supports the account comparison and prevents conflating Roth IRAs with Roth workplace accounts.
- **Internal Revenue Service, “Traditional and Roth IRAs.”** https://www.irs.gov/retirement-plans/traditional-and-roth-iras — Supports introductory IRA distinctions and links to current eligibility and contribution guidance.
- **U.S. Securities and Exchange Commission, Investor.gov, “Introduction to Investing.”** https://www.investor.gov/introduction-investing — Supports plain-language explanations of saving, investing, compound growth, risk, asset allocation, and diversification.
- **U.S. Securities and Exchange Commission, Investor.gov, “Compound Interest Calculator.”** https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator — Reference for the inputs and educational framing of compound-growth calculations; Moneywise will implement and test its own deterministic calculator rather than embed or copy this tool.
- **Consumer Financial Protection Bureau, “Your Money, Your Goals toolkit.”** https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/ — Rechecked November 28, 2026. Supports activity-based treatment of goals, income, spending, cash flow, saving, debt, and credit.
- **Consumer Financial Protection Bureau, “An essential guide to building an emergency fund.”** https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/ — Rechecked November 28, 2026. Supports situation-dependent emergency saving, small habits, cash-flow review, automatic-transfer cautions, and revisable saving routines.
- **Federal Deposit Insurance Corporation, “Money Smart for Young Adults.”** https://www.fdic.gov/consumer-resource-center/money-smart-young-adults — Rechecked November 28, 2026. Supports the target audience, practical scenario format, and topic selection around goals, spending, saving, borrowing, credit history, and credit cards.
- **Consumer Financial Protection Bureau, “What is a grace period for a credit card?”** https://www.consumerfinance.gov/ask-cfpb/what-is-a-grace-period-for-a-credit-card-en-47/ — Rechecked November 28, 2026. Supports conditional grace-period language and the distinction between paying in full under qualifying conditions and assuming interest is always avoided.
- **Consumer Financial Protection Bureau, “How does my credit card company calculate the amount of interest I owe?”** https://www.consumerfinance.gov/ask-cfpb/how-does-my-credit-card-company-calculate-the-amount-of-interest-i-owe-en-51/ — Rechecked November 28, 2026. Supports the limitation that many issuers use daily average balances and agreement-specific APR/payment rules rather than Moneywise’s monthly estimate.
- **Consumer Financial Protection Bureau, “Know Before You Owe: Credit cards.”** https://www.consumerfinance.gov/data-research/credit-card-data/know-you-owe-credit-cards/ — Rechecked November 28, 2026. Supports explanations of APR, fees, minimum payments, due dates, missed-payment consequences, and the cost difference between minimum and larger payments.
- **Consumer Financial Protection Bureau, “How to read a pay stub.”** https://files.consumerfinance.gov/f/documents/cfpb_building_block_activities_how-to-read-pay-stub_handout.pdf — Reviewed November 9, 2026. Supports the lesson definitions of gross income, deductions, and net or take-home pay.
- **Internal Revenue Service, “401(k) plan overview.”** https://www.irs.gov/retirement-plans/plan-sponsor/401k-plan-overview — Rechecked November 9, 2026. Supports payroll deferrals, optional employer matching, and plan-specific vesting.
- **Internal Revenue Service, “Matching contributions help you save more for retirement.”** https://www.irs.gov/retirement-plans/matching-contributions-help-you-save-more-for-retirement — Reviewed November 9, 2026. Supports the explanation that matching formulas depend on plan terms and illustrates a capped percentage match. Moneywise uses its own clearly fictional formula.

### Technical and creative credits

- **Moneywise provisional logo.** `branding/assets/moneywise-logo.svg` — Original SVG created collaboratively by the Developer and Agent for this project. No external image or logo asset was copied. Status: **Provisional — Subject to Refinement**. The mark uses a lowercase system-font wordmark and four rounded geometric fields inside a coin/compass circle. Colors: warm off-white `#F5F1E8`, charcoal `#262A27`, sage `#93A88F` and `#758D73`, and muted lavender `#B7A8C8` and `#9C8DAF`. No external attribution is required.
- **Runtime libraries installed November 9, 2026:** React 19.3.1 (MIT) and React DOM 19.3.1 (MIT) provide the component runtime; React Router DOM 7.18.5 (MIT) provides hash-based routing and recovery routes.
- **Build and language tools installed November 9, 2026:** TypeScript 7.0.2 (Apache-2.0), Vite 8.3.7 (MIT), and `@vitejs/plugin-react` 6.3.0 (MIT).
- **Test tools installed November 9, 2026:** Vitest 5.1.0 (MIT), jsdom 31.0.0 (MIT), Testing Library React 16.3.3 (MIT), Testing Library jest-dom 7.0.1 (MIT), `@types/react` 19.3.0 (MIT), and `@types/react-dom` 19.3.0 (MIT). These support TypeScript validation and behavior-focused component tests without adding an end-to-end browser dependency in Checkpoint 1.
- **Interaction test tool installed November 9, 2026:** Testing Library user-event 14.6.8 (MIT) supports keyboard and pointer interaction tests for the assessment journey.
- No external font, icon, illustration, photograph, or adapted creative asset was added in Checkpoint 1. Record each future dependency or asset here before use, including its version or creator, source link, license, modifications, and required attribution.

### Phase 5 current-state review — December 6, 2026

The November entries above record what was known at their dates. The current app serves young adults ages 18–25 and has 20 questions, five per dimension: Security/Experience, Analytical/Intuitive, Planned/Flexible, and Cautious/Exploratory. Negative totals select the first pole, positive totals the second, and an exact zero uses the dimension's designated anchor response to construct the four-letter code. The Results display still describes a zero as balanced. All 16 records remain data-driven; SAPC is now **The Architect** and SAFO **The Optimizer**. Results show four strengths, four blind spots, four ways to stretch, trait explanations, and a local share-image action. Trait-based lesson suggestions do not restrict the six-lesson Academy.

Phase 5 added a new compass-and-sprout PNG logo, a group landing illustration, 16 character PNGs, six lesson illustrations, lesson flashcards, guided SMART-goal slides, and a 1080 × 1350 locally rendered personality share card. The character and lesson files are mapped by code or lesson ID. The Developer reports using ChatGPT image generation for the logo, personality characters, and Academy illustrations, then reviewing and refining the visuals for consistency. The group landing illustration is Developer-supplied; its precise creation method and any usage terms still need confirmation. The earlier SVG above remains a Phase 1 historical asset, not the logo currently shown in the app. Do not infer that the PNGs share its provenance or license.

Agent work followed Developer-supplied briefs and corrections rather than runtime generation. A concrete Phase 5 correction was the Developer's direction to rename SAPC and SAFO to match the PNG character filenames while retaining their codes and scoring. The Developer also constrained the landing-page navigation and spacing after reviewing earlier visual output. Automated tests and builds checked implementation behavior; those checks do not stand in for the Developer's final visual approval. Saved transcripts cover earlier milestones, but this document does not claim that every Phase 5 exchange has already been exported.

The Developer reports using ChatGPT for ideation, requirements, educational-content refinement, development prompts, and artwork generation, and OpenAI Codex for application implementation, debugging, testing, and code organization. The Developer directed both tools and reviewed their output. The Developer also reports first-time-user feedback that prompted a shareable character card, clearer assessment questions and dimension explanations, and more interactive Academy lessons. This is the Developer's reported feedback and iteration history; no participant counts, study protocol, or measured learning outcome are claimed.

The assessment stores validated answers only in versioned browser `localStorage` (`moneywise.assessment.v2`); the result is derived again from those answers. Academy completion uses a separate `moneywise.academy-progress.v1` record of lesson IDs. Calculator inputs are not saved. Sharing exports only code, name, character, short profile description, and branding through a local canvas. No image or answer is uploaded by the app. Native file sharing depends on browser support. Copy Link is disabled until a valid public HTTPS `VITE_PUBLIC_APP_URL` is configured; no public URL has been verified. Browser storage is device-specific and can be cleared by the browser or User.

**Current technical credits checked against installed package metadata:** React and React DOM 19.3.1, React Router DOM 7.18.5, Vite 8.3.7, `@vitejs/plugin-react` 6.3.0, Vitest 5.1.0, jsdom 31.0.0, and Testing Library packages are marked MIT in their installed manifests; TypeScript 7.0.2 is recorded as Apache-2.0 in the earlier dependency review. Inter and Red Hat Display are installed as `@fontsource-variable/*` 5.3.0 packages; their installed `LICENSE` files and manifests identify the SIL Open Font License 1.1 and credit the Inter Project Authors and Red Hat Project Authors respectively. Keep the notices when redistributing font files. The financial references listed above are factual sources, not embedded agency assets; their live availability and time-sensitive details were not rechecked in this preparation pass.

**Verification boundary:** On December 6, `npm.cmd test` passed 280 tests across 27 files, `npx.cmd tsc -b --pretty false` passed, and `npm.cmd run build` passed. These checks cover score and calculator rules, routes, saved state, all 16 profile mappings, six-lesson structure, and share fallbacks. They do not establish real-device layout, assistive-technology behavior, visual quality of the exported PNG, live link availability, or public deployment. No peer-review finding or participant result is inferred from the repository.
