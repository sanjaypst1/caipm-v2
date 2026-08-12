import type { CourseContent } from "./types";

export const caipmCourse: CourseContent = {
  id: "CAIPM",
  code: "CAIPM",
  name: "Certified AI Project Manager",
  shortName: "CAIPM",
  tagline: "Hands-on AI agents for project delivery.",
  sourceDoc: "CAIPM.docx",
  hero: {
    eyebrow: "CAIPM · 2-day hands-on agent programme",
    headline: "CAIPM Hands-On Agent Programme",
    positioning:
      "A two-day programme that teaches prompt engineering and practical AI building—using Cursor AI, GitHub, Copilot, Jira, and Confluence—to deliver the four business-requested use cases with Copilot Studio and Rovo Studio Agents.",
    badges: [
      "2-day programme",
      "Prompt engineering",
      "Cursor · GitHub · Copilot",
      "Jira · Confluence · Rovo",
    ],
  },
  overview: {
    eyebrow: "CAIPM overview",
    title: "Learn prompts, tools, and four CAIPM agent use cases",
    subtitle:
      "Built from the business team request: demonstrate four priority use cases practically. Enabling skills—prompt engineering and the delivery toolchain—come first so every lab is repeatable.",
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
  },
  curriculum: {
    eyebrow: "CAIPM curriculum · Tools & skills",
    title: "What we will learn before and during the use-case labs",
    subtitle:
      "These skills sit under the four use cases: strong prompts and a shared toolchain make BRD, knowledge, impact, and deck agents faster to build and reuse.",
    modules: [
      {
        title: "Prompt engineering",
        detail:
          "Create clear, structured prompts for requirement extraction, knowledge Q&A, impact analysis, and executive narrative.",
        usedIn: "All four use cases",
      },
      {
        title: "Cursor AI",
        detail:
          "Draft prompt libraries, iterate agent instructions, refine BRD templates, and accelerate artefact cleanup.",
        usedIn: "BRD · Impact · Deck labs",
      },
      {
        title: "GitHub",
        detail:
          "Version prompt packs, sample inputs, and lab outputs for review and reuse across both days.",
        usedIn: "Artefact packaging · Day 2 close",
      },
      {
        title: "Microsoft Copilot / Copilot Studio",
        detail:
          "Build and demonstrate agents for BRD creation, knowledge retrieval, impact assessment, and deck generation.",
        usedIn: "Primary build platform",
      },
      {
        title: "Jira · Confluence · JSM",
        detail:
          "Connect project work items, documentation, and service context as knowledge and evidence sources.",
        usedIn: "Knowledge · Impact use cases",
      },
      {
        title: "Rovo Studio Agents",
        detail:
          "Demonstrate Atlassian-side agent patterns using Jira, Confluence, and JSM project information.",
        usedIn: "Knowledge · advanced applications",
      },
    ],
  },
  focusLabel: "Use Cases",
  focusIntro: {
    eyebrow: "Business-requested use cases",
    title: "Four CAIPM use cases to demonstrate practically",
    subtitle:
      "Taken directly from the business team request. The first two are the core foundation; the third and fourth are advanced applications.",
  },
  focusItems: [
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
      platforms: ["Copilot Studio", "Rovo Studio Agents", "Cursor AI"],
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
      platforms: ["Copilot Studio", "Rovo Studio Agents", "Cursor AI"],
    },
  ],
  focusNote:
    "The first two use cases are the core foundation; the third and fourth demonstrate more advanced business applications of AI agents.",
  objectives: [
    {
      id: "prompts",
      objective:
        "Create effective prompts using prompt engineering for project agent workflows.",
      sourceUseCase: "Enabling skill across all use cases",
      practice:
        "Write role, context, constraint, and output-format prompts for BRD, knowledge Q&A, impact, and decks.",
      expectedOutcome:
        "A reusable prompt pack learners can apply in Cursor AI, Copilot, and agent builders.",
    },
    {
      id: "toolchain",
      objective:
        "Use Cursor AI, GitHub, Copilot, Jira, and Confluence as the delivery toolchain for CAIPM labs.",
      sourceUseCase: "Enabling skill across all use cases",
      practice:
        "Iterate prompts in Cursor AI, version artefacts in GitHub, build with Copilot/Copilot Studio, and pull project context from Jira/Confluence.",
      expectedOutcome:
        "A working lab setup and GitHub folder of prompts, samples, and outputs.",
    },
    {
      id: "brd",
      objective:
        "Practically demonstrate Project BRD Creation from multi-session requirement-gathering transcripts.",
      sourceUseCase: "Use Case 1 — Project BRD Creation",
      practice:
        "Capture/consolidate transcripts, analyse discussions, and generate a structured BRD in a predefined format.",
      expectedOutcome:
        "A structured BRD draft produced with Copilot Studio / Copilot and prompt support from Cursor AI.",
    },
    {
      id: "knowledge",
      objective:
        "Practically demonstrate a Project Knowledge Agent across SharePoint, Teams, notes, governance docs, and Jira/Confluence where applicable.",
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
  ],
  days: [
    {
      day: 1,
      theme: "Prompts, tools & foundation use cases",
      focus:
        "Learn prompt engineering and the delivery toolchain, then build Project BRD Creation and Project Knowledge Agent.",
      learningGoals: [
        "Create structured prompts using prompt engineering",
        "Practise with Cursor AI, GitHub, and Copilot",
        "Demonstrate transcript-to-BRD creation",
        "Demonstrate a project knowledge agent across SharePoint/Teams docs and Jira/Confluence",
      ],
      sessions: [
        {
          time: "09:00–10:15",
          title: "Prompt engineering & toolchain setup",
          purpose:
            "Learn how to create effective prompts and prepare Cursor AI, GitHub, Copilot, Jira, and Confluence for the labs.",
          activity:
            "Guided practice: structured prompts; Cursor AI; GitHub folder; Copilot / Copilot Studio and Jira–Confluence access.",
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
          activity:
            "Commit prompt pack and Day 1 outputs to GitHub; preview advanced labs.",
          output: "Day 1 GitHub folder + artefact checklist.",
          facilitatorNote:
            "Reinforce that prompts + versioned artefacts are part of the learning.",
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
            "Analyse requirement/change requests and generate impact across scope, timeline, resources, and budget.",
          activity:
            "Hands-on build with Copilot Studio / Rovo; pull evidence from project docs, Jira, and Confluence; refine with Cursor AI.",
          output: "Change impact assessment + impact prompt template.",
          facilitatorNote:
            "Ensure all four dimensions from the request are explicitly covered.",
        },
        {
          time: "13:15–16:00",
          title: "Lab — Executive Deck Generation",
          purpose:
            "Generate steering/portfolio/project update decks; explore template-referenced recreation.",
          activity:
            "Generate deck with Copilot / Copilot Studio; iterate narrative in Cursor AI; optional reference-template scenario.",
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
            "Close against the original request: practical understanding using Copilot Studio and Rovo Studio Agents.",
        },
      ],
    },
  ],
  activities: [
    {
      id: "prompt-lab",
      name: "Prompt engineering & toolchain lab",
      objective:
        "Learn to create prompts and set up Cursor AI, GitHub, Copilot, Jira, and Confluence.",
      format: "Guided practice",
      duration: "~75 min",
      day: 1,
      instructions: [
        "Write structured prompts (role, context, constraints, output format).",
        "Create a starter prompt pack in Cursor AI.",
        "Set up a GitHub folder for prompts, samples, and lab outputs.",
        "Confirm Copilot / Copilot Studio access and Jira–Confluence context.",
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
        "Connect project knowledge sources.",
        "Where using Rovo, include Jira, Confluence, and JSM project context.",
        "Write retrieval prompts and validate answers against sources.",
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
        "Demonstrate impact assessment across scope, timeline, resources, and budget.",
      format: "Demo + hands-on lab",
      duration: "~3 hrs",
      day: 2,
      instructions: [
        "Provide a requirement/change request and supporting project documents.",
        "Pull supporting evidence from project docs, Jira, and Confluence where available.",
        "Use analysis prompts to generate impact across the four dimensions.",
        "Refine with Cursor AI and save to GitHub.",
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
        "Generate an update deck with Copilot / Copilot Studio.",
        "Iterate narrative structure with Cursor AI prompts.",
        "Optionally recreate a similar deck from a reference template with new data.",
      ],
      debriefQuestions: [
        "Does the deck reflect the available project information?",
        "How well did the template-referenced recreation follow the reference?",
      ],
      output: "Executive/update deck draft + template-scenario notes",
    },
  ],
  outputs: [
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
  ],
  cta: {
    eyebrow: "CAIPM programme ready",
    title: "Prompts. Tools. Four use cases. Two practical days.",
    subtitle:
      "Day 1 builds prompt engineering and toolchain confidence, then delivers BRD and Knowledge Agent labs. Day 2 advances into Change Impact and Executive Decks.",
  },
};
