export const routePaths = {
  home: "/",
  assessment: "/assessment/1",
  assessmentQuestion: (questionNumber: number) => `/assessment/${questionNumber}`,
  results: "/results",
  recommendations: "/recommendations",
  academy: "/academy",
  firstPaycheck: "/academy/first-paycheck",
  retirementAccounts: "/academy/retirement-accounts",
  compoundGrowth: "/academy/compound-growth",
  reflection: "/academy/first-paycheck/reflection",
  notFound: "*",
} as const;
