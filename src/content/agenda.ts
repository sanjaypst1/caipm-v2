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
    theme: "Foundations — Capture, Structure, and Know",
    focus:
      "Core foundation use cases: Project BRD Creation and Project Knowledge Agent.",
    learningGoals: [
      "Frame AI agents inside the project lifecycle",
      "Build a transcript-to-BRD workflow",
      "Stand up a project knowledge retrieval pattern",
      "Define a quality bar for AI-assisted artefacts",
    ],
    sessions: [
      {
        time: "09:00–09:30",
        title: "Open & context setting",
        purpose: "Align on stakes, success criteria, and tooling landscape.",
        activity: "Facilitator briefing, learner goals, environment check.",
        output: "Personal learning intent cards.",
        facilitatorNote:
          "Name the four use cases early. Confirm Copilot Studio / Rovo access before labs.",
      },
      {
        time: "09:30–10:15",
        title: "AI agents in the project lifecycle",
        purpose: "Map BRD, knowledge, change, and decks to delivery stages.",
        activity: "Guided lifecycle mapping in pairs.",
        output: "Annotated project lifecycle map.",
        facilitatorNote:
          "Keep theory short—use mapping to surface where pain is real for this cohort.",
      },
      {
        time: "10:30–12:15",
        title: "Use Case 1 — Project BRD Creation",
        purpose:
          "Capture multi-session transcripts, finalise requirements, generate a structured BRD.",
        activity: "Live demo + paired build lab in Copilot Studio / Rovo.",
        output: "BRD draft v1 in predefined format.",
        facilitatorNote:
          "Use a multi-meeting transcript pack. Enforce template fidelity over prose length.",
      },
      {
        time: "13:00–14:30",
        title: "Use Case 2 — Project Knowledge Agent",
        purpose:
          "Answer project questions across SharePoint, Teams, notes, and governance docs.",
        activity: "Connect sources, run Q&A, challenge with trap questions.",
        output: "Knowledge agent checklist + Q&A test log.",
        facilitatorNote:
          "Highlight permissions and citation behaviour. Celebrate good ‘I don’t know’ answers.",
      },
      {
        time: "14:45–16:00",
        title: "Industry lens & quality bar",
        purpose: "Adapt foundation agents to sector language and controls.",
        activity: "Group critique of BRD and Q&A outputs using industry cards.",
        output: "Shared quality rubric.",
        facilitatorNote:
          "Invite SME commentary on what would fail in their world.",
      },
      {
        time: "16:00–17:00",
        title: "Reflection, knowledge check & close",
        purpose: "Consolidate Day 1 and preview advanced applications.",
        activity: "Peer debrief, short scenario quiz, overnight brief.",
        output: "Day 1 reflection notes.",
        facilitatorNote:
          "End with artefact inventory so Day 2 starts from evidence, not memory.",
      },
    ],
  },
  {
    day: 2,
    theme: "Advanced Application — Assess Impact and Brief Executives",
    focus:
      "Advanced use cases: Change Impact Assessment and Executive Deck Generation, plus industry simulation.",
    learningGoals: [
      "Produce structured change impact assessments",
      "Generate executive-ready update decks from project data",
      "Explore template-referenced deck recreation",
      "Convert learning into a workplace adoption plan",
    ],
    sessions: [
      {
        time: "09:00–09:20",
        title: "Day 2 open",
        purpose: "Reconnect and surface overnight insights.",
        activity: "Stand-up share of hotspots from Day 1 artefacts.",
        output: "Hotspots list for coaching focus.",
        facilitatorNote: "Cluster themes—data quality, template drift, permissions.",
      },
      {
        time: "09:20–11:00",
        title: "Use Case 3 — Change Impact Assessment",
        purpose:
          "Analyse change requests across scope, timeline, resources, and budget.",
        activity: "Demo + lab using project documents and a change request pack.",
        output: "Impact assessment memo.",
        facilitatorNote:
          "Force explicit assumptions. Ask: would CAB accept this evidence?",
      },
      {
        time: "11:15–13:00",
        title: "Use Case 4 — Executive Deck Generation",
        purpose:
          "Create steering / portfolio / project update decks; explore template-style recreation.",
        activity: "Reports + trackers → deck draft; optional reference deck pass.",
        output: "Executive deck draft + template notes.",
        facilitatorNote:
          "Prioritise narrative clarity and KPI honesty over slide count.",
      },
      {
        time: "13:45–15:15",
        title: "Industry case simulation",
        purpose: "Run an end-to-end mini scenario as a delivery team.",
        activity:
          "Team simulation: knowledge check → change → executive brief.",
        output: "Team presentation pack.",
        facilitatorNote:
          "Assign roles (BA, PM, PMO, sponsor). Time-box like a real steering prep.",
      },
      {
        time: "15:30–16:20",
        title: "Feedback & coaching clinic",
        purpose: "Elevate quality, risk posture, and executive fitness.",
        activity: "Facilitator + SME coaching on team outputs.",
        output: "Annotated feedback notes.",
        facilitatorNote:
          "SME plays ‘hostile-but-fair’ steering member for realism.",
      },
      {
        time: "16:20–17:15",
        title: "Action planning & close",
        purpose: "Convert capability into commitments and client outputs.",
        activity: "30–60–90 planning, gallery walk, closing commitments.",
        output: "Action plan + workshop artefact pack.",
        facilitatorNote:
          "Capture sponsor next steps live. Leave no orphan enthusiasm.",
      },
    ],
  },
];
