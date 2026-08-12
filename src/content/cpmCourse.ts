import type { CourseContent } from "./types";

export const cpmCourse: CourseContent = {
  id: "CPM",
  code: "CPM",
  name: "Certified Product Manager® (CPM)",
  shortName: "CPM",
  tagline: "AI Product Management with practical applications.",
  sourceDoc: "Certified Product Manager® (CPM) – AIPMM programme.docx",
  hero: {
    eyebrow: "CPM · AIPMM programme · AI Product Management focus",
    headline: "CPM AI Product Management Programme",
    positioning:
      "A two-day AIPMM CPM programme with a stronger focus on AI Product Management and practical AI applications—aligned to the requested TOC and hands-on case studies with solutions.",
    badges: [
      "2-day programme",
      "AI Product Management",
      "Prompt engineering",
      "Hands-on case studies",
    ],
  },
  overview: {
    eyebrow: "CPM overview",
    title: "AI Product Management skills with practical case-study application",
    subtitle:
      "The organisation already has a Product Management Badge covering theoretical Product Management. This CPM programme therefore focuses on AI Product Management and practical AI applications.",
    intent:
      "Align TOC and training material to AI PM decision frameworks, agentic patterns, RAG/evals, prompt engineering, model selection, quality trade-offs, and competitor/industry analysis—then practise through hands-on case studies with solutions.",
    foundationNote:
      "Day 1 builds AI product foundations and early case studies. Day 2 deepens quality, trade-offs, and applied product case studies.",
    daySplit: [
      {
        day: "Day 1",
        title: "AI product foundations & build readiness",
        items: [
          "AI Product Manager vs Product Manager who uses AI",
          "When to use AI / when not to",
          "Workflows vs AI Agents vs Agentic AI",
          "Prompt engineering, model selection, RAG basics",
          "Case studies: Content Engine · Meeting Minutes · Review Summarisation",
        ],
      },
      {
        day: "Day 2",
        title: "Quality, trade-offs & applied product cases",
        items: [
          "AI evaluations and measuring quality/performance",
          "Reducing hallucinations and handling AI failures",
          "Balancing accuracy, latency, and cost",
          "AI for competitor and industry analysis",
          "Case studies: Support Copilot · E-commerce Search · Personalised Learning Paths",
        ],
      },
    ],
    platforms: [
      "Prompt engineering",
      "Cursor AI",
      "GitHub",
      "Microsoft Copilot",
      "RAG · Vector databases",
      "AI evaluation practices",
    ],
  },
  curriculum: {
    eyebrow: "CPM curriculum · Requested TOC areas",
    title: "What the TOC and training material are aligned to",
    subtitle:
      "Taken from the CPM AIPMM programme request. These topics shape both days and are reinforced through hands-on case studies with solutions.",
    modules: [
      {
        title: "AI Product Manager vs PM who uses AI",
        detail:
          "Clarify role boundaries: owning AI product outcomes versus applying AI as a productivity tool inside a traditional product role.",
        usedIn: "Day 1 opening · role framing",
      },
      {
        title: "When to use AI / when not to",
        detail:
          "Apply a practical decision framework for AI suitability, risk, data readiness, and product value before committing to build.",
        usedIn: "Day 1 foundation · all case studies",
      },
      {
        title: "Workflows vs AI Agents vs Agentic AI",
        detail:
          "Distinguish automation patterns so product choices match complexity, control needs, and operating model.",
        usedIn: "Day 1 architecture choices",
      },
      {
        title: "Prompt engineering & best practices",
        detail:
          "Create reliable prompts for product workflows, case-study builds, and evaluation loops using Cursor AI and Copilot where helpful.",
        usedIn: "All labs",
      },
      {
        title: "RAG, chunking, vector databases & evals",
        detail:
          "Understand retrieval patterns, chunking choices, vector stores, and how AI evaluations prove product quality.",
        usedIn: "Knowledge-heavy case studies · Day 2 quality",
      },
      {
        title: "Model selection, quality, cost & failure handling",
        detail:
          "Select models, measure AI quality/performance, reduce hallucinations, handle failures, and balance accuracy, latency, and cost.",
        usedIn: "Day 2 quality & trade-offs",
      },
    ],
  },
  focusLabel: "Topics & Case Studies",
  focusIntro: {
    eyebrow: "Requested TOC + hands-on case studies",
    title: "AI Product topics and practical case studies with solutions",
    subtitle:
      "TOC alignment areas and the hands-on case studies requested for the CPM AIPMM programme.",
  },
  focusItems: [
    {
      id: "ai-pm-role",
      number: 1,
      name: "AI Product Manager vs Product Manager who uses AI",
      tier: "Foundation",
      day: 1,
      description: [
        "Differentiate owning AI product strategy and outcomes from using AI tools inside a traditional PM workflow.",
        "Define responsibilities, success metrics, and collaboration with data/AI engineering partners.",
      ],
      objective: "Help learners position themselves correctly in AI product work.",
      platforms: ["Facilitated discussion", "Cursor AI note capture"],
    },
    {
      id: "ai-decision",
      number: 2,
      name: "Framework for deciding when to use AI",
      tier: "Foundation",
      day: 1,
      description: [
        "Assess problem fit, data readiness, risk, and expected product value.",
        "Decide when classical automation or human process is the better choice.",
      ],
      objective: "Apply a repeatable go / no-go framework for AI features.",
      platforms: ["Decision canvas", "Case study application"],
    },
    {
      id: "agent-patterns",
      number: 3,
      name: "Workflows vs AI Agents vs Agentic AI",
      tier: "Foundation",
      day: 1,
      description: [
        "Compare deterministic workflows, assisted agents, and more autonomous agentic systems.",
        "Map control, observability, and product risk to the chosen pattern.",
      ],
      objective: "Select the right automation pattern for each product scenario.",
      platforms: ["Architecture mapping", "Copilot demos"],
    },
    {
      id: "rag-evals",
      number: 4,
      name: "RAG, AI Evaluations, Chunking & Vector Databases",
      tier: "Foundation",
      day: 1,
      description: [
        "Explain retrieval-augmented generation, chunking choices, and vector database roles.",
        "Introduce evaluation approaches that prove answer quality for product use.",
      ],
      objective: "Design retrieval-backed AI product features with an evaluation mindset.",
      platforms: ["RAG walkthrough", "Eval checklist"],
    },
    {
      id: "content-engine",
      number: 5,
      name: "Case study — Building a Content Engine",
      tier: "Case study",
      day: 1,
      description: [
        "Hands-on case study with solution path for an AI-assisted content engine.",
        "Apply prompt patterns, quality checks, and workflow vs agent choices.",
      ],
      objective: "Produce a practical content-engine solution outline and demo artefacts.",
      platforms: ["Copilot", "Cursor AI", "GitHub"],
    },
    {
      id: "meeting-minutes",
      number: 6,
      name: "Case study — Automated Meeting Minutes",
      tier: "Case study",
      day: 1,
      description: [
        "Hands-on enterprise meeting-minutes case study with solution guidance.",
        "Focus on accuracy, action extraction, and failure handling.",
      ],
      objective: "Demonstrate an automated meeting-minutes flow with quality controls.",
      platforms: ["Copilot", "Prompt engineering"],
    },
    {
      id: "quality-tradeoffs",
      number: 7,
      name: "AI quality, hallucinations, cost & model selection",
      tier: "Advanced",
      day: 2,
      description: [
        "Measure AI quality and performance; reduce hallucinations; handle AI failures.",
        "Select models and balance accuracy, latency, and cost for product decisions.",
      ],
      objective: "Make production-minded AI product trade-off decisions.",
      platforms: ["Eval rubrics", "Model comparison worksheet"],
    },
    {
      id: "competitor-analysis",
      number: 8,
      name: "Using AI for competitor and industry analysis",
      tier: "Advanced",
      day: 2,
      description: [
        "Apply AI to competitor and industry analysis while validating sources and reducing hallucination risk.",
      ],
      objective: "Produce a trustworthy AI-assisted competitive insight brief.",
      platforms: ["Copilot", "Cursor AI", "Source validation checklist"],
    },
    {
      id: "support-copilot",
      number: 9,
      name: "Case study — AI Copilot for Support Teams",
      tier: "Case study",
      day: 2,
      description: [
        "Hands-on case study with solutions for a support-team AI copilot.",
        "Connect retrieval, escalation rules, and quality measurement.",
      ],
      objective: "Design and demonstrate a support copilot solution path.",
      platforms: ["Copilot", "RAG patterns", "Eval checks"],
    },
    {
      id: "ecommerce-search",
      number: 10,
      name: "Case study — GenAI-powered E-commerce Search",
      tier: "Case study",
      day: 2,
      description: [
        "Hands-on GenAI e-commerce search case study with solution guidance.",
        "Balance relevance, latency, and cost in product decisions.",
      ],
      objective: "Produce a GenAI search product approach with measurable success criteria.",
      platforms: ["Search scenario pack", "Trade-off canvas"],
    },
    {
      id: "learning-paths",
      number: 11,
      name: "Case study — Personalised AI-led Learning Paths",
      tier: "Case study",
      day: 2,
      description: [
        "Hands-on personalised learning-path case study with solutions.",
        "Apply personalisation, evaluation, and safe failure handling.",
      ],
      objective: "Demonstrate a personalised AI learning-path concept with quality gates.",
      platforms: ["Copilot", "Prompt pack", "GitHub packaging"],
    },
  ],
  focusNote:
    "TOC areas define the learning spine; the six requested case studies provide hands-on practice with solutions.",
  objectives: [
    {
      id: "ai-pm-role",
      objective:
        "Distinguish an AI Product Manager from a Product Manager who uses AI.",
      sourceUseCase: "Requested TOC area",
      practice: "Role-mapping discussion and responsibility canvas.",
      expectedOutcome: "Clear role framing for AI product work in the organisation.",
    },
    {
      id: "ai-decision",
      objective: "Apply a framework for deciding when to use AI and when not to.",
      sourceUseCase: "Requested TOC area",
      practice: "Score case scenarios for AI fit, risk, and value.",
      expectedOutcome: "A reusable AI go / no-go decision sheet.",
    },
    {
      id: "patterns",
      objective: "Choose among workflows, AI agents, and agentic AI appropriately.",
      sourceUseCase: "Requested TOC area",
      practice: "Map each case study to the right automation pattern.",
      expectedOutcome: "Pattern selection notes for at least two case studies.",
    },
    {
      id: "prompts-rag",
      objective:
        "Apply prompt engineering best practices and explain RAG, chunking, vector databases, and AI evaluations.",
      sourceUseCase: "Requested TOC areas",
      practice: "Build prompt packs and a lightweight retrieval/eval checklist.",
      expectedOutcome: "Prompt pack + RAG/eval checklist for product use.",
    },
    {
      id: "quality",
      objective:
        "Select models, measure AI quality/performance, reduce hallucinations, handle failures, and balance accuracy, latency, and cost.",
      sourceUseCase: "Requested TOC areas",
      practice: "Run quality and trade-off exercises on Day 2 case studies.",
      expectedOutcome: "Quality rubric and trade-off recommendation per case.",
    },
    {
      id: "cases",
      objective:
        "Complete hands-on case studies with solutions across content, support, meetings, search, reviews, and learning paths.",
      sourceUseCase: "Requested hands-on case studies",
      practice: "Build solution paths and demo artefacts for selected case studies.",
      expectedOutcome: "Case-study solution pack stored for reuse.",
    },
  ],
  days: [
    {
      day: 1,
      theme: "AI product foundations & build readiness",
      focus:
        "Cover AI PM foundations from the requested TOC, then practise with early hands-on case studies.",
      learningGoals: [
        "Frame AI Product Manager vs PM who uses AI",
        "Decide when to use AI and which pattern to apply",
        "Practise prompt engineering, model selection basics, and RAG concepts",
        "Complete early case studies with solution guidance",
      ],
      sessions: [
        {
          time: "09:00–10:30",
          title: "AI Product Management foundations",
          purpose:
            "Cover AI PM vs PM who uses AI, when to use AI, and workflows vs agents vs agentic AI.",
          activity:
            "Facilitated framing, decision-framework practice, and pattern-mapping exercise.",
          output: "Role + AI decision + pattern selection canvases.",
          facilitatorNote:
            "Keep theory crisp—organisation already has PM theory coverage via the Product Management Badge.",
        },
        {
          time: "10:45–12:30",
          title: "Prompt engineering, model selection & RAG basics",
          purpose:
            "Teach prompt best practices, AI model selection, and RAG/chunking/vector database fundamentals.",
          activity:
            "Hands-on prompt lab in Cursor AI / Copilot; RAG walkthrough; starter eval checklist.",
          output: "Prompt pack v1 + RAG/eval primer notes.",
          facilitatorNote:
            "Connect every concept to upcoming case studies immediately.",
        },
        {
          time: "13:15–15:15",
          title: "Case lab — Content Engine & Review Summarisation",
          purpose:
            "Run hands-on case studies with solutions for content generation and review summarisation.",
          activity:
            "Build solution paths, prompts, and quality checks; compare workflow vs agent choices.",
          output: "Content Engine + Review Summarisation solution artefacts.",
          facilitatorNote:
            "Provide solution keys after learners attempt first, to keep it hands-on.",
        },
        {
          time: "15:30–17:00",
          title: "Case lab — Automated Meeting Minutes + Day 1 close",
          purpose:
            "Complete the enterprise meeting-minutes case study and package Day 1 learning.",
          activity:
            "Minutes automation lab with accuracy/failure checks; GitHub packaging of prompts and outputs.",
          output: "Meeting-minutes solution pack + Day 1 artefact folder.",
          facilitatorNote:
            "Preview Day 2 quality, trade-offs, and remaining case studies.",
        },
      ],
    },
    {
      day: 2,
      theme: "Quality, trade-offs & applied product cases",
      focus:
        "Deepen AI quality, failure handling, cost/latency trade-offs, competitor analysis, and remaining case studies.",
      learningGoals: [
        "Measure AI quality and reduce hallucinations",
        "Balance accuracy, latency, and cost",
        "Use AI for competitor and industry analysis responsibly",
        "Complete support copilot, e-commerce search, and learning-path case studies",
      ],
      sessions: [
        {
          time: "09:00–10:45",
          title: "AI quality, failures, model & cost trade-offs",
          purpose:
            "Cover measuring AI quality/performance, reducing hallucinations, handling failures, model selection, and accuracy–latency–cost balance.",
          activity:
            "Eval rubric practice, failure-mode drill, and trade-off worksheet on a shared product scenario.",
          output: "Quality rubric + trade-off recommendation sheet.",
          facilitatorNote:
            "Use examples from Day 1 case outputs so quality feedback feels real.",
        },
        {
          time: "11:00–12:30",
          title: "AI for competitor & industry analysis",
          purpose:
            "Apply AI to competitor and industry analysis with source validation and hallucination controls.",
          activity:
            "Guided analysis lab using Copilot/Cursor AI; critique outputs against trusted sources.",
          output: "Competitive insight brief with confidence notes.",
          facilitatorNote:
            "Force explicit citation/confidence labelling in every output.",
        },
        {
          time: "13:15–15:30",
          title: "Case lab — Support Copilot & GenAI E-commerce Search",
          purpose:
            "Deliver hands-on case studies with solutions for support copilots and GenAI-powered search.",
          activity:
            "Solution builds covering retrieval, escalation, relevance, latency, and cost trade-offs.",
          output: "Support Copilot + E-commerce Search solution artefacts.",
          facilitatorNote:
            "Tie each decision back to TOC quality and trade-off topics.",
        },
        {
          time: "15:45–17:00",
          title: "Case lab — Personalised Learning Paths + programme close",
          purpose:
            "Complete the personalised AI-led learning-paths case study and consolidate CPM outputs.",
          activity:
            "Final case build; package all prompts, canvases, and solutions in GitHub; closing recap against requested TOC.",
          output: "Learning-paths solution + full CPM case-study pack.",
          facilitatorNote:
            "Close by mapping every TOC area and case study to an artefact produced.",
        },
      ],
    },
  ],
  activities: [
    {
      id: "foundations",
      name: "AI PM foundations workshop",
      objective:
        "Practise AI PM role framing, AI go/no-go decisions, and workflow vs agent vs agentic choices.",
      format: "Workshop + canvases",
      duration: "~90 min",
      day: 1,
      instructions: [
        "Map AI Product Manager vs Product Manager who uses AI.",
        "Score scenarios with the when-to-use-AI framework.",
        "Assign each scenario to workflow, AI agent, or agentic AI.",
      ],
      debriefQuestions: [
        "Where did the group disagree on AI suitability?",
        "Which pattern gives enough control for enterprise use?",
      ],
      output: "Role + decision + pattern canvases",
    },
    {
      id: "prompt-rag",
      name: "Prompt engineering & RAG primer lab",
      objective:
        "Apply prompt best practices and understand RAG, chunking, vector databases, and evaluations.",
      format: "Hands-on lab",
      duration: "~105 min",
      day: 1,
      instructions: [
        "Write structured prompts for product tasks.",
        "Walk through chunking and retrieval choices for a sample corpus.",
        "Draft a lightweight AI evaluation checklist.",
        "Save the prompt pack to GitHub.",
      ],
      debriefQuestions: [
        "Which prompt constraints most improved output quality?",
        "What would you evaluate before shipping a RAG feature?",
      ],
      output: "Prompt pack + RAG/eval checklist",
    },
    {
      id: "day1-cases",
      name: "Day 1 case studies with solutions",
      objective:
        "Complete Content Engine, Review Summarisation, and Automated Meeting Minutes case studies.",
      format: "Case labs with solution keys",
      duration: "~3.5 hrs",
      day: 1,
      instructions: [
        "Attempt each case with prompts and a solution outline.",
        "Compare against facilitated solution guidance.",
        "Capture quality risks and pattern choices.",
      ],
      debriefQuestions: [
        "Which case needed human review the most?",
        "Where did hallucination risk appear?",
      ],
      output: "Three Day 1 case solution artefacts",
    },
    {
      id: "quality-lab",
      name: "Quality, failure handling & trade-off lab",
      objective:
        "Measure AI quality, reduce hallucinations, handle failures, and balance accuracy, latency, and cost.",
      format: "Workshop + drills",
      duration: "~105 min",
      day: 2,
      instructions: [
        "Apply an evaluation rubric to sample outputs.",
        "Run a hallucination/failure handling drill.",
        "Complete an accuracy–latency–cost trade-off worksheet.",
        "Document model-selection rationale.",
      ],
      debriefQuestions: [
        "What quality bar is good enough to ship?",
        "Which trade-off would you defend to a sponsor?",
      ],
      output: "Quality rubric + trade-off sheet",
    },
    {
      id: "day2-cases",
      name: "Day 2 case studies with solutions",
      objective:
        "Complete Support Copilot, GenAI E-commerce Search, and Personalised AI-led Learning Paths case studies.",
      format: "Case labs with solution keys",
      duration: "~3.5 hrs",
      day: 2,
      instructions: [
        "Build solution paths for each remaining case study.",
        "Apply quality, retrieval, and cost/latency checks.",
        "Package final artefacts and prompts in GitHub.",
      ],
      debriefQuestions: [
        "Which case is closest to production readiness?",
        "What evaluation would you run next week?",
      ],
      output: "Three Day 2 case solution artefacts + CPM pack",
    },
  ],
  outputs: [
    {
      title: "AI decision & pattern canvases",
      detail:
        "Role framing, when-to-use-AI decisions, and workflow vs agent vs agentic choices.",
    },
    {
      title: "Prompt pack & RAG/eval checklist",
      detail:
        "Prompt engineering best practices plus retrieval and evaluation guidance.",
    },
    {
      title: "Quality & trade-off pack",
      detail:
        "AI quality rubric, hallucination/failure notes, and accuracy–latency–cost recommendations.",
    },
    {
      title: "Competitor / industry insight brief",
      detail:
        "AI-assisted analysis with source validation and confidence labelling.",
    },
    {
      title: "Six case-study solution artefacts",
      detail:
        "Content Engine, Support Copilot, Meeting Minutes, GenAI E-commerce Search, Review Summarisation, and Personalised Learning Paths.",
    },
    {
      title: "GitHub CPM lab folder",
      detail: "Versioned prompts, canvases, and case solutions for reuse.",
    },
  ],
  cta: {
    eyebrow: "CPM programme ready",
    title: "AI Product Management. Practical case studies. Two focused days.",
    subtitle:
      "Day 1 builds AI product foundations and early case studies. Day 2 deepens quality, trade-offs, competitor analysis, and the remaining hands-on cases with solutions.",
  },
};
