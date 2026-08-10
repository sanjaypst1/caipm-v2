import type { ProgramCode } from "./site";

export type TalkTrackBlock = {
  id: string;
  title: string;
  say: string;
  whyItMatters: string;
  askSales: string[];
  askSmes: string[];
  clientExamples: string[];
  program: ProgramCode;
};

export const talkTrack: TalkTrackBlock[] = [
  {
    id: "positioning",
    title: "Open with the business problem",
    program: "BOTH",
    say: "We are not proposing slide-only certification prep. We are proposing a case-study learning system that builds AIPMM-aligned capability while learners practise the decisions Product and AI Project leaders make under real enterprise pressure.",
    whyItMatters:
      "Sales and SMEs need a shared story: certification is the credential; judgement under context is the outcome the client buys.",
    askSales: [
      "Is the client buying certification, capability uplift, or both?",
      "Who owns budget—L&D, Product, Digital, or Transformation?",
      "What industry language must we mirror in the proposal?",
    ],
    askSmes: [
      "Where do current practitioners fail most—discovery, prioritisation, governance, or stakeholder alignment?",
      "Which artefacts would the business recognise as success evidence?",
    ],
    clientExamples: [
      "Bank wanting Product Managers who can partner with AI delivery squads",
      "Insurer scaling digital products with weak GTM discipline",
      "Healthcare provider launching AI pilots without project governance",
    ],
  },
  {
    id: "dual-track",
    title: "Explain the dual tracks clearly",
    program: "BOTH",
    say: "CPM builds the product leadership spine—strategy, research, requirements, roadmap, pricing, launch, and stakeholder leadership. CAIPM builds the AI delivery spine—use-case selection, data readiness, model lifecycle, risk, responsible AI, MLOps, and benefits realisation. Together they close the gap between product intent and AI execution.",
    whyItMatters:
      "Many RFPs blur Product Management and AI Project Management. Clarity prevents scope confusion and wrong audience mix.",
    askSales: [
      "Are we pitching CPM, CAIPM, or a sequenced dual pathway?",
      "Will cohorts be mixed (product + delivery) or segregated?",
    ],
    askSmes: [
      "Do product and AI project roles already collaborate, or are they siloed?",
      "Which track addresses the more urgent capability gap?",
    ],
    clientExamples: [
      "Retail: CPM for digital catalogue owners; CAIPM for personalisation platform delivery",
      "Public sector: CPM for citizen services products; CAIPM for AI case-triage programmes",
    ],
  },
  {
    id: "case-method",
    title: "Sell the case-study method",
    program: "BOTH",
    say: "Every major topic is taught through a business scenario. Learners do not only define a PRD or an AI charter—they defend trade-offs: what to cut, what risk to accept, how to brief an executive, and how industry constraints change the answer.",
    whyItMatters:
      "Adult enterprise learners transfer skills when context feels familiar. Case packs are our differentiation and our scoping lever.",
    askSales: [
      "How important is industry customisation to win this deal?",
      "Can we access anonymised client scenarios, or do we use sector analogues?",
    ],
    askSmes: [
      "What is a recent initiative we can fictionalise into a teaching case?",
      "Which compliance or risk constraints must appear in every scenario?",
    ],
    clientExamples: [
      "Claims automation case for insurance CAIPM",
      "Mobile app launch failure analysis for retail CPM",
      "Clinical decision-support risk case for healthcare CAIPM",
    ],
  },
  {
    id: "workshops",
    title: "Highlight workshops as proof of practice",
    program: "BOTH",
    say: "Both curricula include practical workshops—opportunity assessment, personas, roadmaps, business cases for CPM; AI charters, use-case prioritisation, risk and governance design for CAIPM. In our delivery model, workshops become case clinics with industry artefacts.",
    whyItMatters:
      "Workshops are where Sales can promise tangible outputs and SMEs can inject realism.",
    askSales: [
      "Does the client expect takeaway artefacts for their live portfolio?",
      "Is exam pass rate a KPI, or workplace application?",
    ],
    askSmes: [
      "Which workshop outputs should mirror internal templates?",
      "Who will review learner artefacts for business credibility?",
    ],
    clientExamples: [
      "Replace generic business case with client's investment committee format",
      "Map AI risk register fields to enterprise risk taxonomy",
    ],
  },
  {
    id: "adaptation",
    title: "Close the loop on industry adaptation",
    program: "BOTH",
    say: "The AIPMM domains stay fixed. What changes is the story world: customer type, regulatory pressure, data realities, success metrics, and stakeholder map. That is what we need Sales and SMEs to help us define in this call.",
    whyItMatters:
      "Sets expectations for scoping outputs and protects delivery quality.",
    askSales: [
      "Which industries are in the first cohort?",
      "Is multi-industry mixing acceptable, or must cases be single-sector?",
    ],
    askSmes: [
      "What must never be oversimplified in this industry?",
      "Which KPIs would a sponsor recognise as credible?",
    ],
    clientExamples: [
      "Financial services: conduct risk + model risk language",
      "Public sector: procurement, equity, and transparency constraints",
    ],
  },
];
