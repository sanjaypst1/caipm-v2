export const siteMeta = {
  title: "AIPMM Case-Study Learning",
  description:
    "Case-study learning for AIPMM Certified Product Manager (CPM) and Certified AI Project Manager (CAIPM)—strengthened with Professional Scrum Product Owner practices.",
  tagline: "Learn by deciding. Certify with confidence.",
};

export const navSections = [
  { id: "snapshot", label: "Overview" },
  { id: "map", label: "Programme Map" },
  { id: "approach", label: "Approach" },
  { id: "topics", label: "Topics" },
  { id: "case-studies", label: "Case Studies" },
  { id: "industries", label: "Industries" },
  { id: "journey", label: "Journey" },
  { id: "value", label: "Value" },
  { id: "outcomes", label: "Outcomes" },
] as const;

export const heroContent = {
  eyebrow: "Case-study learning programmes",
  headline: "Product & AI leadership that feels like real work",
  positioning:
    "AIPMM CPM and CAIPM—taught through industry scenarios, and sharpened with Professional Scrum Product Owner practices for value, backlog, and evidence-based decisions.",
  primaryCta: { label: "Explore the programmes", href: "#snapshot" },
  secondaryCta: { label: "See the programme map", href: "#map" },
  highlights: [
    "CPM + CAIPM dual tracks",
    "Industry case studies",
    "PSPO value & empiricism",
  ],
};

export const proposalSnapshot = {
  title: "Two certifications. One practical way to learn.",
  subtitle:
    "Build product and AI delivery judgement through cases—not slides alone.",
  programs: [
    {
      code: "CPM",
      name: "Certified Product Manager",
      focus:
        "Strategy, discovery, roadmap, launch, and product leadership—plus Product Owner craft for value and backlog clarity.",
      modules: 12,
      workshops: 10,
      caseStudies: 6,
    },
    {
      code: "CAIPM",
      name: "Certified AI Project Manager",
      focus:
        "AI strategy, data, risk, responsible AI, and value realisation—plus empiricism when AI products must prove outcomes.",
      modules: 12,
      workshops: 9,
      caseStudies: 5,
    },
  ],
  themes: [
    {
      title: "Case-first learning",
      text: "Every key idea is practised inside a realistic business scenario.",
    },
    {
      title: "Value over output",
      text: "PSPO-aligned focus on vision, backlog, and measurable value.",
    },
    {
      title: "Industry ready",
      text: "Same core skills—framed for banking, healthcare, retail, and more.",
    },
    {
      title: "Certification ready",
      text: "Exam preparation sits beside workplace-ready decision practice.",
    },
  ],
  audience:
    "Product managers, AI and digital delivery leaders, and cross-functional partners who own outcomes.",
  businessProblem:
    "Teams need people who can choose what creates value—under real constraints—not only recite frameworks.",
  outcomes: [
    "Decide with clearer product and AI trade-offs",
    "Manage vision, backlog, and stakeholders for value",
    "Use evidence to guide product and AI choices",
    "Leave with artefacts you can reuse at work",
  ],
  delivery: {
    style: "Facilitated workshops, case immersion, and certification prep.",
    formatOptions: [
      "Intensive cohort blocks",
      "Blended learning + live clinics",
      "Enterprise industry case packs",
    ],
    note: "Format flexes to cohort size, seniority, and whether one or both certifications are included.",
  },
  pspoBridge: {
    title: "Strengthened with Scrum.org Product Owner practice",
    text: "We weave Professional Scrum Product Owner ideas into both tracks—vision, value maximisation, backlog management, stakeholder collaboration, forecasting, Evidence-Based Management, and AI-assisted discovery from PSPO-AI Essentials.",
    linkLabel: "Professional Scrum Product Owner certifications",
    linkHref:
      "https://www.scrum.org/professional-scrum-product-owner-certifications",
  },
};

export type ProgramCode = "CPM" | "CAIPM" | "BOTH";
