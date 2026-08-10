export type IndustryId =
  | "insurance"
  | "healthcare"
  | "banking"
  | "financial-services"
  | "retail"
  | "public-sector";

export type IndustryProfile = {
  id: IndustryId;
  name: string;
  shortLabel: string;
  learnerChallenge: string;
  businessContext: string;
  sampleCaseIdea: string;
  expertInputNeeded: string[];
  cpmAngle: string;
  caipmAngle: string;
};

export const industries: IndustryProfile[] = [
  {
    id: "insurance",
    name: "Insurance",
    shortLabel: "Insurance",
    learnerChallenge: "Innovate without weakening risk or trust.",
    businessContext: "Digital products and AI claims tools meet heavy controls.",
    sampleCaseIdea:
      "Launch a digital mid-market policy offer while piloting AI claims triage.",
    expertInputNeeded: [
      "Approval gates",
      "Claims data realities",
      "Conduct-risk hotspots",
    ],
    cpmAngle: "Personas, roadmap trade-offs, broker vs direct channels.",
    caipmAngle: "Data readiness, fairness, and monitoring after major events.",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    shortLabel: "Healthcare",
    learnerChallenge: "Ship useful tools under safety and privacy constraints.",
    businessContext: "Care pathways and AI support must stay clinically safe.",
    sampleCaseIdea:
      "Improve scheduling products while starting an AI no-show prediction pilot.",
    expertInputNeeded: [
      "Clinical stakeholders",
      "Privacy boundaries",
      "Safe pilot criteria",
    ],
    cpmAngle: "Jobs-to-be-done for clinicians and patients; adoption metrics.",
    caipmAngle: "Human-in-the-loop, explainability, responsible rollout.",
  },
  {
    id: "banking",
    name: "Banking",
    shortLabel: "Banking",
    learnerChallenge: "Move fast inside risk, change, and legacy systems.",
    businessContext: "Customer experience competes with credit and fraud control.",
    sampleCaseIdea:
      "Refresh lending propositions and govern an AI credit-assist change.",
    expertInputNeeded: [
      "Model-risk path",
      "Product vs change ownership",
      "Regulatory timing",
    ],
    cpmAngle: "Segmentation, packaging, multi-channel launch readiness.",
    caipmAngle: "Validation, fairness monitoring, and clear success criteria.",
  },
  {
    id: "financial-services",
    name: "Financial Services",
    shortLabel: "FS",
    learnerChallenge: "Connect product strategy to platform delivery.",
    businessContext: "Advice, payments, and platforms need coherent value stories.",
    sampleCaseIdea:
      "Shape a wealth product vision and prioritise AI document intelligence.",
    expertInputNeeded: [
      "Suitability rules",
      "Advisor friction points",
      "Executive metrics",
    ],
    cpmAngle: "Portfolio choices, value proposition, health metrics.",
    caipmAngle: "Use-case prioritisation, data governance, benefits tracking.",
  },
  {
    id: "retail",
    name: "Retail",
    shortLabel: "Retail",
    learnerChallenge: "Speed up omnichannel value without breaking operations.",
    businessContext: "Loyalty, fulfilment, and personalisation face seasonal pressure.",
    sampleCaseIdea:
      "Relaunch loyalty while running AI demand forecasting for key categories.",
    expertInputNeeded: [
      "Merchandising rhythms",
      "Peak constraints",
      "Channel conflicts",
    ],
    cpmAngle: "Competitive focus, roadmap, launch and adoption playbooks.",
    caipmAngle: "Data quality, vendor choices, and scale plans.",
  },
  {
    id: "public-sector",
    name: "Public Sector",
    shortLabel: "Public",
    learnerChallenge: "Deliver outcomes with transparency and equity.",
    businessContext: "Citizen services and AI case handling must stay accountable.",
    sampleCaseIdea:
      "Design a citizen-service roadmap and govern AI case-triage with appeal paths.",
    expertInputNeeded: [
      "Assurance checkpoints",
      "Equity requirements",
      "Reporting expectations",
    ],
    cpmAngle: "Outcome vision, stakeholder negotiation, service requirements.",
    caipmAngle: "Ethics, governance, monitoring, and knowledge transfer.",
  },
];

export const caseStudyApproach = {
  title: "Learn through cases, not theory alone",
  subtitle: "One concept. Many industry worlds. Clear decisions.",
  principle:
    "We teach the idea once—then practise it under sector-specific pressure.",
  methodSteps: [
    {
      title: "Anchor",
      text: "Get the concept and decision criteria in plain language.",
    },
    {
      title: "Enter the case",
      text: "Receive the industry brief, constraints, and stakeholders.",
    },
    {
      title: "Decide",
      text: "Produce an artefact and defend the trade-offs.",
    },
    {
      title: "Transfer",
      text: "Extract what travels across industries—and what does not.",
    },
  ],
};

export type TopicDemo = {
  topic: string;
  program: "CPM" | "CAIPM";
  variants: {
    industry: string;
    scenario: string;
    learnerTask: string;
  }[];
};

export const topicDemos: TopicDemo[] = [
  {
    topic: "Value & investment choice",
    program: "CPM",
    variants: [
      {
        industry: "Insurance",
        scenario: "Fund a new digital offer vs improve renewals.",
        learnerTask: "Recommend a staged investment with kill criteria.",
      },
      {
        industry: "Healthcare",
        scenario: "Patient app features vs clinician workflow tools.",
        learnerTask: "Compare value hypotheses and adoption risk.",
      },
      {
        industry: "Banking",
        scenario: "Lending UX vs a new acquisition play.",
        learnerTask: "Present a clear options narrative to leadership.",
      },
      {
        industry: "Retail",
        scenario: "Loyalty relaunch vs marketplace expansion.",
        learnerTask: "Sequence the bets and define evidence of progress.",
      },
    ],
  },
  {
    topic: "AI use-case prioritisation",
    program: "CAIPM",
    variants: [
      {
        industry: "Insurance",
        scenario: "Claims triage vs fraud vs service chatbot.",
        learnerTask: "Score value, data readiness, and risk.",
      },
      {
        industry: "Healthcare",
        scenario: "No-show prediction vs documentation assist.",
        learnerTask: "Propose a responsible pilot with human oversight.",
      },
      {
        industry: "Banking",
        scenario: "Credit assist vs AML alert reduction.",
        learnerTask: "Set success criteria and governance checkpoints.",
      },
      {
        industry: "Retail",
        scenario: "Forecasting vs personalisation vs returns prediction.",
        learnerTask: "Build a short AI roadmap with dependencies.",
      },
    ],
  },
];
