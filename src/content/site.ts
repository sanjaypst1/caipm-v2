export const siteMeta = {
  title: "CAIPM Training · 2-Day Hands-On Agent Programme",
  description:
    "Two-day CAIPM training covering Project BRD Creation, Project Knowledge Agent, Change Impact Assessment, and Executive Deck Generation—hands-on with Copilot Studio and Rovo Studio Agents.",
  tagline: "Hands-on CAIPM training with Copilot Studio & Rovo Agents.",
};

export const navSections = [
  { id: "overview", label: "Overview" },
  { id: "use-cases", label: "Use Cases" },
  { id: "objectives", label: "Objectives" },
  { id: "agenda", label: "2-Day Agenda" },
  { id: "activities", label: "Labs" },
  { id: "outputs", label: "Outputs" },
] as const;

export const heroContent = {
  brand: "CAIPM Training",
  eyebrow: "CAIPM training · Practical agent demonstrations",
  headline: "CAIPM Hands-On Agent Programme",
  positioning:
    "A two-day, hands-on CAIPM training built around the four use cases identified by the business team—demonstrated practically with Copilot Studio and Rovo Studio Agents (Jira, Confluence, and JSM).",
  badges: ["2-day programme", "Hands-on labs", "Copilot Studio + Rovo"],
  primaryCta: { label: "Explore programme", href: "#overview" },
  secondaryCta: { label: "View 2-day agenda", href: "#agenda" },
  tertiaryCta: { label: "See use cases", href: "#use-cases" },
};

export const overviewContent = {
  eyebrow: "Programme overview",
  title: "Practical CAIPM training on four priority agent use cases",
  subtitle:
    "The business team requested that these use cases be covered as part of CAIPM training, demonstrated practically—preferably using Copilot Studio and Rovo Studio Agents where applicable.",
  intent:
    "Make the session as hands-on as possible so the team gets a practical understanding of how these use cases can be built using Copilot Studio and Rovo Studio Agents (Jira, Confluence, and JSM).",
  foundationNote:
    "Use cases 1 and 2 are the core foundation. Use cases 3 and 4 demonstrate more advanced business applications of AI agents.",
  daySplit: [
    {
      day: "Day 1",
      title: "Foundation",
      items: ["Project BRD Creation", "Project Knowledge Agent"],
    },
    {
      day: "Day 2",
      title: "Advanced application",
      items: ["Change Impact Assessment", "Executive Deck Generation"],
    },
  ],
  platforms: [
    "Microsoft Copilot Studio",
    "Atlassian Rovo Studio Agents",
    "Jira · Confluence · JSM",
  ],
};

export const programmeOutputs = [
  {
    title: "Structured BRD draft",
    detail:
      "Generated from multi-session requirement-gathering transcripts in a predefined format.",
  },
  {
    title: "Project knowledge agent",
    detail:
      "Agent that answers project questions using SharePoint, Teams, meeting notes, and governance/project documents.",
  },
  {
    title: "Change impact assessment",
    detail:
      "Impact view across scope, timeline, resources, and budget, grounded in existing project information.",
  },
  {
    title: "Executive / steering deck draft",
    detail:
      "Update deck from project reports and trackers, plus optional template-referenced recreation.",
  },
];

export const finalCta = {
  eyebrow: "Programme ready",
  title: "Two days. Four use cases. Hands-on build practice.",
  subtitle:
    "Day 1 establishes the BRD and Knowledge Agent foundation. Day 2 advances into Change Impact Assessment and Executive Deck Generation—using Copilot Studio and Rovo Studio Agents.",
  primary: { label: "Review the agenda", href: "#agenda" },
  secondary: { label: "Review the use cases", href: "#use-cases" },
};
