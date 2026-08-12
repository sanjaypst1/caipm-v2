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
    id: "prompt-lab",
    name: "Prompt engineering & toolchain lab",
    objective:
      "Learn to create prompts and set up Cursor AI, GitHub, Copilot, Jira, and Confluence for the use-case builds.",
    format: "Guided practice",
    duration: "~75 min",
    day: 1,
    instructions: [
      "Write structured prompts (role, context, constraints, output format).",
      "Create a starter prompt pack in Cursor AI for BRD, knowledge, impact, and decks.",
      "Set up a GitHub folder for prompts, samples, and lab outputs.",
      "Confirm Copilot / Copilot Studio access and Jira–Confluence project context.",
    ],
    debriefQuestions: [
      "Is each prompt specific enough to produce a usable artefact?",
      "Can the team find and reuse the prompt pack in GitHub?",
    ],
    output: "Starter prompt pack + environment checklist",
  },
  {
    id: "brd-lab",
    name: "Project BRD Creation lab",
    objective:
      "Demonstrate capturing multi-session requirement transcripts and generating a structured BRD.",
    format: "Demo + hands-on lab",
    duration: "~2.25 hrs",
    day: 1,
    instructions: [
      "Load requirement-gathering meeting transcripts from multiple sessions.",
      "Use prompt patterns (and Cursor AI) to consolidate and finalise requirements.",
      "Generate a structured BRD in the predefined format with Copilot / Copilot Studio.",
      "Commit the BRD draft and BRD prompt template to GitHub.",
    ],
    debriefQuestions: [
      "Were requirements consistently captured across sessions?",
      "Does the BRD follow the predefined format?",
    ],
    output: "Structured BRD draft + BRD prompt template",
  },
  {
    id: "knowledge-lab",
    name: "Project Knowledge Agent lab",
    objective:
      "Demonstrate an agent that answers project questions from SharePoint, Teams, notes, governance docs, and Jira/Confluence/JSM.",
    format: "Demo + hands-on lab",
    duration: "~2.75 hrs",
    day: 1,
    instructions: [
      "Connect project knowledge sources (SharePoint, Teams, meeting notes, governance/project documents).",
      "Where using Rovo, include relevant Jira, Confluence, and JSM project context.",
      "Write retrieval prompts and validate answers against source information.",
      "Log sample Q&A and save prompts to GitHub.",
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
      "Pull supporting evidence from project docs, Jira, and Confluence where available.",
      "Use analysis prompts to generate impact across scope, timeline, resources, and budget.",
      "Refine with Cursor AI and save the assessment + prompt template to GitHub.",
    ],
    debriefQuestions: [
      "Are all four impact dimensions covered?",
      "Is the assessment grounded in existing project information?",
    ],
    output: "Change impact assessment + impact prompt template",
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
      "Generate a steering committee, portfolio, or project update deck with Copilot / Copilot Studio.",
      "Iterate narrative structure with Cursor AI prompts.",
      "Optionally provide an existing presentation as a reference/template and recreate a similar deck with new data.",
    ],
    debriefQuestions: [
      "Does the deck reflect the available project information?",
      "How well did the template-referenced recreation follow the reference style/structure?",
    ],
    output: "Executive/update deck draft + template-scenario notes",
  },
];
