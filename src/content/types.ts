export type CourseId = "CPM" | "CAIPM";

export type AgendaSession = {
  time: string;
  title: string;
  purpose: string;
  activity: string;
  output: string;
  facilitatorNote: string;
};

export type WorkshopDay = {
  day: 1 | 2;
  theme: string;
  focus: string;
  learningGoals: string[];
  sessions: AgendaSession[];
};

export type LearningObjective = {
  id: string;
  objective: string;
  sourceUseCase: string;
  practice: string;
  expectedOutcome: string;
};

export type FocusItem = {
  id: string;
  number: number;
  name: string;
  tier: "Foundation" | "Advanced" | "Case study";
  day: 1 | 2;
  description: string[];
  objective: string;
  platforms: string[];
};

export type WorkshopActivity = {
  id: string;
  name: string;
  objective: string;
  format: string;
  duration: string;
  day: 1 | 2;
  instructions: string[];
  debriefQuestions: string[];
  output: string;
};

export type CurriculumModule = {
  title: string;
  detail: string;
  usedIn: string;
};

export type CourseContent = {
  id: CourseId;
  code: CourseId;
  name: string;
  shortName: string;
  tagline: string;
  sourceDoc: string;
  hero: {
    eyebrow: string;
    headline: string;
    positioning: string;
    badges: string[];
  };
  overview: {
    eyebrow: string;
    title: string;
    subtitle: string;
    intent: string;
    foundationNote: string;
    daySplit: { day: string; title: string; items: string[] }[];
    platforms: string[];
  };
  curriculum: {
    eyebrow: string;
    title: string;
    subtitle: string;
    modules: CurriculumModule[];
  };
  focusLabel: string;
  focusIntro: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  focusItems: FocusItem[];
  focusNote: string;
  objectives: LearningObjective[];
  days: WorkshopDay[];
  activities: WorkshopActivity[];
  outputs: { title: string; detail: string }[];
  cta: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
};
