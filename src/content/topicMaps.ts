export type TopicMapRow = {
  id: string;
  program: "CPM" | "CAIPM";
  topic: string;
  businessScenario: string;
  industryExample: string;
  learnerActivity: string;
  smeInput: string;
};

export const topicMaps: TopicMapRow[] = [
  {
    id: "cpm-1",
    program: "CPM",
    topic: "Market research & opportunity analysis",
    businessScenario:
      "A business unit wants a new digital offer but cannot articulate the customer problem.",
    industryExample:
      "Retail: map TAM/SAM/SOM for a loyalty tier relaunch against competitor programmes.",
    learnerActivity:
      "Build personas, competitive teardown, and opportunity assessment recommendation.",
    smeInput: "Real competitor set, segment definitions, and channel economics.",
  },
  {
    id: "cpm-2",
    program: "CPM",
    topic: "Product requirements & prioritisation",
    businessScenario:
      "Stakeholders demand a long feature list with conflicting urgency.",
    industryExample:
      "Banking: prioritise SME lending onboarding requirements with MoSCoW / RICE under risk constraints.",
    learnerActivity:
      "Draft PRD slice, prioritise backlog, and negotiate scope with a simulated sponsor.",
    smeInput: "Non-functional requirements, compliance must-haves, and dependency list.",
  },
  {
    id: "cpm-3",
    program: "CPM",
    topic: "Roadmapping & release planning",
    businessScenario:
      "Leadership wants everything this quarter; engineering capacity says otherwise.",
    industryExample:
      "Insurance: create a staged roadmap for digital policy bind and broker enablement.",
    learnerActivity:
      "Produce a vision-to-roadmap narrative with milestones and dependency management.",
    smeInput: "Delivery capacity norms and release calendar realities.",
  },
  {
    id: "cpm-4",
    program: "CPM",
    topic: "Go-to-market & launch",
    businessScenario:
      "Product is nearly ready but sales, support, and messaging are misaligned.",
    industryExample:
      "Financial services: design GTM for an advisor-assisted digital wealth feature.",
    learnerActivity:
      "Build positioning, launch checklist, enablement plan, and launch metrics.",
    smeInput: "Channel strategy, sales objections, and brand guidelines.",
  },
  {
    id: "cpm-5",
    program: "CPM",
    topic: "Product performance & leadership",
    businessScenario:
      "A live product is underperforming; politics obscure the diagnosis.",
    industryExample:
      "Public sector: diagnose citizen portal adoption using product health metrics and stakeholder mapping.",
    learnerActivity:
      "Design a KPI dashboard and executive communication pack with decision options.",
    smeInput: "Available analytics, service-level targets, and governance forums.",
  },
  {
    id: "caipm-1",
    program: "CAIPM",
    topic: "AI strategy & use-case discovery",
    businessScenario:
      "Executives want 'AI' but lack a value-backed portfolio.",
    industryExample:
      "Healthcare: identify and score AI opportunities across patient access and clinical admin.",
    learnerActivity:
      "Run use-case discovery, readiness assessment, and transformation roadmap sketch.",
    smeInput: "Strategic objectives, known data assets, and forbidden use cases.",
  },
  {
    id: "caipm-2",
    program: "CAIPM",
    topic: "AI project initiation & business case",
    businessScenario:
      "A promising idea has no charter, sponsor clarity, or success criteria.",
    industryExample:
      "Banking: draft an AI project charter for AML alert reduction with governance structure.",
    learnerActivity:
      "Create charter, stakeholder map, scope boundaries, and ethical initiation checklist.",
    smeInput: "Sponsor expectations, stage-gate process, and risk appetite.",
  },
  {
    id: "caipm-3",
    program: "CAIPM",
    topic: "Data management for AI",
    businessScenario:
      "Model ambition exceeds data quality, privacy, and labelling readiness.",
    industryExample:
      "Insurance: assess claims document data quality, privacy, and labelling strategy.",
    learnerActivity:
      "Produce a data readiness plan covering governance, security, and lifecycle.",
    smeInput: "Data owners, retention rules, and known quality issues.",
  },
  {
    id: "caipm-4",
    program: "CAIPM",
    topic: "Risk, responsible AI & governance",
    businessScenario:
      "A pilot works technically but fails fairness or explainability expectations.",
    industryExample:
      "Public sector: design responsible AI controls for case-triage with appeal paths.",
    learnerActivity:
      "Build risk register, mitigation plan, and lightweight governance framework.",
    smeInput: "Policy constraints, ethics board expectations, and audit evidence needs.",
  },
  {
    id: "caipm-5",
    program: "CAIPM",
    topic: "Deployment, MLOps & value realisation",
    businessScenario:
      "A model is accurate in the lab but fragile in production operations.",
    industryExample:
      "Retail: plan pilot-to-scale for demand forecasting with drift monitoring and ROI tracking.",
    learnerActivity:
      "Design deployment strategy, monitoring KPIs, and benefits realisation plan.",
    smeInput: "Ops ownership model, tooling stack, and benefits baseline.",
  },
];
