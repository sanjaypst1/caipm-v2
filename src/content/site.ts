export const siteMeta = {
  title: "CAIPM Training · 2-Day Hands-On Agent Programme",
  description:
    "Two-day CAIPM training covering four business use cases, prompt engineering, and hands-on work with Cursor AI, GitHub, Copilot, Jira, Confluence, Copilot Studio, and Rovo Agents.",
  tagline: "Prompt engineering + practical agent building.",
};

export const navSections = [
  { id: "overview", label: "Overview" },
  { id: "curriculum", label: "Curriculum" },
  { id: "use-cases", label: "Use Cases" },
  { id: "objectives", label: "Objectives" },
  { id: "agenda", label: "2-Day Agenda" },
  { id: "activities", label: "Labs" },
  { id: "outputs", label: "Outputs" },
] as const;

export const heroContent = {
  brand: "CAIPM Training",
  eyebrow: "CAIPM training · Prompt engineering · Hands-on tools",
  headline: "CAIPM Hands-On Agent Programme",
  positioning:
    "A two-day programme that teaches prompt engineering and practical AI building—using Cursor AI, GitHub, Copilot, Jira, and Confluence—to deliver the four business-requested use cases with Copilot Studio and Rovo Studio Agents.",
  badges: [
    "2-day programme",
    "Prompt engineering",
    "Cursor · GitHub · Copilot",
    "Jira · Confluence · Rovo",
  ],
  primaryCta: { label: "Explore programme", href: "#overview" },
  secondaryCta: { label: "View curriculum", href: "#curriculum" },
  tertiaryCta: { label: "View 2-day agenda", href: "#agenda" },
};

export const overviewContent = {
  eyebrow: "Programme overview",
  title: "Learn prompts, tools, and the four CAIPM agent use cases",
  subtitle:
    "Built from the business team request: demonstrate four priority use cases practically. We add the enabling skills first—prompt engineering and the delivery toolchain—so every lab is repeatable.",
  intent:
    "Make the session as hands-on as possible so the team understands how these use cases can be built using Copilot Studio and Rovo Studio Agents (Jira, Confluence, and JSM)—supported by Cursor AI, GitHub, and Copilot.",
  foundationNote:
    "Use cases 1 and 2 are the core foundation. Use cases 3 and 4 demonstrate more advanced business applications of AI agents.",
  daySplit: [
    {
      day: "Day 1",
      title: "Prompts, tools & foundation use cases",
      items: [
        "Prompt engineering foundations",
        "Cursor AI · GitHub · Copilot setup & practice",
        "Project BRD Creation",
        "Project Knowledge Agent (Jira · Confluence · SharePoint)",
      ],
    },
    {
      day: "Day 2",
      title: "Advanced use cases with the same toolchain",
      items: [
        "Prompt patterns for analysis & executive storytelling",
        "Change Impact Assessment",
        "Executive Deck Generation",
        "GitHub artefact packaging & reuse",
      ],
    },
  ],
  platforms: [
    "Prompt engineering",
    "Cursor AI",
    "GitHub",
    "Microsoft Copilot / Copilot Studio",
    "Jira · Confluence · JSM",
    "Rovo Studio Agents",
  ],
};

export const toolsCurriculum = {
  eyebrow: "Course curriculum · Tools & skills",
  title: "What we will learn before and during the use-case labs",
  subtitle:
    "These skills sit logically under the four use cases: strong prompts and a shared toolchain make BRD, knowledge, impact, and deck agents faster to build and easier to reuse.",
  modules: [
    {
      title: "Prompt engineering",
      detail:
        "Learn how to create clear, structured prompts for requirement extraction, knowledge Q&A, impact analysis, and executive narrative—role, context, constraints, format, and evaluation.",
      usedIn: "All four use cases",
    },
    {
      title: "Cursor AI",
      detail:
        "Use Cursor AI to draft prompt libraries, iterate agent instructions, refine BRD templates, and accelerate artefact cleanup during labs.",
      usedIn: "BRD · Impact · Deck labs",
    },
    {
      title: "GitHub",
      detail:
        "Store prompt packs, sample inputs, and lab outputs in GitHub so the team can version, review, and reuse what they build across both days.",
      usedIn: "Artefact packaging · Day 2 close",
    },
    {
      title: "Microsoft Copilot / Copilot Studio",
      detail:
        "Build and demonstrate agents and assisted workflows for BRD creation, knowledge retrieval, impact assessment, and deck generation.",
      usedIn: "Primary build platform",
    },
    {
      title: "Jira · Confluence · JSM",
      detail:
        "Connect project work items, documentation, and service context as knowledge and evidence sources for agents—especially via Rovo Studio Agents.",
      usedIn: "Knowledge · Impact use cases",
    },
    {
      title: "Rovo Studio Agents",
      detail:
        "Demonstrate Atlassian-side agent patterns where applicable, using Jira, Confluence, and JSM project information.",
      usedIn: "Knowledge · advanced applications",
    },
  ],
};

export const programmeOutputs = [
  {
    title: "Prompt pack",
    detail:
      "Reusable prompt patterns for BRD, knowledge Q&A, impact assessment, and executive decks.",
  },
  {
    title: "Structured BRD draft",
    detail:
      "Generated from multi-session requirement-gathering transcripts in a predefined format.",
  },
  {
    title: "Project knowledge agent",
    detail:
      "Agent answering project questions using SharePoint, Teams, notes, governance docs, plus Jira/Confluence where applicable.",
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
  {
    title: "GitHub lab folder",
    detail:
      "Versioned prompts, samples, and outputs ready for team reuse after the programme.",
  },
];

export const finalCta = {
  eyebrow: "Programme ready",
  title: "Prompts. Tools. Four use cases. Two practical days.",
  subtitle:
    "Day 1 builds prompt engineering and toolchain confidence, then delivers BRD and Knowledge Agent labs. Day 2 advances into Change Impact and Executive Decks using the same skills.",
  primary: { label: "Review the agenda", href: "#agenda" },
  secondary: { label: "Review the curriculum", href: "#curriculum" },
};
