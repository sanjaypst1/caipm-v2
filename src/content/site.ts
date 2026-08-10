export const siteMeta = {
  title: "AIPMM Case-Study Learning Walkthrough",
  description:
    "A scoping-call walkthrough for AIPMM Certified Product Manager (CPM) and Certified AI Project Manager (CAIPM) learning programmes—built around industry-specific case studies.",
  tagline: "Certification-ready. Business-grounded. Industry-adaptable.",
};

export const navSections = [
  { id: "snapshot", label: "Snapshot" },
  { id: "talk-track", label: "Talk Track" },
  { id: "case-studies", label: "Case Studies" },
  { id: "industries", label: "Industries" },
  { id: "scoping", label: "Scoping Guide" },
  { id: "topic-map", label: "Topic Map" },
  { id: "journey", label: "Learner Journey" },
  { id: "value", label: "Stakeholder Value" },
  { id: "output", label: "Call Output" },
] as const;

export const heroContent = {
  eyebrow: "Scoping Call Walkthrough",
  headline: "Case-study learning for AIPMM CPM & CAIPM",
  positioning:
    "A consulting-grade learning solution that turns Product Management and AI Project Management certification content into realistic, industry-specific business scenarios—so learners practise decisions they will face at work.",
  primaryCta: { label: "Start Walkthrough", href: "#snapshot" },
  secondaryCta: { label: "View Scoping Questions", href: "#scoping" },
  highlights: [
    "Dual certification tracks: CPM + CAIPM",
    "Industry-adaptable case studies",
    "Built for Sales + SME scoping conversations",
  ],
};

export const proposalSnapshot = {
  title: "Proposal Snapshot",
  subtitle:
    "What we are proposing—and what stakeholders need to understand in the first five minutes.",
  programs: [
    {
      code: "CPM",
      name: "AIPMM Certified Product Manager",
      focus:
        "End-to-end product management capability—from strategy and discovery through roadmap, GTM, launch, and performance leadership.",
      modules: 12,
      workshops: 10,
      caseStudies: 6,
    },
    {
      code: "CAIPM",
      name: "AIPMM Certified AI Project Manager",
      focus:
        "AI project delivery across strategy, data, model lifecycle, risk, responsible AI, MLOps, and value realisation.",
      modules: 12,
      workshops: 9,
      caseStudies: 5,
    },
  ],
  themes: [
    {
      title: "Business-aligned capability",
      text: "Both programmes connect frameworks to commercial outcomes—not theory for its own sake.",
    },
    {
      title: "Case-study immersion",
      text: "Learners apply concepts inside realistic industry scenarios, then defend decisions with stakeholders.",
    },
    {
      title: "Certification readiness",
      text: "Workshops and scenario practice reinforce exam domains while building workplace-ready judgement.",
    },
    {
      title: "Industry adaptability",
      text: "Core curricula stay consistent; case context, language, and constraints flex by sector.",
    },
  ],
  audience:
    "Aspiring and practising Product Managers, AI / digital project leaders, delivery managers moving into AI initiatives, and cross-functional leads who must partner with product and data teams.",
  businessProblem:
    "Enterprises need certified, confident practitioners who can translate Product and AI Project frameworks into decisions under real constraints—regulation, stakeholders, data quality, time-to-value, and organisational politics.",
  outcomes: [
    "Apply CPM / CAIPM concepts to live-like business problems",
    "Facilitate structured discovery, planning, and prioritisation conversations",
    "Assess risk, ethics, and governance implications early",
    "Communicate value, trade-offs, and roadmap choices to executives",
    "Leave with artefacts they can reuse: charters, business cases, roadmaps, risk registers",
  ],
  delivery: {
    style:
      "Facilitated, workshop-led learning with case immersion, peer critique, and certification exam preparation.",
    formatOptions: [
      "Intensive cohort (multi-day / modular blocks)",
      "Blended: self-study + live case clinics",
      "Enterprise cohort with industry-custom case packs",
    ],
    note: "Exact duration and cadence are confirmed during scoping based on audience seniority, cohort size, and whether one or both certifications are in scope.",
  },
};

export type ProgramCode = "CPM" | "CAIPM" | "BOTH";
