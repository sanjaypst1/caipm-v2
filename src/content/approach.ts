export type ApproachBeat = {
  id: string;
  title: string;
  point: string;
  why: string;
};

export const approachBeats: ApproachBeat[] = [
  {
    id: "problem",
    title: "Start with the real problem",
    point:
      "Certification is the credential. Judgement under pressure is the outcome.",
    why: "Learners remember decisions they practised—not slides they skimmed.",
  },
  {
    id: "dual",
    title: "Two tracks, one system",
    point:
      "CPM builds product leadership. CAIPM builds AI delivery leadership. Together they close the gap between intent and execution.",
    why: "Modern products need both value ownership and AI delivery discipline.",
  },
  {
    id: "pspo",
    title: "Product Owner craft inside both",
    point:
      "We add Scrum.org Product Owner practices: vision, backlog, value, evidence, and AI-assisted discovery.",
    why: "It keeps teams focused on outcomes, not feature volume.",
  },
  {
    id: "cases",
    title: "Cases make it stick",
    point:
      "Each major topic is lived inside an industry scenario with trade-offs and stakeholders.",
    why: "Transfer happens when the story feels like work.",
  },
];
