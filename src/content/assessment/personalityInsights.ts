import type { PersonalityCode, PersonalityInsight } from "../../domain/assessment/types";
import type { LessonId } from "../academy/lessons";

type InsightSet = {
  readonly strengths: readonly PersonalityInsight[];
  readonly blindSpots: readonly PersonalityInsight[];
  readonly growthSuggestions: readonly (PersonalityInsight & { readonly relatedLessonId?: LessonId })[];
};

export const personalityInsights = {
  SAPC: {
    strengths: [
      {
        label: "Prepared foundations",
        description: "A planned spending limit may help you protect essentials before choosing extras.",
      },
      {
        label: "Steady routines",
        description: "Repeating a simple savings habit can make progress easier to notice over time.",
      },
      {
        label: "Careful comparisons",
        description: "Checking prices and terms may help you spot recurring costs before signing up.",
      },
      {
        label: "Clear priorities",
        description: "Written rules can help you decide which goals deserve your next paycheck dollars.",
      },
    ],
    blindSpots: [
      {
        label: "Waiting for certainty",
        description: "Waiting for every detail could delay a useful decision about an ordinary purchase.",
      },
      {
        label: "Rigid categories",
        description: "A fixed plan may feel frustrating when a bill or schedule changes unexpectedly.",
      },
      {
        label: "Missed enjoyment",
        description: "Protecting savings first could leave little room for experiences you genuinely value.",
      },
      {
        label: "Familiar default",
        description: "A known account or service may stay in place even when its terms no longer fit.",
      },
    ],
    growthSuggestions: [
      {
        label: "Set a deadline",
        description: "Give yourself one week to compare two phone plans, then choose using your top criteria.",
      },
      {
        label: "Add breathing room",
        description: "Reserve a small flexible amount in your monthly plan for surprises or spontaneous fun.",
      },
      {
        label: "Plan an experience",
        description: "Choose one affordable activity and include it in your plan without changing your savings cushion.",
      },
      {
        label: "Review one service",
        description: "Check the fees and features of one current account against one alternative, without pressure to switch.",
      },
    ],
  },
  SAPO: {
    strengths: [
      {
        label: "Researched possibilities",
        description: "Exploring options with a written plan may help you compare opportunity with security.",
      },
      {
        label: "Long-range view",
        description: "Thinking ahead can connect today's spending choices with a future trip or emergency cushion.",
      },
      {
        label: "Measured exploration",
        description: "You may enjoy learning about unfamiliar tools before deciding whether they fit your goals.",
      },
      {
        label: "Structured follow-through",
        description: "Milestones can turn a broad savings idea into steps you can revisit.",
      },
    ],
    blindSpots: [
      {
        label: "Overbuilt plans",
        description: "Researching every possible path could consume more time than a small decision deserves.",
      },
      {
        label: "Hidden preferences",
        description: "A detailed spreadsheet may overlook how strongly you value convenience, time, or enjoyment.",
      },
      {
        label: "Too many options",
        description: "Several promising ideas at once may scatter money across too many priorities.",
      },
      {
        label: "Easy-to-miss assumptions",
        description: "A promising projection can feel certain if its changing inputs are easy to forget.",
      },
    ],
    growthSuggestions: [
      {
        label: "Limit the shortlist",
        description: "Compare only two realistic options for your next purchase and record the deciding factor.",
      },
      {
        label: "Name your values",
        description: "Write three nonprice priorities beside the numbers before choosing a service or subscription.",
      },
      {
        label: "Pick one experiment",
        description: "Try one new tracking method for two weeks while keeping other routines steady.",
      },
      {
        label: "Test the inputs",
        description: "Compare two hypothetical growth scenarios and note which assumptions drive the difference.",
        relatedLessonId: "compound-growth",
      },
    ],
  },
  SAFC: {
    strengths: [
      {
        label: "Updating with new facts",
        description: "New information may prompt you to update a plan before it stops fitting.",
      },
      {
        label: "Protective flexibility",
        description: "You can make room for changing expenses while keeping a savings cushion in view.",
      },
      {
        label: "Practical comparison",
        description: "Reviewing fresh terms can help you adapt when a subscription or phone plan changes.",
      },
      {
        label: "Cautious testing",
        description: "Small changes may feel manageable when you can observe their effect before doing more.",
      },
    ],
    blindSpots: [
      {
        label: "Endless revision",
        description: "Rechecking a workable decision could make it hard to act or notice progress.",
      },
      {
        label: "Downside focus",
        description: "Looking for what could go wrong may crowd out modest, meaningful opportunities.",
      },
      {
        label: "Unclear finish line",
        description: "Flexible goals may be hard to measure when the target keeps moving.",
      },
      {
        label: "Sticking with familiar",
        description: "You may keep a comfortable option without checking whether a simpler one now exists.",
      },
    ],
    growthSuggestions: [
      {
        label: "Choose a review date",
        description: "Set one monthly check-in for your plan instead of revising it after every purchase.",
      },
      {
        label: "Try a small yes",
        description: "Set a comfortable amount for one new activity and review how it felt afterward.",
      },
      {
        label: "Set one marker",
        description: "Choose a specific savings amount and date, then allow the route to change.",
        relatedLessonId: "money-goals",
      },
      {
        label: "Compare a routine",
        description: "Put your current bill-paying method beside one alternative and check effort, cost, and reliability.",
      },
    ],
  },
  SAFO: {
    strengths: [
      {
        label: "Resourceful comparisons",
        description: "You may spot useful differences between offers and adapt when better information appears.",
      },
      {
        label: "Adaptive problem-solving",
        description: "Testing a different spending routine can reveal what fits your actual schedule.",
      },
      {
        label: "Informed curiosity",
        description: "Looking into new financial tools may help you ask better questions before using them.",
      },
      {
        label: "Security with options",
        description: "You can keep a cushion in mind while remaining open to new possibilities.",
      },
    ],
    blindSpots: [
      {
        label: "Chasing tiny gains",
        description: "Repeatedly switching for tiny gains could cost more time or attention than you expect.",
      },
      {
        label: "Too many variables",
        description: "Changing several habits together may hide which one helped or created friction.",
      },
      {
        label: "Too many steps",
        description: "A clever setup may become harder to maintain than a straightforward routine.",
      },
      {
        label: "Hidden terms",
        description: "An attractive offer may carry fees or conditions that blunt its appeal.",
      },
    ],
    growthSuggestions: [
      {
        label: "Define enough",
        description: "Decide the minimum improvement that would justify changing a phone plan or subscription.",
      },
      {
        label: "Change one thing",
        description: "Try one spending check-in routine for two weeks before adjusting anything else.",
      },
      {
        label: "Simplify a system",
        description: "Remove one unused category or reminder from your budget and see what changes.",
      },
      {
        label: "Read three details",
        description: "Before trying a new account, check fees, access rules, and any introductory terms.",
      },
    ],
  },
  SIPC: {
    strengths: [
      {
        label: "Reliable care",
        description: "A familiar bill routine may help you protect money needed for essentials.",
      },
      {
        label: "Patient goals",
        description: "You may find it easier to save when a goal connects to people or values you care about.",
      },
      {
        label: "Thoughtful restraint",
        description: "Pausing before a purchase can leave room for commitments you consider important.",
      },
      {
        label: "Steady follow-through",
        description: "A clear routine may keep small savings contributions connected to a longer goal.",
      },
    ],
    blindSpots: [
      {
        label: "Comfortable rules",
        description: "A rule that once worked may continue even when your income or needs change.",
      },
      {
        label: "Questions left unasked",
        description: "An unfamiliar account may feel too complicated to investigate, even without opening it.",
      },
      {
        label: "Skipped comparison",
        description: "Trusting a known provider may mean missing changes in fees or service quality.",
      },
      {
        label: "Feeling bad about fun",
        description: "Spending on a valued experience may feel uncomfortable even when it fits your plan.",
      },
    ],
    growthSuggestions: [
      {
        label: "Check the fit",
        description: "Compare this month's actual bills with the amounts in your usual plan.",
      },
      {
        label: "Learn one term",
        description: "Look up one unfamiliar retirement account term and write it in plain language.",
        relatedLessonId: "retirement-accounts",
      },
      {
        label: "Compare two choices",
        description: "Check your current phone plan against one other plan using cost and coverage.",
      },
      {
        label: "Make a joy line",
        description: "Set aside a modest amount for an activity you want and use it deliberately.",
      },
    ],
  },
  SIPO: {
    strengths: [
      {
        label: "Purposeful direction",
        description: "A personal goal can give your plan meaning beyond simply tracking numbers.",
      },
      {
        label: "Selective courage",
        description: "You may try a new approach when it supports a security goal you value.",
      },
      {
        label: "Committed planning",
        description: "Naming milestones may help you keep momentum toward a trip or emergency fund.",
      },
      {
        label: "Value-led exploration",
        description: "Your instincts may help you notice opportunities that align with your priorities.",
      },
    ],
    blindSpots: [
      {
        label: "Early attachment",
        description: "A direction that feels right may become hard to question after you commit.",
      },
      {
        label: "Thin evidence",
        description: "A promising story could outweigh fees or limitations you have not checked.",
      },
      {
        label: "Sticking to the plan",
        description: "Sticking with the original timeline may strain your budget when circumstances shift.",
      },
      {
        label: "Costs you might miss",
        description: "A meaningful choice can still compete with bills or savings you care about.",
      },
    ],
    growthSuggestions: [
      {
        label: "Ask for a counterpoint",
        description: "List one reason your preferred option might not fit before you choose it.",
      },
      {
        label: "Check the basics",
        description: "For one new service, compare its cost, access rules, and cancellation process.",
      },
      {
        label: "Build an alternate route",
        description: "Write a lower-cost version of your goal in case your next paycheck changes.",
      },
      {
        label: "Compare the trade-off",
        description: "Put a desired purchase beside one other goal and note what each would delay.",
      },
    ],
  },
  SIFC: {
    strengths: [
      {
        label: "Steady adaptability",
        description: "You may adjust daily spending without losing sight of a basic safety cushion.",
      },
      {
        label: "Personal limits",
        description: "Noticing when a choice feels financially uncomfortable may prompt a helpful pause.",
      },
      {
        label: "Gentle course changes",
        description: "Small adjustments can help your routine survive an uneven work or school schedule.",
      },
      {
        label: "Protective instincts",
        description: "You may notice when a purchase threatens money reserved for essentials.",
      },
    ],
    blindSpots: [
      {
        label: "Loose targets",
        description: "Keeping plans open may leave a savings goal without a clear next step.",
      },
      {
        label: "Familiar fallback",
        description: "A known choice may seem safest even when its terms deserve another look.",
      },
      {
        label: "Delayed decisions",
        description: "Waiting for a comfortable moment may postpone a manageable money task.",
      },
      {
        label: "Unseen growth",
        description: "Focusing on immediate stability may make longer goals feel too distant to consider.",
      },
    ],
    growthSuggestions: [
      {
        label: "Name the next step",
        description: "Choose one small amount to save from your next paycheck.",
        relatedLessonId: "saving-money",
      },
      {
        label: "Review one bill",
        description: "Check whether your current subscription still matches how often you use it.",
      },
      {
        label: "Use ten minutes",
        description: "Pick one money task and spend ten minutes starting it this week.",
      },
      {
        label: "Sketch a future goal",
        description: "Write a rough amount and date for something you may want later.",
      },
    ],
  },
  SIFO: {
    strengths: [
      {
        label: "Curiosity with boundaries",
        description: "You may explore a new option while still wanting a secure base.",
      },
      {
        label: "Responsive learning",
        description: "Trying a small change can show how it fits your real spending patterns.",
      },
      {
        label: "Practical instincts",
        description: "You may spot when a familiar plan no longer matches your circumstances.",
      },
      {
        label: "Balanced curiosity",
        description: "Protecting essentials can give you room to investigate new experiences thoughtfully.",
      },
    ],
    blindSpots: [
      {
        label: "First impression wins",
        description: "A service that feels useful may have costs or restrictions you have not seen.",
      },
      {
        label: "Scattered routines",
        description: "Switching tools often may make it harder to see whether a habit is working.",
      },
      {
        label: "Uneven follow-up",
        description: "A promising idea may lose momentum without a simple next step.",
      },
      {
        label: "Looks familiar, works differently",
        description: "A new financial tool may seem like a familiar one while working differently.",
      },
    ],
    growthSuggestions: [
      {
        label: "Check before joining",
        description: "Read the fees and cancellation terms before starting a free trial.",
      },
      {
        label: "Keep one anchor",
        description: "Use the same weekly balance check while testing a new planning method.",
      },
      {
        label: "Write the follow-up",
        description: "After exploring an option, record one action and a date to revisit it.",
      },
      {
        label: "Compare the rules",
        description: "Put two similar accounts side by side and note one important difference.",
      },
    ],
  },
  EAPC: {
    strengths: [
      {
        label: "Intentional enjoyment",
        description: "Planning for a valued experience can make its cost clearer before you commit.",
      },
      {
        label: "Selective research",
        description: "Comparing options may help you choose experiences that match both price and meaning.",
      },
      {
        label: "Clear trade-offs",
        description: "A spending plan may help you protect your favorite activities without ignoring essentials.",
      },
      {
        label: "Careful selection",
        description: "Checking details may help you avoid paying for experiences that do not really fit.",
      },
    ],
    blindSpots: [
      {
        label: "Seeing what you want",
        description: "Research may support an experience you already want while other costs receive less attention.",
      },
      {
        label: "Overplanned moments",
        description: "A tightly scheduled budget may leave little room for changes that make an outing enjoyable.",
      },
      {
        label: "Delayed pleasure",
        description: "Searching for the perfect deal could keep you from choosing a good enough option.",
      },
      {
        label: "Little room for surprises",
        description: "Funding several planned experiences may leave less room for an unexpected bill.",
      },
    ],
    growthSuggestions: [
      {
        label: "Price the whole plan",
        description: "Include transport, food, and fees when estimating one trip or event.",
      },
      {
        label: "Leave a margin",
        description: "Add a small flexible amount to your next planned outing.",
      },
      {
        label: "Set a choice date",
        description: "Compare two options for one activity, then decide by a date you choose.",
      },
      {
        label: "Pair two goals",
        description: "Put a small savings contribution beside your next experience fund in the same plan.",
        relatedLessonId: "money-goals",
      },
    ],
  },
  EAPO: {
    strengths: [
      {
        label: "Ambitious structure",
        description: "Turning a big idea into milestones may help you see what it would cost.",
      },
      {
        label: "Informed initiative",
        description: "Research can help you pursue new opportunities with a clearer picture of the trade-offs.",
      },
      {
        label: "Goal momentum",
        description: "A visible next step may keep an experience fund from remaining just an idea.",
      },
      {
        label: "Curious comparison",
        description: "Looking across new options may reveal ways to make a meaningful plan more affordable.",
      },
    ],
    blindSpots: [
      {
        label: "Crowded calendar",
        description: "Several appealing goals may compete for the same paycheck dollars.",
      },
      {
        label: "Optimistic timing",
        description: "A detailed plan may assume income or expenses will stay steadier than they do.",
      },
      {
        label: "Planning fatigue",
        description: "Building many tracking systems could leave less energy to use any one of them.",
      },
      {
        label: "Moving finish line",
        description: "Finding a more exciting option may repeatedly replace a goal already in progress.",
      },
    ],
    growthSuggestions: [
      {
        label: "Rank three goals",
        description: "Choose one priority for this month and park the others for later review.",
        relatedLessonId: "money-goals",
      },
      {
        label: "Try a slower version",
        description: "Recalculate one goal with an extra month and a smaller contribution.",
      },
      {
        label: "Use one tracker",
        description: "Keep your goal amounts in one place for four weeks before adding a new tool.",
      },
      {
        label: "Define done",
        description: "Write what would make one current goal complete before exploring another version.",
      },
    ],
  },
  EAFC: {
    strengths: [
      {
        label: "Thoughtful revisions",
        description: "Adjusting a plan as facts change may keep a valued experience realistic.",
      },
      {
        label: "Facts and feelings",
        description: "You may compare costs while keeping sight of what an experience means to you.",
      },
      {
        label: "Responsive budgeting",
        description: "A flexible spending limit can adapt when work hours or social plans change.",
      },
      {
        label: "Careful choices",
        description: "Checking key facts may help you avoid an activity whose ongoing costs feel uncomfortable.",
      },
    ],
    blindSpots: [
      {
        label: "Constant editing",
        description: "Revisiting each detail may make it hard to enjoy a choice once it is made.",
      },
      {
        label: "Shifting priorities",
        description: "Many reasonable adjustments can blur which goal matters most right now.",
      },
      {
        label: "Savings getting squeezed",
        description: "Small changes for each new plan may gradually reduce money reserved for surprises.",
      },
      {
        label: "Taking too long",
        description: "Caution and flexibility together may postpone choosing between two workable options.",
      },
    ],
    growthSuggestions: [
      {
        label: "Close the decision",
        description: "After choosing a suitable option, set a date to review it instead of reopening it daily.",
      },
      {
        label: "Keep a top two",
        description: "Write two current priorities and check new purchases against them this month.",
      },
      {
        label: "Protect a minimum",
        description: "Choose an emergency-savings amount you will leave untouched while revising other categories.",
      },
      {
        label: "Use three criteria",
        description: "Compare price, timing, and meaning for one decision, then choose the better fit.",
      },
    ],
  },
  EAFO: {
    strengths: [
      {
        label: "Curious testing",
        description: "Small experiments may reveal which spending routines actually fit your life.",
      },
      {
        label: "Fast learning",
        description: "Comparing outcomes can help you adjust a plan when an experience costs more than expected.",
      },
      {
        label: "Open-minded research",
        description: "New possibilities may prompt useful questions about price, access, and fit.",
      },
      {
        label: "Adaptive enjoyment",
        description: "You can reshape an experience to match changing time or money limits.",
      },
    ],
    blindSpots: [
      {
        label: "Costs that stick around",
        description: "A financial choice can keep costing money after the initial experiment feels finished.",
      },
      {
        label: "Too many trials",
        description: "Testing several services together may make recurring charges difficult to track.",
      },
      {
        label: "New feels better",
        description: "A new option may seem more valuable simply because it feels different.",
      },
      {
        label: "Loose safety net",
        description: "Frequent adjustments may leave no consistent amount set aside for surprises.",
      },
    ],
    growthSuggestions: [
      {
        label: "Test without signing",
        description: "Try a free budgeting method before opening or paying for a new tool.",
      },
      {
        label: "Track the trials",
        description: "List every trial's end date and price before starting another one.",
      },
      {
        label: "Compare the familiar",
        description: "Put a new offer beside your current one and note what actually changes.",
      },
      {
        label: "Keep one constant",
        description: "Hold a small savings contribution steady while experimenting with flexible spending.",
      },
    ],
  },
  EIPC: {
    strengths: [
      {
        label: "Meaningful goals",
        description: "A personal reason for saving may make a future trip or project easier to plan.",
      },
      {
        label: "Careful imagination",
        description: "You may envision an experience while keeping your essential bills in view.",
      },
      {
        label: "Planning around what matters",
        description: "Choosing a few important experiences can help you say no to less meaningful spending.",
      },
      {
        label: "Gentle commitment",
        description: "A steady plan may let you pursue something enjoyable without rushing into it.",
      },
    ],
    blindSpots: [
      {
        label: "Hopeful estimates",
        description: "A plan built around the best-case cost may leave little room for surprises.",
      },
      {
        label: "Unappealing details",
        description: "Fees or deadlines may be easy to postpone when the goal itself feels exciting.",
      },
      {
        label: "Narrow focus",
        description: "Protecting a dream may crowd out a separate cushion for ordinary emergencies.",
      },
      {
        label: "Easy choice first",
        description: "A familiar payment choice may feel right without a quick cost comparison.",
      },
    ],
    growthSuggestions: [
      {
        label: "Add the extras",
        description: "Include transport, food, and one unexpected cost in your next experience estimate.",
      },
      {
        label: "Read the details",
        description: "Check refund rules and due dates before paying for an event or trip.",
      },
      {
        label: "Split the savings",
        description: "Give your experience goal and emergency savings separate small amounts.",
      },
      {
        label: "Check two prices",
        description: "Compare the full cost of paying now versus paying over time before choosing.",
        relatedLessonId: "credit-cards",
      },
    ],
  },
  EIPO: {
    strengths: [
      {
        label: "Vision with momentum",
        description: "An exciting goal may help you turn a future experience into clear steps.",
      },
      {
        label: "Bold planning",
        description: "A timeline can help you explore unfamiliar possibilities without losing your next action.",
      },
      {
        label: "Open horizons",
        description: "You may notice experiences and opportunities outside your usual routines.",
      },
      {
        label: "Personal conviction",
        description: "A strong sense of purpose may help you keep working toward a valued goal.",
      },
    ],
    blindSpots: [
      {
        label: "Enthusiasm as evidence",
        description: "Feeling energized by an idea may make its uncertain costs easier to overlook.",
      },
      {
        label: "Fast commitment",
        description: "Choosing a new direction quickly may leave little time to compare alternatives.",
      },
      {
        label: "Goal replacement",
        description: "A newer idea may displace a plan that still matters to you.",
      },
      {
        label: "No backup plan",
        description: "An ambitious timeline may rely on every paycheck arriving as expected.",
      },
    ],
    growthSuggestions: [
      {
        label: "List the unknowns",
        description: "Before committing, write three costs or conditions you still need to check.",
      },
      {
        label: "Sleep on it",
        description: "Wait one day before paying for a nonessential purchase above your chosen limit.",
      },
      {
        label: "Revisit the why",
        description: "Compare a new opportunity with the goal you already chose before switching.",
      },
      {
        label: "Make a fallback",
        description: "Write a lower-cost or later-date version of your next big plan.",
      },
    ],
  },
  EIFC: {
    strengths: [
      {
        label: "In-the-moment awareness",
        description: "You may notice when a plan stops feeling comfortable and adjust before committing.",
      },
      {
        label: "Practical responsiveness",
        description: "Changing course can help you keep meaningful experiences within current limits.",
      },
      {
        label: "What matters now",
        description: "You may recognize which activities genuinely add value to your current life.",
      },
      {
        label: "Gentle risk limits",
        description: "A cautious instinct may help you pause when a new offer feels uncertain.",
      },
    ],
    blindSpots: [
      {
        label: "Putting off a routine",
        description: "Keeping options open may leave bills and savings without a reliable routine.",
      },
      {
        label: "Comfortable default",
        description: "The easiest payment or service may cost more than a nearby alternative.",
      },
      {
        label: "Distant goals",
        description: "A future need may feel abstract beside something useful or enjoyable today.",
      },
      {
        label: "Hard to explain",
        description: "Relying on feel alone may make a hard choice difficult to explain or revisit.",
      },
    ],
    growthSuggestions: [
      {
        label: "Choose one anchor",
        description: "Set one weekly time to check balances and upcoming bills.",
      },
      {
        label: "Compare one option",
        description: "Check a current subscription against a lower-cost plan with similar features.",
      },
      {
        label: "Start tiny",
        description: "Put a small amount from one paycheck toward a future goal you name.",
      },
      {
        label: "Write the reason",
        description: "Record the two main reasons behind one money choice and check them later.",
      },
    ],
  },
  EIFO: {
    strengths: [
      {
        label: "Quick initiative",
        description: "You may turn a meaningful idea into action while others are still considering it.",
      },
      {
        label: "Creative alternatives",
        description: "You may find a different way to enjoy an experience when plans change.",
      },
      {
        label: "Comfort with change",
        description: "You can adapt quickly when income, schedules, or priorities shift.",
      },
      {
        label: "People-centered energy",
        description: "Shared experiences may help you identify what you most want money to support.",
      },
    ],
    blindSpots: [
      {
        label: "Costs that add up",
        description: "A small payment today may hide several months of charges or fees.",
      },
      {
        label: "Detail fatigue",
        description: "Terms and due dates may feel less compelling than the new possibility itself.",
      },
      {
        label: "Uneven consistency",
        description: "Changing routines often may make it harder to build an emergency cushion.",
      },
      {
        label: "Social momentum",
        description: "Saying yes with friends may crowd out a goal you chose earlier.",
      },
    ],
    growthSuggestions: [
      {
        label: "Count the months",
        description: "Multiply a new subscription's monthly price by a year before joining.",
      },
      {
        label: "Use a checklist",
        description: "Check price, renewal date, and cancellation rules before accepting an offer.",
      },
      {
        label: "Automate one step",
        description: "If it fits your cash flow, schedule a small recurring savings transfer.",
        relatedLessonId: "saving-money",
      },
      {
        label: "Set a social limit",
        description: "Pick a comfortable amount for outings this month and check it before agreeing.",
      },
    ],
  },
} satisfies Readonly<Record<PersonalityCode, InsightSet>>;

