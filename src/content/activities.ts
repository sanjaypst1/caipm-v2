export type WorkshopActivity = {
  id: string;
  name: string;
  objective: string;
  format: string;
  duration: string;
  day: 1 | 2;
  instructions: string[];
  debriefQuestions: string[];
  output: string;
};

export const activities: WorkshopActivity[] = [
  {
    id: "brd-lab",
    name: "Project BRD Creation lab",
    objective:
      "Demonstrate capturing multi-session requirement transcripts and generating a structured BRD.",
    format: "Demo + hands-on lab",
    duration: "~2.75 hrs",
    day: 1,
    instructions: [
      "Load requirement-gathering meeting transcripts from multiple sessions.",
      "Consolidate and analyse the discussions to identify and finalise requirements.",
      "Generate a structured BRD in the predefined format.",
      "Review the draft for completeness against the source sessions.",
    ],
    debriefQuestions: [
      "Were requirements consistently captured across sessions?",
      "Does the BRD follow the predefined format?",
    ],
    output: "Structured BRD draft",
  },
  {
    id: "knowledge-lab",
    name: "Project Knowledge Agent lab",
    objective:
      "Demonstrate an agent that answers project questions from SharePoint, Teams, meeting notes, and governance/project documents.",
    format: "Demo + hands-on lab",
    duration: "~3 hrs",
    day: 1,
    instructions: [
      "Connect project knowledge sources (SharePoint, Teams, meeting notes, governance/project documents).",
      "Where using Rovo, include relevant Jira, Confluence, and JSM project context.",
      "Ask project-specific questions and validate answers against source information.",
      "Demonstrate reduced need for manual multi-source search.",
    ],
    debriefQuestions: [
      "Can the agent answer from the available project sources?",
      "Where does it fail when information is missing or conflicting?",
    ],
    output: "Knowledge-agent demo + sample Q&A",
  },
  {
    id: "impact-lab",
    name: "Change Impact Assessment lab",
    objective:
      "Demonstrate impact assessment across scope, timeline, resources, and budget using existing project information.",
    format: "Demo + hands-on lab",
    duration: "~3 hrs",
    day: 2,
    instructions: [
      "Provide a requirement/change request and supporting project documents.",
      "Generate an impact assessment across scope, timeline, resources, and budget.",
      "Confirm the assessment leverages existing project information.",
      "Review gaps or assumptions that need human confirmation.",
    ],
    debriefQuestions: [
      "Are all four impact dimensions covered?",
      "Is the assessment grounded in existing project information?",
    ],
    output: "Change impact assessment",
  },
  {
    id: "deck-lab",
    name: "Executive Deck Generation lab",
    objective:
      "Demonstrate steering/portfolio/project update deck generation, including a template-referenced scenario.",
    format: "Demo + hands-on lab",
    duration: "~2.75 hrs",
    day: 2,
    instructions: [
      "Provide project reports, trackers, and other available project information.",
      "Generate a steering committee, portfolio, or project update deck.",
      "Optionally provide an existing presentation as a reference/template.",
      "Recreate a similar deck using new data and context provided by the user.",
    ],
    debriefQuestions: [
      "Does the deck reflect the available project information?",
      "How well did the template-referenced recreation follow the reference style/structure?",
    ],
    output: "Executive/update deck draft + template-scenario notes",
  },
];
