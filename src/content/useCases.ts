export type CaseEngineStep = {
  id: string;
  label: string;
  detail: string;
};

export type UseCase = {
  id: string;
  number: number;
  name: string;
  tier: "Foundation" | "Advanced";
  scenario: string;
  challenge: string;
  learnerTask: string;
  groupDiscussion: string;
  smeValidation: string;
  practicalOutput: string;
  platforms: string[];
};

export const caseEngineSteps: CaseEngineStep[] = [
  {
    id: "scenario",
    label: "Scenario",
    detail: "A realistic programme narrative with transcripts, docs, trackers, and stakeholder pressure.",
  },
  {
    id: "challenge",
    label: "Challenge",
    detail: "A delivery pain point that cannot be solved by slides alone—only by building and judging agent output.",
  },
  {
    id: "task",
    label: "Learner task",
    detail: "Configure, prompt, and run the agent pattern in Copilot Studio and/or Rovo Studio Agents.",
  },
  {
    id: "discussion",
    label: "Group discussion",
    detail: "Peer critique on accuracy, completeness, governance, and stakeholder fitness.",
  },
  {
    id: "sme",
    label: "SME validation",
    detail: "Domain experts pressure-test templates, language, risk, and ‘would we ship this?’ standards.",
  },
  {
    id: "output",
    label: "Practical output",
    detail: "A reusable artefact: BRD, Q&A log, impact memo, deck draft, or adoption checklist.",
  },
];

export const useCases: UseCase[] = [
  {
    id: "brd",
    number: 1,
    name: "Project BRD Creation",
    tier: "Foundation",
    scenario:
      "A multi-week discovery stream leaves recordings and notes across several requirement-gathering sessions.",
    challenge:
      "Consolidate transcripts, identify and finalise requirements, and generate a structured BRD in a predefined format.",
    learnerTask:
      "Build an agent flow that ingests session transcripts and emits a template-compliant BRD draft.",
    groupDiscussion:
      "What must stay human-owned in requirement finalisation? Where did the agent invent scope?",
    smeValidation:
      "Confirm BRD template sections, acceptance language, and sign-off path.",
    practicalOutput: "Structured BRD draft v1",
    platforms: ["Copilot Studio", "Rovo Studio Agents"],
  },
  {
    id: "knowledge",
    number: 2,
    name: "Project Knowledge Agent",
    tier: "Foundation",
    scenario:
      "A delivery team needs instant answers from SharePoint, Teams, meeting notes, and governance documents.",
    challenge:
      "Stop manual multi-source search while preserving permission boundaries and answer trust.",
    learnerTask:
      "Connect knowledge sources and demonstrate reliable project Q&A with citations or source pointers.",
    groupDiscussion:
      "Which questions should refuse to answer? How do we detect stale governance docs?",
    smeValidation:
      "Approve in-bounds corpora and realistic ‘trap’ questions from live programmes.",
    practicalOutput: "Knowledge checklist + Q&A test log",
    platforms: ["Copilot Studio", "Rovo (Jira, Confluence, JSM)"],
  },
  {
    id: "impact",
    number: 3,
    name: "Change Impact Assessment",
    tier: "Advanced",
    scenario:
      "A late change request lands against an active programme with constrained timeline and budget.",
    challenge:
      "Analyse the request and produce impact across scope, timeline, resources, and budget using existing project information.",
    learnerTask:
      "Generate an impact assessment memo grounded in project documents and trackers.",
    groupDiscussion:
      "Which assumptions are dangerous? What evidence would CAB demand next?",
    smeValidation:
      "Validate impact dimensions and sanitised real change examples.",
    practicalOutput: "Change impact assessment memo",
    platforms: ["Copilot Studio", "Rovo Studio Agents"],
  },
  {
    id: "deck",
    number: 4,
    name: "Executive Deck Generation",
    tier: "Advanced",
    scenario:
      "Leadership needs a steering committee or portfolio update assembled from reports and trackers—fast.",
    challenge:
      "Generate an update deck; optionally recreate style/structure from a reference presentation with new data.",
    learnerTask:
      "Produce a draft deck and document where template-referenced generation helps or breaks.",
    groupDiscussion:
      "What belongs on slide one vs. the appendix? Where must narrative remain human?",
    smeValidation:
      "Define executive narrative standards and KPI honesty rules.",
    practicalOutput: "Steering / portfolio deck draft",
    platforms: ["Copilot Studio", "Rovo Studio Agents"],
  },
];
