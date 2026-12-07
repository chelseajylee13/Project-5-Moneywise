# Phase 5 personality insights — content proposal

**Status:** Approved structure, editorially refined, and implemented locally for Developer review.

This content keeps the existing 16 codes, names, families, descriptions, and character mappings. Each table contains four labeled entries for each of the three existing Results cards. The labels and sentences are original Moneywise interpretations of the four assessment dimensions; they are prompts for reflection, not validated personality findings or predictions of financial outcomes.

The practical actions draw on general financial education topics covered by the [CFPB spending tools](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/), [CFPB emergency fund guide](https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/), and [FDIC Money Smart for Young Adults curriculum](https://catalog.fdic.gov/catalog/sfc/servlet.shepherd/document/download/069t000000ghr4CAAQ#page=6). These sources support practices such as tracking spending, setting goals, building savings, and comparing products; they do not validate Moneywise's personality types.

**Existing content expanded:** The former `strengths`, `blindSpots`, and `growthSuggestions` arrays in `src/content/assessment/personalities.ts` contained one to three short phrases per profile. These entries expand those phrases into four label-and-sentence pairs per card. Useful existing themes—preparation, comparison, flexibility, curiosity, and attention to trade-offs—remain and are more specific. The existing personality descriptions and family descriptions remain unchanged.

| Code | Current strengths / blind spots / stretch counts | Existing themes carried into this proposal |
|---|---:|---|
| SAPC | 3 / 2 / 2 | Preparation, consistency, careful comparison, and hesitation around change. |
| SAPO | 2 / 2 / 2 | Long-range thinking, informed exploration, and overengineering decisions. |
| SAFC | 2 / 2 / 2 | Practical analysis, measured flexibility, and repeated revision. |
| SAFO | 3 / 2 / 2 | Resourcefulness, comparison, adaptation, and marginal improvements. |
| SIPC | 3 / 2 / 2 | Reliability, patience, responsibility, and comfort with familiar rules. |
| SIPO | 3 / 2 / 2 | Purpose, commitment, thoughtful courage, and attachment to a direction. |
| SIFC | 3 / 2 / 2 | Resilience, restraint, personal limits, and loosely defined goals. |
| SIFO | 2 / 1 / 2 | Curiosity with boundaries, adaptability, and checking costs before acting. |
| EAPC | 3 / 2 / 2 | Prioritization, research, intentional spending, and plan rigidity. |
| EAPO | 3 / 2 / 2 | Initiative, organization, exploration, and competing goals. |
| EAFC | 3 / 2 / 2 | Discernment, flexibility, evidence-based adjustment, and shifting priorities. |
| EAFO | 3 / 1 / 2 | Curiosity, analytical learning, adaptability, and experiment costs. |
| EIPC | 3 / 2 / 2 | Purpose, imagination, follow-through, and optimistic assumptions. |
| EIPO | 3 / 2 / 2 | Vision, momentum, openness, and enthusiasm outpacing evidence. |
| EIFC | 2 / 2 / 2 | Responsiveness, self-awareness, and delayed long-term structure. |
| EIFO | 3 / 1 / 2 | Initiative, creativity, change, and underweighted future costs. |

## Measured Builders — Security-focused + Analytical

### SAPC — The Architect · Planned + Cautious

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Prepared foundations.** A planned spending limit may help you protect essentials before choosing extras. | **Waiting for certainty.** Waiting for every detail could delay a useful decision about an ordinary purchase. | **Set a deadline.** Give yourself one week to compare two phone plans, then choose using your top criteria. |
| 2 | **Steady routines.** Repeating a simple savings habit can make progress easier to notice over time. | **Rigid categories.** A fixed plan may feel frustrating when a bill or schedule changes unexpectedly. | **Add breathing room.** Reserve a small flexible amount in your monthly plan for surprises or spontaneous fun. |
| 3 | **Careful comparisons.** Checking prices and terms may help you spot recurring costs before signing up. | **Missed enjoyment.** Protecting savings first could leave little room for experiences you genuinely value. | **Plan an experience.** Choose one affordable activity and include it in your plan without changing your savings cushion. |
| 4 | **Clear priorities.** Written rules can help you decide which goals deserve your next paycheck dollars. | **Familiar default.** A known account or service may stay in place even when its terms no longer fit. | **Review one service.** Check the fees and features of one current account against one alternative, without pressure to switch. |

### SAPO — The Strategist · Planned + Exploratory

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Researched possibilities.** Exploring options with a written plan may help you compare opportunity with security. | **Overbuilt plans.** Researching every possible path could consume more time than a small decision deserves. | **Limit the shortlist.** Compare only two realistic options for your next purchase and record the deciding factor. |
| 2 | **Long-range view.** Thinking ahead can connect today's spending choices with a future trip or emergency cushion. | **Hidden preferences.** A detailed spreadsheet may overlook how strongly you value convenience, time, or enjoyment. | **Name your values.** Write three nonprice priorities beside the numbers before choosing a service or subscription. |
| 3 | **Measured exploration.** You may enjoy learning about unfamiliar tools before deciding whether they fit your goals. | **Too many options.** Several promising ideas at once may scatter money across too many priorities. | **Pick one experiment.** Try one new tracking method for two weeks while keeping other routines steady. |
| 4 | **Structured follow-through.** Milestones can turn a broad savings idea into steps you can revisit. | **Easy-to-miss assumptions.** A promising projection can feel certain if its changing inputs are easy to forget. | **Test the inputs.** Compare two hypothetical growth scenarios and note which assumptions drive the difference. |

### SAFC — The Calibrator · Flexible + Cautious

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Updating with new facts.** New information may prompt you to update a plan before it stops fitting. | **Endless revision.** Rechecking a workable decision could make it hard to act or notice progress. | **Choose a review date.** Set one monthly check-in for your plan instead of revising it after every purchase. |
| 2 | **Protective flexibility.** You can make room for changing expenses while keeping a savings cushion in view. | **Downside focus.** Looking for what could go wrong may crowd out modest, meaningful opportunities. | **Try a small yes.** Set a comfortable amount for one new activity and review how it felt afterward. |
| 3 | **Practical comparison.** Reviewing fresh terms can help you adapt when a subscription or phone plan changes. | **Unclear finish line.** Flexible goals may be hard to measure when the target keeps moving. | **Set one marker.** Choose a specific savings amount and date, then allow the route to change. |
| 4 | **Cautious testing.** Small changes may feel manageable when you can observe their effect before doing more. | **Sticking with familiar.** You may keep a comfortable option without checking whether a simpler one now exists. | **Compare a routine.** Put your current bill-paying method beside one alternative and check effort, cost, and reliability. |

### SAFO — The Optimizer · Flexible + Exploratory

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Resourceful comparisons.** You may spot useful differences between offers and adapt when better information appears. | **Chasing tiny gains.** Repeatedly switching for tiny gains could cost more time or attention than you expect. | **Define enough.** Decide the minimum improvement that would justify changing a phone plan or subscription. |
| 2 | **Adaptive problem-solving.** Testing a different spending routine can reveal what fits your actual schedule. | **Too many variables.** Changing several habits together may hide which one helped or created friction. | **Change one thing.** Try one spending check-in routine for two weeks before adjusting anything else. |
| 3 | **Informed curiosity.** Looking into new financial tools may help you ask better questions before using them. | **Too many steps.** A clever setup may become harder to maintain than a straightforward routine. | **Simplify a system.** Remove one unused category or reminder from your budget and see what changes. |
| 4 | **Security with options.** You can keep a cushion in mind while remaining open to new possibilities. | **Hidden terms.** An attractive offer may carry fees or conditions that blunt its appeal. | **Read three details.** Before trying a new account, check fees, access rules, and any introductory terms. |

## Steady Guides — Security-focused + Intuitive

### SIPC — The Steward · Planned + Cautious

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Reliable care.** A familiar bill routine may help you protect money needed for essentials. | **Comfortable rules.** A rule that once worked may continue even when your income or needs change. | **Check the fit.** Compare this month's actual bills with the amounts in your usual plan. |
| 2 | **Patient goals.** You may find it easier to save when a goal connects to people or values you care about. | **Questions left unasked.** An unfamiliar account may feel too complicated to investigate, even without opening it. | **Learn one term.** Look up one unfamiliar retirement account term and write it in plain language. |
| 3 | **Thoughtful restraint.** Pausing before a purchase can leave room for commitments you consider important. | **Skipped comparison.** Trusting a known provider may mean missing changes in fees or service quality. | **Compare two choices.** Check your current phone plan against one other plan using cost and coverage. |
| 4 | **Steady follow-through.** A clear routine may keep small savings contributions connected to a longer goal. | **Feeling bad about fun.** Spending on a valued experience may feel uncomfortable even when it fits your plan. | **Make a joy line.** Set aside a modest amount for an activity you want and use it deliberately. |

### SIPO — The Wayfinder · Planned + Exploratory

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Purposeful direction.** A personal goal can give your plan meaning beyond simply tracking numbers. | **Early attachment.** A direction that feels right may become hard to question after you commit. | **Ask for a counterpoint.** List one reason your preferred option might not fit before you choose it. |
| 2 | **Selective courage.** You may try a new approach when it supports a security goal you value. | **Thin evidence.** A promising story could outweigh fees or limitations you have not checked. | **Check the basics.** For one new service, compare its cost, access rules, and cancellation process. |
| 3 | **Committed planning.** Naming milestones may help you keep momentum toward a trip or emergency fund. | **Sticking to the plan.** Sticking with the original timeline may strain your budget when circumstances shift. | **Build an alternate route.** Write a lower-cost version of your goal in case your next paycheck changes. |
| 4 | **Value-led exploration.** Your instincts may help you notice opportunities that align with your priorities. | **Costs you might miss.** A meaningful choice can still compete with bills or savings you care about. | **Compare the trade-off.** Put a desired purchase beside one other goal and note what each would delay. |

### SIFC — The Anchor · Flexible + Cautious

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Steady adaptability.** You may adjust daily spending without losing sight of a basic safety cushion. | **Loose targets.** Keeping plans open may leave a savings goal without a clear next step. | **Name the next step.** Choose one small amount to save from your next paycheck. |
| 2 | **Personal limits.** Noticing when a choice feels financially uncomfortable may prompt a helpful pause. | **Familiar fallback.** A known choice may seem safest even when its terms deserve another look. | **Review one bill.** Check whether your current subscription still matches how often you use it. |
| 3 | **Gentle course changes.** Small adjustments can help your routine survive an uneven work or school schedule. | **Delayed decisions.** Waiting for a comfortable moment may postpone a manageable money task. | **Use ten minutes.** Pick one money task and spend ten minutes starting it this week. |
| 4 | **Protective instincts.** You may notice when a purchase threatens money reserved for essentials. | **Unseen growth.** Focusing on immediate stability may make longer goals feel too distant to consider. | **Sketch a future goal.** Write a rough amount and date for something you may want later. |

### SIFO — The Scout · Flexible + Exploratory

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Curiosity with boundaries.** You may explore a new option while still wanting a secure base. | **First impression wins.** A service that feels useful may have costs or restrictions you have not seen. | **Check before joining.** Read the fees and cancellation terms before starting a free trial. |
| 2 | **Responsive learning.** Trying a small change can show how it fits your real spending patterns. | **Scattered routines.** Switching tools often may make it harder to see whether a habit is working. | **Keep one anchor.** Use the same weekly balance check while testing a new planning method. |
| 3 | **Practical instincts.** You may spot when a familiar plan no longer matches your circumstances. | **Uneven follow-up.** A promising idea may lose momentum without a simple next step. | **Write the follow-up.** After exploring an option, record one action and a date to revisit it. |
| 4 | **Balanced curiosity.** Protecting essentials can give you room to investigate new experiences thoughtfully. | **Looks familiar, works differently.** A new financial tool may seem like a familiar one while working differently. | **Compare the rules.** Put two similar accounts side by side and note one important difference. |

## Intentional Explorers — Experience-focused + Analytical

### EAPC — The Curator · Planned + Cautious

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Intentional enjoyment.** Planning for a valued experience can make its cost clearer before you commit. | **Seeing what you want.** Research may support an experience you already want while other costs receive less attention. | **Price the whole plan.** Include transport, food, and fees when estimating one trip or event. |
| 2 | **Selective research.** Comparing options may help you choose experiences that match both price and meaning. | **Overplanned moments.** A tightly scheduled budget may leave little room for changes that make an outing enjoyable. | **Leave a margin.** Add a small flexible amount to your next planned outing. |
| 3 | **Clear trade-offs.** A spending plan may help you protect your favorite activities without ignoring essentials. | **Delayed pleasure.** Searching for the perfect deal could keep you from choosing a good enough option. | **Set a choice date.** Compare two options for one activity, then decide by a date you choose. |
| 4 | **Careful selection.** Checking details may help you avoid paying for experiences that do not really fit. | **Little room for surprises.** Funding several planned experiences may leave less room for an unexpected bill. | **Pair two goals.** Put a small savings contribution beside your next experience fund in the same plan. |

### EAPO — The Producer · Planned + Exploratory

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Ambitious structure.** Turning a big idea into milestones may help you see what it would cost. | **Crowded calendar.** Several appealing goals may compete for the same paycheck dollars. | **Rank three goals.** Choose one priority for this month and park the others for later review. |
| 2 | **Informed initiative.** Research can help you pursue new opportunities with a clearer picture of the trade-offs. | **Optimistic timing.** A detailed plan may assume income or expenses will stay steadier than they do. | **Try a slower version.** Recalculate one goal with an extra month and a smaller contribution. |
| 3 | **Goal momentum.** A visible next step may keep an experience fund from remaining just an idea. | **Planning fatigue.** Building many tracking systems could leave less energy to use any one of them. | **Use one tracker.** Keep your goal amounts in one place for four weeks before adding a new tool. |
| 4 | **Curious comparison.** Looking across new options may reveal ways to make a meaningful plan more affordable. | **Moving finish line.** Finding a more exciting option may repeatedly replace a goal already in progress. | **Define done.** Write what would make one current goal complete before exploring another version. |

### EAFC — The Editor · Flexible + Cautious

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Thoughtful revisions.** Adjusting a plan as facts change may keep a valued experience realistic. | **Constant editing.** Revisiting each detail may make it hard to enjoy a choice once it is made. | **Close the decision.** After choosing a suitable option, set a date to review it instead of reopening it daily. |
| 2 | **Facts and feelings.** You may compare costs while keeping sight of what an experience means to you. | **Shifting priorities.** Many reasonable adjustments can blur which goal matters most right now. | **Keep a top two.** Write two current priorities and check new purchases against them this month. |
| 3 | **Responsive budgeting.** A flexible spending limit can adapt when work hours or social plans change. | **Savings getting squeezed.** Small changes for each new plan may gradually reduce money reserved for surprises. | **Protect a minimum.** Choose an emergency-savings amount you will leave untouched while revising other categories. |
| 4 | **Careful choices.** Checking key facts may help you avoid an activity whose ongoing costs feel uncomfortable. | **Taking too long.** Caution and flexibility together may postpone choosing between two workable options. | **Use three criteria.** Compare price, timing, and meaning for one decision, then choose the better fit. |

### EAFO — The Experimenter · Flexible + Exploratory

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Curious testing.** Small experiments may reveal which spending routines actually fit your life. | **Costs that stick around.** A financial choice can keep costing money after the initial experiment feels finished. | **Test without signing.** Try a free budgeting method before opening or paying for a new tool. |
| 2 | **Fast learning.** Comparing outcomes can help you adjust a plan when an experience costs more than expected. | **Too many trials.** Testing several services together may make recurring charges difficult to track. | **Track the trials.** List every trial's end date and price before starting another one. |
| 3 | **Open-minded research.** New possibilities may prompt useful questions about price, access, and fit. | **New feels better.** A new option may seem more valuable simply because it feels different. | **Compare the familiar.** Put a new offer beside your current one and note what actually changes. |
| 4 | **Adaptive enjoyment.** You can reshape an experience to match changing time or money limits. | **Loose safety net.** Frequent adjustments may leave no consistent amount set aside for surprises. | **Keep one constant.** Hold a small savings contribution steady while experimenting with flexible spending. |

## Responsive Pioneers — Experience-focused + Intuitive

### EIPC — The Grounded Dreamer · Planned + Cautious

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Meaningful goals.** A personal reason for saving may make a future trip or project easier to plan. | **Hopeful estimates.** A plan built around the best-case cost may leave little room for surprises. | **Add the extras.** Include transport, food, and one unexpected cost in your next experience estimate. |
| 2 | **Careful imagination.** You may envision an experience while keeping your essential bills in view. | **Unappealing details.** Fees or deadlines may be easy to postpone when the goal itself feels exciting. | **Read the details.** Check refund rules and due dates before paying for an event or trip. |
| 3 | **Planning around what matters.** Choosing a few important experiences can help you say no to less meaningful spending. | **Narrow focus.** Protecting a dream may crowd out a separate cushion for ordinary emergencies. | **Split the savings.** Give your experience goal and emergency savings separate small amounts. |
| 4 | **Gentle commitment.** A steady plan may let you pursue something enjoyable without rushing into it. | **Easy choice first.** A familiar payment choice may feel right without a quick cost comparison. | **Check two prices.** Compare the full cost of paying now versus paying over time before choosing. |

### EIPO — The Trailblazer · Planned + Exploratory

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Vision with momentum.** An exciting goal may help you turn a future experience into clear steps. | **Enthusiasm as evidence.** Feeling energized by an idea may make its uncertain costs easier to overlook. | **List the unknowns.** Before committing, write three costs or conditions you still need to check. |
| 2 | **Bold planning.** A timeline can help you explore unfamiliar possibilities without losing your next action. | **Fast commitment.** Choosing a new direction quickly may leave little time to compare alternatives. | **Sleep on it.** Wait one day before paying for a nonessential purchase above your chosen limit. |
| 3 | **Open horizons.** You may notice experiences and opportunities outside your usual routines. | **Goal replacement.** A newer idea may displace a plan that still matters to you. | **Revisit the why.** Compare a new opportunity with the goal you already chose before switching. |
| 4 | **Personal conviction.** A strong sense of purpose may help you keep working toward a valued goal. | **No backup plan.** An ambitious timeline may rely on every paycheck arriving as expected. | **Make a fallback.** Write a lower-cost or later-date version of your next big plan. |

### EIFC — The Navigator · Flexible + Cautious

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **In-the-moment awareness.** You may notice when a plan stops feeling comfortable and adjust before committing. | **Putting off a routine.** Keeping options open may leave bills and savings without a reliable routine. | **Choose one anchor.** Set one weekly time to check balances and upcoming bills. |
| 2 | **Practical responsiveness.** Changing course can help you keep meaningful experiences within current limits. | **Comfortable default.** The easiest payment or service may cost more than a nearby alternative. | **Compare one option.** Check a current subscription against a lower-cost plan with similar features. |
| 3 | **What matters now.** You may recognize which activities genuinely add value to your current life. | **Distant goals.** A future need may feel abstract beside something useful or enjoyable today. | **Start tiny.** Put a small amount from one paycheck toward a future goal you name. |
| 4 | **Gentle risk limits.** A cautious instinct may help you pause when a new offer feels uncertain. | **Hard to explain.** Relying on feel alone may make a hard choice difficult to explain or revisit. | **Write the reason.** Record the two main reasons behind one money choice and check them later. |

### EIFO — The Catalyst · Flexible + Exploratory

| # | Your financial strengths | Your blind spots | Ways to stretch |
|---|---|---|---|
| 1 | **Quick initiative.** You may turn a meaningful idea into action while others are still considering it. | **Costs that add up.** A small payment today may hide several months of charges or fees. | **Count the months.** Multiply a new subscription's monthly price by a year before joining. |
| 2 | **Creative alternatives.** You may find a different way to enjoy an experience when plans change. | **Detail fatigue.** Terms and due dates may feel less compelling than the new possibility itself. | **Use a checklist.** Check price, renewal date, and cancellation rules before accepting an offer. |
| 3 | **Comfort with change.** You can adapt quickly when income, schedules, or priorities shift. | **Uneven consistency.** Changing routines often may make it harder to build an emergency cushion. | **Automate one step.** If it fits your cash flow, schedule a small recurring savings transfer. |
| 4 | **People-centered energy.** Shared experiences may help you identify what you most want money to support. | **Social momentum.** Saying yes with friends may crowd out a goal you chose earlier. | **Set a social limit.** Pick a comfortable amount for outings this month and check it before agreeing. |

## Related lesson links

Eight Ways to Stretch entries include an optional link to a directly relevant, existing Academy lesson. These links use the Academy catalog routes and do not affect recommendations or lesson access.

| Personality | Ways to Stretch label | Related lesson |
|---|---|---|
| SAPO | Test the inputs | The Power of Compound Growth |
| SAFC | Set one marker | Your Money, Your Goals |
| SIPC | Learn one term | Retirement Accounts Explained |
| SIFC | Name the next step | Saving Money, Made Simple |
| EAPC | Pair two goals | Your Money, Your Goals |
| EAPO | Rank three goals | Your Money, Your Goals |
| EIPC | Check two prices | Credit Cards Without the Confusion |
| EIFO | Automate one step | Saving Money, Made Simple |

