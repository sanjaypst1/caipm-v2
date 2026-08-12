export type IndustryCase = {
  id: string;
  name: string;
  challenge: string;
  sampleCaseStudy: string;
  activityExample: string;
  smeInput: string;
  learnerOutput: string;
  businessContext: string;
  discussionQuestions: string[];
};

export const industries: IndustryCase[] = [
  {
    id: "insurance",
    name: "Insurance",
    businessContext:
      "Policy admin, claims transformation, and tightly governed operational change.",
    challenge:
      "Requirements scattered across underwriting workshops; knowledge buried in SharePoint SOPs.",
    sampleCaseStudy:
      "Claims Fast-Track programme — BRD from discovery workshops, knowledge agent for claims ops, regulatory wording change impact, cycle-time exec deck.",
    activityExample:
      "Generate a BRD excerpt for FNOL and test the knowledge agent on exception-handling rules.",
    smeInput:
      "Claims process owners, compliance wording, KPI definitions for cycle time.",
    learnerOutput:
      "Claims BRD excerpt + regulatory change impact note.",
    discussionQuestions: [
      "How do we prevent hallucinated policy wording?",
      "Who owns BRD sign-off when AI drafts the structure?",
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    businessContext:
      "EPR and clinical pathway programmes with multi-stakeholder governance.",
    challenge:
      "Clinical safety language and fragmented notes across clinical and IT forums.",
    sampleCaseStudy:
      "Outpatient booking redesign — protocol knowledge agent, clinic-capacity change impact, board update deck.",
    activityExample:
      "Run an impact assessment for adding a triage bot against clinical risk controls.",
    smeInput:
      "Clinical safety, information governance, pathway owners.",
    learnerOutput:
      "Risk-aware impact assessment + board-ready summary slide.",
    discussionQuestions: [
      "What must remain human-reviewed for clinical safety?",
      "Which sources are authoritative vs. conversational?",
    ],
  },
  {
    id: "banking",
    name: "Banking",
    businessContext:
      "Core banking, payments, and onboarding programmes under strict change control.",
    challenge:
      "Auditability of AI-assisted artefacts inside formal change processes.",
    sampleCaseStudy:
      "Onboarding remediation — discovery BRD, policy + Jira knowledge agent, KYC step change impact, portfolio deck.",
    activityExample:
      "Produce an impact assessment with explicit audit-trail fields.",
    smeInput:
      "CAB / change advisory, risk & compliance, PMO standards.",
    learnerOutput:
      "Audit-ready impact memo + steering deck page.",
    discussionQuestions: [
      "How do we evidence AI-assisted BRD decisions for audit?",
      "What change data must never leave approved systems?",
    ],
  },
  {
    id: "financial-services",
    name: "Financial services",
    businessContext:
      "Wealth, asset management, and adjacent FS delivery with client-confidential data.",
    challenge:
      "Permissioned knowledge and advisor productivity without confidentiality breaches.",
    sampleCaseStudy:
      "Advisor portal uplift — product-sheet knowledge agent, AUM programme status deck.",
    activityExample:
      "Demonstrate knowledge Q&A with clear permission boundaries.",
    smeInput:
      "Product desk, information security, PMO.",
    learnerOutput:
      "Permissioned knowledge test log + status deck draft.",
    discussionQuestions: [
      "How do we segregate client vs. product knowledge?",
      "What refusal behaviour is mandatory?",
    ],
  },
  {
    id: "retail",
    name: "Retail",
    businessContext:
      "Omnichannel, supply chain, and store-systems programmes with fast change cycles.",
    challenge:
      "Many store and HQ voices in requirements; peak-season change pressure.",
    sampleCaseStudy:
      "Click-and-collect optimisation — multi-workshop BRD, store SOP knowledge agent, peak change impact, weekly exec update.",
    activityExample:
      "Compress five workshop transcripts into BRD backlog themes.",
    smeInput:
      "Store ops, supply chain, digital product owner.",
    learnerOutput:
      "Themed BRD backlog + peak-change impact brief.",
    discussionQuestions: [
      "How do we keep store reality in the BRD, not only HQ intent?",
      "Which KPIs belong in the weekly exec pack?",
    ],
  },
  {
    id: "public-sector",
    name: "Public sector",
    businessContext:
      "Citizen services and shared platforms with transparency and accessibility obligations.",
    challenge:
      "Policy density, multi-agency stakeholders, and public accountability for artefacts.",
    sampleCaseStudy:
      "Citizen portal programme — policy knowledge agent, legislation-driven change impact, ministerial / steering deck.",
    activityExample:
      "Generate an accessible executive summary from a dense tracker.",
    smeInput:
      "Policy leads, accessibility, programme board secretariat.",
    learnerOutput:
      "Policy-aware impact note + steering pack outline.",
    discussionQuestions: [
      "What transparency obligations apply to AI-generated artefacts?",
      "How do we keep citizen outcomes visible in the deck?",
    ],
  },
];
