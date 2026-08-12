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
    theme: "Foundation — BRD Creation & Project Knowledge Agent",
    focus:
      "Core foundation use cases requested by the business team: Project BRD Creation and Project Knowledge Agent.",
    learningGoals: [
      "Demonstrate multi-session transcript capture into a structured BRD",
      "Demonstrate a project knowledge agent across SharePoint, Teams, notes, and governance documents",
      "Practise builds in Copilot Studio and Rovo Studio Agents where applicable",
    ],
    sessions: [
      {
        time: "09:00–09:45",
        title: "Programme open & use-case framing",
        purpose:
          "Align on the four requested CAIPM use cases, platform options, and the Day 1 foundation focus.",
        activity:
          "Facilitator walkthrough of the business request, success criteria, and lab setup for Copilot Studio / Rovo.",
        output: "Shared understanding of Day 1 foundation goals.",
        facilitatorNote:
          "Keep framing short. Emphasise hands-on demonstration over theory.",
      },
      {
        time: "09:45–12:30",
        title: "Lab — Project BRD Creation",
        purpose:
          "Capture and consolidate requirement-gathering transcripts, finalise requirements, and generate a structured BRD.",
        activity:
          "Live demonstration + hands-on build using multi-session transcripts and a predefined BRD format.",
        output: "Structured BRD draft.",
        facilitatorNote:
          "Cover all three requested steps: capture/consolidate, analyse/finalise, generate BRD.",
      },
      {
        time: "13:15–16:15",
        title: "Lab — Project Knowledge Agent",
        purpose:
          "Create an agent that answers project-specific questions from SharePoint, Teams, meeting notes, and governance/project documents.",
        activity:
          "Live demonstration + hands-on configuration and Q&A testing across project sources (including Jira/Confluence/JSM via Rovo where applicable).",
        output: "Working knowledge-agent demo and sample Q&A set.",
        facilitatorNote:
          "Show how teams avoid manual multi-source search. Keep answers grounded in available project information.",
      },
      {
        time: "16:15–17:00",
        title: "Day 1 recap & Day 2 preview",
        purpose:
          "Confirm foundation outputs and preview advanced applications: Change Impact Assessment and Executive Deck Generation.",
        activity: "Group recap of what was built and remaining questions.",
        output: "Day 1 artefact checklist.",
        facilitatorNote:
          "Confirm environment readiness for Day 2 advanced labs.",
      },
    ],
  },
  {
    day: 2,
    theme: "Advanced — Change Impact Assessment & Executive Deck Generation",
    focus:
      "Advanced business applications requested by the business team: Change Impact Assessment and Executive Deck Generation.",
    learningGoals: [
      "Demonstrate change impact assessment across scope, timeline, resources, and budget",
      "Demonstrate executive/steering/portfolio deck generation from project reports and trackers",
      "Explore the template-referenced deck scenario",
    ],
    sessions: [
      {
        time: "09:00–09:30",
        title: "Day 2 open",
        purpose:
          "Reconnect to Day 1 foundation agents and shift into advanced applications.",
        activity: "Brief recap and advanced-lab briefing.",
        output: "Day 2 focus confirmed.",
        facilitatorNote:
          "Reuse Day 1 project context where possible so advanced labs feel continuous.",
      },
      {
        time: "09:30–12:30",
        title: "Lab — Change Impact Assessment",
        purpose:
          "Analyse requirement/change requests and generate impact across scope, timeline, resources, and budget using existing project information.",
        activity:
          "Live demonstration + hands-on build of an impact-assessment flow grounded in project documents.",
        output: "Change impact assessment.",
        facilitatorNote:
          "Ensure all four dimensions from the request are explicitly covered.",
      },
      {
        time: "13:15–16:00",
        title: "Lab — Executive Deck Generation",
        purpose:
          "Generate steering committee, portfolio, or project update decks from reports, trackers, and project information; explore template-referenced recreation.",
        activity:
          "Live demonstration + hands-on deck generation, then optional reference-template scenario with new data/context.",
        output: "Executive/update deck draft + template-scenario notes.",
        facilitatorNote:
          "Treat the reference/template scenario as an explicit stretch path from the business request.",
      },
      {
        time: "16:00–17:00",
        title: "Programme close & practical takeaways",
        purpose:
          "Consolidate the four demonstrated use cases and confirm practical understanding of how they can be built.",
        activity:
          "Walkthrough of artefacts produced across both days and remaining build questions.",
        output: "Completed four-use-case artefact set.",
        facilitatorNote:
          "Close against the original request: hands-on practical understanding using Copilot Studio and Rovo Studio Agents.",
      },
    ],
  },
];
