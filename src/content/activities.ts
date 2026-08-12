export type WorkshopActivity = {
  id: string;
  name: string;
  objective: string;
  format: string;
  duration: string;
  instructions: string[];
  debriefQuestions: string[];
  output: string;
};

export const activities: WorkshopActivity[] = [
  {
    id: "lifecycle-map",
    name: "Project lifecycle agent mapping",
    objective:
      "Locate where BRD, knowledge, change, and deck agents create leverage in the delivery lifecycle.",
    format: "Paired mapping · plenary share",
    duration: "45 min",
    instructions: [
      "Sketch your current project lifecycle stages.",
      "Place each of the four use cases on the map.",
      "Mark friction points AI could reduce—and points that must stay human.",
    ],
    debriefQuestions: [
      "Where is the cost of delay highest today?",
      "Which placement would your sponsor challenge?",
    ],
    output: "Annotated lifecycle map",
  },
  {
    id: "brd-lab",
    name: "Transcript-to-BRD build lab",
    objective:
      "Practically demonstrate Project BRD Creation from multi-session transcripts.",
    format: "Demo + paired lab",
    duration: "105 min",
    instructions: [
      "Ingest the multi-session transcript pack.",
      "Extract and reconcile requirements across sessions.",
      "Generate a structured BRD in the predefined template.",
      "Peer-review against completeness and invented-scope checks.",
    ],
    debriefQuestions: [
      "What did the agent miss between sessions?",
      "Would you sign this BRD tomorrow morning?",
    ],
    output: "BRD draft v1",
  },
  {
    id: "knowledge-lab",
    name: "Project knowledge agent lab",
    objective:
      "Show how teams access project answers without manual multi-source search.",
    format: "Demo + lab + trap-question challenge",
    duration: "90 min",
    instructions: [
      "Connect SharePoint / Teams / notes / governance sources (and Confluence / Jira where using Rovo).",
      "Run a standard Q&A set.",
      "Attack the agent with trap questions and stale-doc scenarios.",
      "Log answers, sources, and failures.",
    ],
    debriefQuestions: [
      "When should the agent refuse?",
      "Which source conflicts did you uncover?",
    ],
    output: "Q&A test log + source checklist",
  },
  {
    id: "impact-lab",
    name: "Change impact assessment lab",
    objective:
      "Generate impact across scope, timeline, resources, and budget from project context.",
    format: "Demo + paired lab",
    duration: "100 min",
    instructions: [
      "Load the change request and relevant project documents.",
      "Produce an impact assessment across the four dimensions.",
      "Call out assumptions and evidence gaps explicitly.",
    ],
    debriefQuestions: [
      "What would CAB ask next?",
      "Which dimension is least evidenced?",
    ],
    output: "Impact assessment memo",
  },
  {
    id: "deck-lab",
    name: "Executive deck generation lab",
    objective:
      "Draft steering or portfolio updates from reports/trackers; explore template-referenced recreation.",
    format: "Demo + lab",
    duration: "105 min",
    instructions: [
      "Assemble inputs from project reports and trackers.",
      "Generate an executive update deck.",
      "Optionally provide a reference deck and recreate structure/style with new data.",
      "Critique narrative fitness for steering.",
    ],
    debriefQuestions: [
      "What must a human rewrite before this reaches the board?",
      "Where did template transfer help vs. distort?",
    ],
    output: "Deck draft + template notes",
  },
  {
    id: "simulation",
    name: "Industry end-to-end simulation",
    objective:
      "Apply all four patterns in an industry-contextual team scenario.",
    format: "Team simulation · gallery walk",
    duration: "90 min",
    instructions: [
      "Receive an industry scenario card.",
      "Run a compressed path: knowledge check → change impact → executive brief.",
      "Present to a simulated steering panel (facilitator + SME).",
    ],
    debriefQuestions: [
      "What broke first under time pressure?",
      "Which artefact would you trust in production today?",
    ],
    output: "Team presentation pack",
  },
];
