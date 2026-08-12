export type LearningObjective = {
  id: string;
  objective: string;
  whyItMatters: string;
  relatedActivity: string;
  expectedOutcome: string;
};

export const learningObjectives: LearningObjective[] = [
  {
    id: "brd",
    objective:
      "Design and demonstrate a Project BRD Creation agent that consolidates multi-session transcripts into a structured BRD.",
    whyItMatters:
      "Requirement workshops leave insight trapped in recordings and notes. Teams need a repeatable path from conversation to governed BRD.",
    relatedActivity: "Day 1 BRD build lab — transcript pack → structured BRD draft",
    expectedOutcome:
      "Learners produce a BRD draft in the agreed template and can explain human review checkpoints.",
  },
  {
    id: "knowledge",
    objective:
      "Configure a Project Knowledge Agent that answers project questions using SharePoint, Teams, meeting notes, and governance documents.",
    whyItMatters:
      "Delivery teams waste hours hunting across tools. A trusted knowledge agent reduces search friction without bypassing permissions.",
    relatedActivity: "Day 1 knowledge agent lab — corpus connect, Q&A, trap questions",
    expectedOutcome:
      "Learners maintain a source checklist and Q&A test log with clear failure modes identified.",
  },
  {
    id: "impact",
    objective:
      "Build a Change Impact Assessment flow across scope, timeline, resources, and budget using existing project context.",
    whyItMatters:
      "Change requests arrive faster than analysis capacity. Leaders need structured impact views grounded in live project information.",
    relatedActivity: "Day 2 impact lab — change request → assessment memo",
    expectedOutcome:
      "Learners deliver an impact assessment that a change board could interrogate.",
  },
  {
    id: "deck",
    objective:
      "Generate executive, steering, or portfolio update decks from reports and trackers—and explore template-referenced recreation.",
    whyItMatters:
      "Executive storytelling consumes scarce leadership time. Agents should draft, not decide—then humans elevate the narrative.",
    relatedActivity: "Day 2 deck lab — trackers + optional template deck → draft pack",
    expectedOutcome:
      "Learners produce a steering-ready draft and note where template style transfer helps or fails.",
  },
  {
    id: "platforms",
    objective:
      "Apply the same use-case patterns in Copilot Studio and Rovo Studio Agents (Jira, Confluence, JSM) where applicable.",
    whyItMatters:
      "Enterprises run mixed Microsoft and Atlassian estates. Capability must transfer across platforms, not lock to a single demo path.",
    relatedActivity: "Paired platform demos and comparative lab checkpoints",
    expectedOutcome:
      "Learners can articulate platform fit, integration points, and sequencing for their estate.",
  },
  {
    id: "adoption",
    objective:
      "Translate hands-on labs into an industry-aware adoption plan with governance and quality controls.",
    whyItMatters:
      "Workshops fail when enthusiasm has no backlog. Sponsors need a 30–60–90 path from lab to workplace use.",
    relatedActivity: "Day 2 industry simulation, coaching clinic, and action planning",
    expectedOutcome:
      "Learners leave with a role-based application plan and business checklist.",
  },
];

export const useCasePriority = {
  foundation: ["Project BRD Creation", "Project Knowledge Agent"],
  advanced: ["Change Impact Assessment", "Executive Deck Generation"],
  note: "Per the client request: the first two use cases are the core foundation; the third and fourth demonstrate more advanced business applications of AI agents.",
};
