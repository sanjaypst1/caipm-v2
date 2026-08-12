export const siteMeta = {
  title: "CAIPM Agent Workshop",
  description:
    "A premium 2-day, case-study-driven CAIPM workshop: build Project BRD, Knowledge, Change Impact, and Executive Deck agents with Copilot Studio and Rovo Studio Agents.",
  tagline: "Hands-on AI agents for real project delivery.",
};

export const navSections = [
  { id: "overview", label: "Overview" },
  { id: "objectives", label: "Objectives" },
  { id: "agenda", label: "Agenda" },
  { id: "engine", label: "Case Engine" },
  { id: "industries", label: "Industries" },
  { id: "activities", label: "Activities" },
  { id: "scoping", label: "Scoping" },
  { id: "value", label: "Value" },
  { id: "deliverables", label: "Deliverables" },
] as const;

export const heroContent = {
  brand: "CAIPM Agent Workshop",
  eyebrow: "Enterprise learning · Consulting-grade enablement",
  headline: "CAIPM Agent Workshop",
  positioning:
    "A two-day, hands-on experience that turns your priority AI use cases—BRD creation, project knowledge, change impact, and executive decks—into practical Copilot Studio and Rovo Studio agent capability.",
  badges: ["2-day workshop", "Case-study-driven", "Industry-adaptable"],
  primaryCta: { label: "Explore Workshop", href: "#overview" },
  secondaryCta: { label: "View 2-Day Agenda", href: "#agenda" },
  tertiaryCta: { label: "See Industry Examples", href: "#industries" },
};

export const overviewContent = {
  eyebrow: "Workshop overview",
  title: "From fragmented project work to trusted AI agent patterns",
  subtitle:
    "Built directly from the business team’s CAIPM training request: demonstrate four priority use cases practically, with Copilot Studio and Rovo Studio Agents (Jira, Confluence, JSM) where applicable.",
  whoFor:
    "Project managers, business analysts, PMO leads, delivery leads, and AI champions who need to design and demonstrate enterprise project agents—not just talk about them.",
  solves:
    "Teams struggle to turn meeting sprawl, scattered knowledge, change pressure, and executive reporting into repeatable AI-assisted workflows with clear human governance.",
  practice: [
    "Capture and consolidate multi-session requirement transcripts into a structured BRD",
    "Stand up a project knowledge agent across SharePoint, Teams, notes, and governance docs",
    "Generate change impact assessments across scope, timeline, resources, and budget",
    "Produce steering and portfolio decks—and explore template-referenced recreation",
  ],
  outcomes: [
    "Working mental models for four production-relevant agent patterns",
    "Artefacts: BRD draft, knowledge test log, impact assessment, deck draft",
    "Quality and governance rubrics for AI-assisted project work",
    "30–60–90 adoption plan tailored to the client’s programme context",
  ],
  whyTwoDays:
    "Day 1 locks the foundation use cases your team called core. Day 2 advances into impact assessment and executive storytelling—with industry simulation, SME coaching, and action planning. One day is enough for demos; two days builds capability.",
};

export const stakeholderValue = [
  {
    role: "Sales team",
    value:
      "A clear, client-ready story: four named use cases, two-day structure, industry packs, and tangible outputs that support scoping and proposal conversations.",
  },
  {
    role: "SMEs",
    value:
      "A structured way to inject real templates, corpora, change examples, and compliance constraints without rebuilding the workshop from scratch.",
  },
  {
    role: "Client sponsor",
    value:
      "Visible enablement tied to delivery pain—faster BRDs, faster answers, sharper impact views, better steering packs—with governance baked in.",
  },
  {
    role: "Learners",
    value:
      "Hands-on labs, peer critique, and artefacts they can take back to a live programme the following week.",
  },
  {
    role: "Facilitators",
    value:
      "A repeatable blueprint: demo → lab → debrief → industry lens → coaching, with timing and fallback paths.",
  },
  {
    role: "Business leaders",
    value:
      "Confidence that AI agent investment maps to PMO and delivery outcomes, not novelty demos.",
  },
];

export const deliverables = [
  {
    title: "2-day workshop design",
    detail: "Full agenda, learning goals, and timing model mapped to the four use cases.",
  },
  {
    title: "Facilitator guide",
    detail: "Opening scripts, lab instructions, debrief prompts, SME cues, and day-close routines.",
  },
  {
    title: "Participant workbook",
    detail: "Step-by-step lab sheets, rubrics, reflection prompts, and checklists.",
  },
  {
    title: "Case study packs",
    detail: "Shared programme narrative plus industry variant cards and sanitised sample data patterns.",
  },
  {
    title: "Group activities & scenarios",
    detail: "Lifecycle mapping, trap-question knowledge tests, impact debates, and Day 2 simulation.",
  },
  {
    title: "Knowledge checks",
    detail: "Scenario quizzes reinforcing quality, governance, and when not to automate.",
  },
  {
    title: "Action planning template",
    detail: "30–60–90 plan and role-based application checklist for sponsors and learners.",
  },
  {
    title: "Optional reinforcement plan",
    detail: "Post-workshop clinics, office hours, and adoption backlog patterns.",
  },
];

export const finalCta = {
  eyebrow: "Next step",
  title: "Ready for scoping",
  subtitle:
    "Confirm audience and industry context, validate SME inputs, and finalise the workshop blueprint for your client.",
  steps: [
    "Confirm audience and industry context",
    "Validate SME inputs and sample artefacts",
    "Finalise workshop blueprint and environment plan",
  ],
  primary: { label: "Start with overview", href: "#overview" },
  secondary: { label: "Open scoping guide", href: "#scoping" },
};
