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
  smeInputNeeded: string[];
  cpmAngle: string;
  caipmAngle: string;
};

export const industries: IndustryProfile[] = [
  {
    id: "insurance",
    name: "Insurance",
    shortLabel: "Insurance",
    learnerChallenge:
      "Balancing product innovation with underwriting discipline, claims experience, and regulatory scrutiny.",
    businessContext:
      "Digital policy journeys, embedded insurance, and AI-assisted claims create pressure to modernise without eroding trust or risk controls.",
    sampleCaseIdea:
      "Launch a mid-market digital SME policy product while piloting an AI claims triage model—learners own both product decisions and AI project governance.",
    smeInputNeeded: [
      "Typical product approval gates",
      "Claims data realities and model risk concerns",
      "Customer complaint / conduct risk hotspots",
    ],
    cpmAngle:
      "Persona work for brokers vs direct customers; roadmap trade-offs between quote UX and underwriting rules; GTM with broker channels.",
    caipmAngle:
      "Data readiness for claims documents; bias and fairness in triage; MLOps for model drift after catastrophe events.",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    shortLabel: "Healthcare",
    learnerChallenge:
      "Delivering usable clinical and patient products under privacy, safety, and multi-stakeholder constraints.",
    businessContext:
      "Providers and payers need digital care pathways and AI decision support without compromising patient safety or compliance.",
    sampleCaseIdea:
      "Prioritise a patient scheduling product roadmap while initiating an AI no-show prediction project with clinical governance oversight.",
    smeInputNeeded: [
      "Clinical stakeholder map",
      "Privacy / consent boundaries",
      "What 'safe enough' means for pilot vs production",
    ],
    cpmAngle:
      "Jobs-to-be-done for clinicians vs patients; requirements that include safety and workflow fit; adoption metrics beyond downloads.",
    caipmAngle:
      "Human-in-the-loop design; explainability for clinical users; responsible AI and deployment pilots.",
  },
  {
    id: "banking",
    name: "Banking",
    shortLabel: "Banking",
    learnerChallenge:
      "Shipping customer value quickly inside heavy change, risk, and legacy technology environments.",
    businessContext:
      "Retail and commercial banks compete on digital experience while managing credit, fraud, and operational risk.",
    sampleCaseIdea:
      "Rebuild a SME lending product proposition and run an AI credit decisioning enhancement as a governed change programme.",
    smeInputNeeded: [
      "Credit / model risk review path",
      "Product ownership vs change ownership",
      "Regulatory change calendar impacts",
    ],
    cpmAngle:
      "Segment SMEs by lending need; pricing and packaging; launch readiness across branches and digital.",
    caipmAngle:
      "AI vs traditional IT project differences; model validation; monitoring for performance and fairness drift.",
  },
  {
    id: "financial-services",
    name: "Financial Services",
    shortLabel: "FS",
    learnerChallenge:
      "Connecting product strategy to platform delivery across wealth, payments, or capital markets contexts.",
    businessContext:
      "Firms need coherent product portfolios and AI efficiency plays without fragmenting customer experience or control frameworks.",
    sampleCaseIdea:
      "Define a wealth advice product vision and prioritise an AI document-intelligence project for advisor productivity.",
    smeInputNeeded: [
      "Advice suitability constraints",
      "Advisor workflow friction points",
      "Success metrics the ExCo already tracks",
    ],
    cpmAngle:
      "Portfolio choices; value proposition for advisors and end clients; metrics dashboards.",
    caipmAngle:
      "Use-case prioritisation; data governance for client documents; benefits realisation tracking.",
  },
  {
    id: "retail",
    name: "Retail",
    shortLabel: "Retail",
    learnerChallenge:
      "Moving fast on omnichannel products while protecting margin, brand, and operational feasibility.",
    businessContext:
      "Retailers chase personalisation, fulfilment excellence, and loyalty—often with fragmented data and seasonal pressure.",
    sampleCaseIdea:
      "Own a loyalty product relaunch and an AI demand-forecasting project for high-velocity categories.",
    smeInputNeeded: [
      "Merchandising decision rhythms",
      "Peak-season constraints",
      "Channel conflict realities",
    ],
    cpmAngle:
      "Competitive analysis; roadmap for loyalty tiers; launch and adoption playbooks.",
    caipmAngle:
      "Data quality across stores and e-comm; vendor selection; operationalisation and scaling.",
  },
  {
    id: "public-sector",
    name: "Public Sector",
    shortLabel: "Public",
    learnerChallenge:
      "Delivering citizen outcomes with transparency, equity, procurement, and multi-agency complexity.",
    businessContext:
      "Agencies modernise services and explore AI for case handling while remaining accountable to policy and public trust.",
    sampleCaseIdea:
      "Design a citizen service product roadmap and govern an AI case-triage initiative with explainability and appeal pathways.",
    smeInputNeeded: [
      "Procurement and assurance checkpoints",
      "Equity and accessibility requirements",
      "What ministers / executives expect in reporting",
    ],
    cpmAngle:
      "Outcome-based product vision; stakeholder negotiation; service design requirements.",
    caipmAngle:
      "Ethical initiation; governance frameworks; monitoring, accountability, and knowledge transfer.",
  },
];

