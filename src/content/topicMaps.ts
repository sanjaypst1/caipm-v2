export type TopicMapRow = {
  id: string;
  program: "CPM" | "CAIPM";
  topic: string;
  businessScenario: string;
  industryExample: string;
  learnerActivity: string;
  source?: "AIPMM" | "PSPO" | "Both";
};

export const topicMaps: TopicMapRow[] = [
  {
    id: "cpm-vision-value",
    program: "CPM",
    topic: "Product vision & value maximisation",
    businessScenario: "Leaders want features. The market wants outcomes.",
    industryExample: "Retail loyalty: choose the few bets that raise lifetime value.",
    learnerActivity: "Write a vision, define value, cut low-value work.",
    source: "Both",
  },
  {
    id: "cpm-backlog",
    program: "CPM",
    topic: "Backlog management & prioritisation",
    businessScenario: "Too many asks. Not enough capacity.",
    industryExample: "Banking onboarding: order the backlog for earliest value.",
    learnerActivity: "Prioritise with MoSCoW / RICE and defend the Product Goal.",
    source: "Both",
  },
  {
    id: "cpm-ebm",
    program: "CPM",
    topic: "Evidence-Based Management",
    businessScenario: "Opinions dominate the roadmap conversation.",
    industryExample: "Insurance portal: measure Current Value and Time-to-Market.",
    learnerActivity: "Pick leading measures and a learning experiment.",
    source: "PSPO",
  },
  {
    id: "cpm-stakeholders",
    program: "CPM",
    topic: "Stakeholder collaboration",
    businessScenario: "Every function pulls the product in a different direction.",
    industryExample: "Healthcare app: align clinicians, ops, and patients on one goal.",
    learnerActivity: "Map stakeholders and run a value negotiation.",
    source: "Both",
  },
  {
    id: "cpm-gtm",
    program: "CPM",
    topic: "Go-to-market & launch",
    businessScenario: "The product is ready. The organisation is not.",
    industryExample: "Wealth feature launch with advisor enablement.",
    learnerActivity: "Build a launch checklist and adoption metrics.",
    source: "AIPMM",
  },
  {
    id: "cpm-ai-discovery",
    program: "CPM",
    topic: "AI-assisted discovery & validation",
    businessScenario: "Discovery is slow; assumptions stay untested.",
    industryExample: "Public service: use AI to speed insight without losing accountability.",
    learnerActivity: "Design a discovery loop where AI helps—and humans decide.",
    source: "PSPO",
  },
  {
    id: "caipm-usecase",
    program: "CAIPM",
    topic: "AI use-case selection for value",
    businessScenario: "Everyone wants AI. Few can prove the outcome.",
    industryExample: "Healthcare: score triage, admin, and access use cases.",
    learnerActivity: "Prioritise use cases on value, readiness, and risk.",
    source: "Both",
  },
  {
    id: "caipm-empiricism",
    program: "CAIPM",
    topic: "Empirical delivery for AI products",
    businessScenario: "The model looks good in the lab—business impact is unclear.",
    industryExample: "Banking: run short learning loops on decisioning assists.",
    learnerActivity: "Define hypotheses, success signals, and kill criteria.",
    source: "PSPO",
  },
  {
    id: "caipm-data-risk",
    program: "CAIPM",
    topic: "Data readiness, risk & responsible AI",
    businessScenario: "Ambition outruns data quality and governance.",
    industryExample: "Insurance claims: privacy, bias, and auditability checks.",
    learnerActivity: "Build a lightweight risk and responsibility checklist.",
    source: "AIPMM",
  },
  {
    id: "caipm-po-stance",
    program: "CAIPM",
    topic: "Product Owner stance in AI initiatives",
    businessScenario: "Delivery owns the model; nobody owns the product outcome.",
    industryExample: "Retail forecasting: keep value decisions with the product leader.",
    learnerActivity: "Clarify accountabilities across product, data, and delivery.",
    source: "PSPO",
  },
  {
    id: "caipm-value",
    program: "CAIPM",
    topic: "Benefits realisation & MLOps",
    businessScenario: "The pilot worked. Value in production did not follow.",
    industryExample: "Scale demand forecasting with monitoring and ROI tracking.",
    learnerActivity: "Design pilot-to-scale measures and ownership.",
    source: "AIPMM",
  },
];
