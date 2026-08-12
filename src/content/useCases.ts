export type UseCase = {
  id: string;
  number: number;
  name: string;
  tier: "Foundation" | "Advanced";
  day: 1 | 2;
  description: string[];
  objective: string;
  platforms: string[];
};

export const useCases: UseCase[] = [
  {
    id: "brd",
    number: 1,
    name: "Project BRD Creation",
    tier: "Foundation",
    day: 1,
    description: [
      "Automatically capture and consolidate requirement-gathering meeting transcripts across multiple sessions.",
      "Analyse the discussions to identify and finalise the requirements.",
      "Generate a structured BRD in a predefined format at the end of the requirement-gathering process.",
    ],
    objective:
      "Demonstrate how multi-session requirement discussions become a structured BRD using Copilot Studio and/or Rovo Studio Agents.",
    platforms: ["Copilot Studio", "Rovo Studio Agents"],
  },
  {
    id: "knowledge",
    number: 2,
    name: "Project Knowledge Agent",
    tier: "Foundation",
    day: 1,
    description: [
      "Create an AI agent that can answer project-specific questions using information available across SharePoint, Teams, meeting notes and governance/project documents.",
      "Demonstrate how project teams can quickly access relevant information without manually searching across multiple sources.",
    ],
    objective:
      "Show practical project Q&A across Microsoft 365 and Atlassian project knowledge sources.",
    platforms: ["Copilot Studio", "Rovo (Jira, Confluence, JSM)"],
  },
  {
    id: "impact",
    number: 3,
    name: "Change Impact Assessment",
    tier: "Advanced",
    day: 2,
    description: [
      "Analyse requirement/change requests and generate an impact assessment across key project dimensions such as scope, timeline, resources and budget.",
      "Leverage existing project information/documents while performing the assessment.",
    ],
    objective:
      "Demonstrate an advanced agent that turns change requests into structured impact assessments.",
    platforms: ["Copilot Studio", "Rovo Studio Agents"],
  },
  {
    id: "deck",
    number: 4,
    name: "Executive Deck Generation",
    tier: "Advanced",
    day: 2,
    description: [
      "Generate steering committee, portfolio or project update decks using project reports, trackers and other available project information.",
      "Explore whether an existing presentation/deck can be provided as a reference/template and the AI agent can create a similar deck using new data and context provided by the user.",
    ],
    objective:
      "Demonstrate executive update generation from project data, including a template-referenced deck scenario.",
    platforms: ["Copilot Studio", "Rovo Studio Agents"],
  },
];

export const useCasePriority = {
  foundation: ["Project BRD Creation", "Project Knowledge Agent"],
  advanced: ["Change Impact Assessment", "Executive Deck Generation"],
  note: "The first two use cases are the core foundation; the third and fourth demonstrate more advanced business applications of AI agents.",
};
