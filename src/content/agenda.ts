export type AgendaSession = {
  time: string;
  title: string;
  purpose: string;
  activity: string;
  output: string;
  facilitatorNote: string;
};

export type WorkshopDay = {
  day: 1 | 2;
  theme: string;
  focus: string;
  learningGoals: string[];
  sessions: AgendaSession[];
};

export const workshopDays: WorkshopDay[] = [
  {
    day: 1,
    theme: "Prompts, tools & foundation use cases",
    focus:
      "Learn prompt engineering and the delivery toolchain (Cursor AI, GitHub, Copilot), then build the foundation use cases: Project BRD Creation and Project Knowledge Agent.",
    learningGoals: [
      "Create structured prompts using prompt engineering",
      "Practise with Cursor AI, GitHub, and Copilot",
      "Demonstrate transcript-to-BRD creation",
      "Demonstrate a project knowledge agent across SharePoint/Teams docs and Jira/Confluence where applicable",
    ],
    sessions: [
      {
        time: "09:00–10:15",
        title: "Prompt engineering & toolchain setup",
        purpose:
          "Learn how to create effective prompts and prepare Cursor AI, GitHub, Copilot, Jira, and Confluence for the labs.",
        activity:
          "Guided practice: role/context/format prompts; open Cursor AI; connect GitHub folder; confirm Copilot / Copilot Studio and Jira–Confluence access.",
        output: "Starter prompt pack + lab environment checklist.",
        facilitatorNote:
          "Keep this practical. Every later lab should reuse the same prompt pattern and tools.",
      },
      {
        time: "10:30–12:45",
        title: "Lab — Project BRD Creation",
        purpose:
          "Capture and consolidate requirement-gathering transcripts, finalise requirements, and generate a structured BRD.",
        activity:
          "Build with Copilot Studio / Copilot + Cursor AI prompt iteration; store BRD draft and prompts in GitHub.",
        output: "Structured BRD draft + BRD prompt template.",
        facilitatorNote:
          "Cover capture/consolidate, analyse/finalise, and generate BRD in the predefined format.",
      },
      {
        time: "13:30–16:15",
        title: "Lab — Project Knowledge Agent",
        purpose:
          "Create an agent that answers project questions from SharePoint, Teams, meeting notes, governance docs, and Jira/Confluence/JSM where applicable.",
        activity:
          "Configure knowledge sources in Copilot Studio and/or Rovo; write retrieval prompts; test Q&A against project data.",
        output: "Working knowledge-agent demo + sample Q&A set.",
        facilitatorNote:
          "Show Jira and Confluence as first-class sources via Rovo where available.",
      },
      {
        time: "16:15–17:00",
        title: "Day 1 recap & GitHub packaging",
        purpose:
          "Confirm foundation outputs and package prompts/artefacts for Day 2.",
        activity: "Commit prompt pack and Day 1 outputs to GitHub; preview advanced labs.",
        output: "Day 1 GitHub folder + artefact checklist.",
        facilitatorNote:
          "Reinforce that prompts + versioned artefacts are part of the learning, not extras.",
      },
    ],
  },
  {
    day: 2,
    theme: "Advanced use cases with the same toolchain",
    focus:
      "Apply prompt engineering and the same tools to Change Impact Assessment and Executive Deck Generation.",
    learningGoals: [
      "Apply analysis prompts for change impact across scope, timeline, resources, and budget",
      "Apply storytelling prompts for executive/steering decks",
      "Continue using Cursor AI, GitHub, Copilot, Jira, and Confluence",
      "Explore the template-referenced deck scenario",
    ],
    sessions: [
      {
        time: "09:00–09:30",
        title: "Day 2 open — advanced prompt patterns",
        purpose:
          "Extend Day 1 prompt patterns for analysis and executive storytelling.",
        activity:
          "Quick Cursor AI practice: impact rubric prompts and deck-structure prompts.",
        output: "Advanced prompt patterns ready for labs.",
        facilitatorNote:
          "Reuse Day 1 project context so advanced labs feel continuous.",
      },
      {
        time: "09:30–12:30",
        title: "Lab — Change Impact Assessment",
        purpose:
          "Analyse requirement/change requests and generate impact across scope, timeline, resources, and budget using existing project information.",
        activity:
          "Hands-on build with Copilot Studio / Rovo; pull evidence from project docs, Jira, and Confluence; refine with Cursor AI prompts.",
        output: "Change impact assessment + impact prompt template.",
        facilitatorNote:
          "Ensure all four dimensions from the request are explicitly covered.",
      },
      {
        time: "13:15–16:00",
        title: "Lab — Executive Deck Generation",
        purpose:
          "Generate steering/portfolio/project update decks from reports and trackers; explore template-referenced recreation.",
        activity:
          "Generate deck with Copilot / Copilot Studio; iterate narrative in Cursor AI; optionally recreate from a reference template with new data.",
        output: "Executive/update deck draft + template-scenario notes.",
        facilitatorNote:
          "Treat the reference/template scenario as an explicit stretch path from the business request.",
      },
      {
        time: "16:00–17:00",
        title: "Programme close — GitHub reuse pack",
        purpose:
          "Consolidate the four use cases, prompt pack, and toolchain takeaways.",
        activity:
          "Final GitHub packaging of prompts, samples, and outputs; walkthrough of what the team can reuse.",
        output: "Completed four-use-case artefact set + shared GitHub pack.",
        facilitatorNote:
          "Close against the original request: practical understanding using Copilot Studio and Rovo Studio Agents, now supported by prompt engineering and the toolchain.",
      },
    ],
  },
];