export const caseStudyApproach = {
  title: "Case-Study-Driven Learning Approach",
  subtitle:
    "One topic. Multiple industry worlds. Same rigorous decision craft.",
  principle:
    "We teach the AIPMM concept once, then force transfer through sector-specific constraints, stakeholders, and success measures.",
  methodSteps: [
    {
      title: "Anchor the concept",
      text: "Introduce the CPM or CAIPM framework with crisp definitions and decision criteria.",
    },
    {
      title: "Enter the case world",
      text: "Learners receive an industry brief: market pressure, data, stakeholders, and non-negotiables.",
    },
    {
      title: "Make the call",
      text: "Teams produce artefacts—PRD slices, roadmaps, AI charters, risk registers—and defend trade-offs.",
    },
    {
      title: "Debrief for transfer",
      text: "Facilitator extracts principles that travel across industries and traps that do not.",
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
    topic: "Business case & investment decision",
    program: "CPM",
    variants: [
      {
        industry: "Insurance",
        scenario:
          "Fund a digital SME package product vs improve legacy renewal journeys.",
        learnerTask:
          "Build a business case with ROI logic, risk, and staged investment recommendation.",
      },
      {
        industry: "Healthcare",
        scenario:
          "Invest in patient app features vs clinician workflow tooling.",
        learnerTask:
          "Compare value hypotheses, cost-benefit, and adoption risk for clinical users.",
      },
      {
        industry: "Banking",
        scenario:
          "Prioritise SME lending UX over a new credit-card acquisition play.",
        learnerTask:
          "Present an investment committee narrative with NPV-style reasoning and kill criteria.",
      },
      {
        industry: "Retail",
        scenario:
          "Choose between loyalty relaunch and marketplace expansion.",
        learnerTask:
          "Quantify opportunity (TAM/SAM/SOM style) and recommend a sequenced bet.",
      },
    ],
  },
  {
    topic: "AI use-case prioritisation & readiness",
    program: "CAIPM",
    variants: [
      {
        industry: "Insurance",
        scenario: "Claims triage vs fraud detection vs customer chatbot.",
        learnerTask:
          "Score use cases on value, data readiness, risk, and change complexity.",
      },
      {
        industry: "Healthcare",
        scenario:
          "No-show prediction vs documentation summarisation vs triage assist.",
        learnerTask:
          "Apply responsible AI screens and propose a pilot with human-in-the-loop.",
      },
      {
        industry: "Banking",
        scenario:
          "Credit decisioning assist vs AML alert reduction vs service deflection.",
        learnerTask:
          "Define success criteria, governance, and model risk checkpoints.",
      },
      {
        industry: "Retail",
        scenario:
          "Demand forecasting vs personalisation vs returns prediction.",
        learnerTask:
          "Build an AI roadmap with dependency on data platforms and vendors.",
      },
    ],
  },
];
