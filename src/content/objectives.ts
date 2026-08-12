export type LearningObjective = {
  id: string;
  objective: string;
  sourceUseCase: string;
  practice: string;
  expectedOutcome: string;
};

export const learningObjectives: LearningObjective[] = [
  {
    id: "brd",
    objective:
      "Practically demonstrate Project BRD Creation from multi-session requirement-gathering transcripts.",
    sourceUseCase: "Use Case 1 — Project BRD Creation",
    practice:
      "Capture/consolidate transcripts, analyse discussions, and generate a structured BRD in a predefined format.",
    expectedOutcome:
      "A structured BRD draft produced with Copilot Studio and/or Rovo Studio Agents.",
  },
  {
    id: "knowledge",
    objective:
      "Practically demonstrate a Project Knowledge Agent across SharePoint, Teams, meeting notes, and governance/project documents.",
    sourceUseCase: "Use Case 2 — Project Knowledge Agent",
    practice:
      "Build and test an agent that answers project-specific questions without manual multi-source search.",
    expectedOutcome:
      "A working knowledge-agent demonstration with sample project Q&A.",
  },
  {
    id: "impact",
    objective:
      "Practically demonstrate Change Impact Assessment across scope, timeline, resources, and budget.",
    sourceUseCase: "Use Case 3 — Change Impact Assessment",
    practice:
      "Analyse a change/requirement request using existing project information and generate an impact assessment.",
    expectedOutcome:
      "An impact assessment covering the four requested project dimensions.",
  },
  {
    id: "deck",
    objective:
      "Practically demonstrate Executive Deck Generation from project reports and trackers, including a template-referenced scenario.",
    sourceUseCase: "Use Case 4 — Executive Deck Generation",
    practice:
      "Generate a steering/portfolio/project update deck and explore recreating a similar deck from a reference template with new data.",
    expectedOutcome:
      "An executive update deck draft and notes from the template-referenced scenario.",
  },
];
