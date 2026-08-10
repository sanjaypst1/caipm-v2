export type QuestionGroup = {
  id: string;
  title: string;
  intent: string;
  sales: string[];
  smes: string[];
};

export const scopingGuide: QuestionGroup[] = [
  {
    id: "client-context",
    title: "Client context",
    intent: "Understand why this learning investment exists now.",
    sales: [
      "What triggered the request—transformation, audit finding, growth goal, or vendor RFP?",
      "Who is the economic buyer and who is the day-to-day champion?",
      "Are competitors already offering certification-led programmes?",
      "What political sensitivities should facilitators avoid?",
    ],
    smes: [
      "What strategic initiatives will learners support in the next 6–12 months?",
      "Where has previous training failed to stick?",
      "Which business units must be represented in the cohort?",
    ],
  },
  {
    id: "audience",
    title: "Audience analysis",
    intent: "Right-size depth, examples, and cohort design.",
    sales: [
      "Approximate cohort size, seniority mix, and locations / time zones?",
      "Is the audience product-heavy, delivery-heavy, or mixed?",
      "Will managers attend with practitioners?",
    ],
    smes: [
      "What is the current baseline of product / AI project maturity?",
      "Which roles are mis-titled vs truly owning product or AI delivery?",
      "What language do leaders already use for roadmap, risk, and value?",
    ],
  },
  {
    id: "content-depth",
    title: "Content depth",
    intent: "Decide CPM, CAIPM, sequencing, and emphasis.",
    sales: [
      "Is the commercial scope one certification, both, or a custom blend?",
      "How important is exam pass rate versus workplace application?",
      "Are there modules the client wants expanded or de-emphasised?",
    ],
    smes: [
      "Which CPM domains are already strong (e.g., Agile) vs weak (pricing, GTM)?",
      "Which CAIPM domains are most urgent (data, risk, MLOps, responsible AI)?",
      "Should we integrate client templates into workshops?",
    ],
  },
  {
    id: "case-discovery",
    title: "Case study discovery",
    intent: "Collect the raw material for industry case packs.",
    sales: [
      "Can we use the client’s brand in scenarios, or must cases be anonymised analogues?",
      "How many industries will appear in one cohort?",
      "Is custom case development funded in the SOW?",
    ],
    smes: [
      "Share 2–3 recent initiatives (successes and failures) we can fictionalise.",
      "What decisions do leaders wish teams had made differently?",
      "Which datasets, systems, and vendors shape realistic constraints?",
    ],
  },
  {
    id: "compliance",
    title: "Compliance & risk",
    intent: "Bake non-negotiables into teaching scenarios.",
    sales: [
      "Are there regulated-industry constraints for content review?",
      "Does Legal / Risk need to approve case packs?",
      "Any prohibited topics or data references?",
    ],
    smes: [
      "List the top risk themes learners must never ignore.",
      "What governance forums exist for product and AI decisions?",
      "How should ethics, fairness, and explainability appear in exercises?",
    ],
  },
  {
    id: "delivery",
    title: "Delivery format",
    intent: "Shape a feasible learning architecture.",
    sales: [
      "Preferred mode: onsite, virtual, hybrid, or modular sprints?",
      "Hard constraints on calendar, budget, and travel?",
      "Need for manager huddles or executive sponsor briefings?",
    ],
    smes: [
      "How much pre-work will the audience realistically complete?",
      "Who can co-facilitate industry context segments?",
      "What tooling is approved (Mural, Miro, LMS, Teams)?",
    ],
  },
  {
    id: "success",
    title: "Success measurement",
    intent: "Define evidence of impact beyond attendance.",
    sales: [
      "What does the buyer need to report upward after 30 / 90 days?",
      "Are certification exam results contractual KPIs?",
      "Is there appetite for a post-programme application project?",
    ],
    smes: [
      "Which leading indicators show capability change?",
      "Which business metrics could a capstone influence?",
      "Who will coach learners after the programme ends?",
    ],
  },
];
