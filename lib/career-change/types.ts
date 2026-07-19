export type CareerFamily =
  | "technical"
  | "digital"
  | "business"
  | "data"
  | "operation"
  | "specialized"
  | "people"
  | "creative";

export type CareerChangeCareer = {
  slug: string;
  title: string;
  url: string;
  fieldSlug: string;
  fieldName: string;
  family: CareerFamily;
  skills: string[];
  tools: string[];
  certificates: string[];
  transitions: Array<{ title: string; url: string }>;
  mistakes: string[];
};

export type CareerChangeField = {
  slug: string;
  name: string;
  url: string;
  family: CareerFamily;
  careers: CareerChangeCareer[];
};

export type CareerChangeCatalog = CareerChangeField[];

export type ExperienceLevel = "student" | "fresh" | "junior" | "mid" | "senior";
export type TransitionBuffer = "low" | "medium" | "high" | "veryhigh";
export type TransitionReason = "fit" | "income" | "future" | "health" | "growth";
export type DeadlineMonths = 3 | 6 | 9 | 12 | 18 | 24;

export type CareerChangeFormState = {
  currentField: string;
  currentJob: string;
  targetField: string;
  targetJob: string;
  experience: ExperienceLevel | "";
  buffer: TransitionBuffer | "";
  reason: TransitionReason | "";
  weeklyHours: number;
  deadlineMonths: DeadlineMonths;
  startDate: string;
};

export type RoadmapItem = {
  id: string;
  title: string;
  description: string;
  category: "skill" | "tool" | "portfolio" | "profile" | "apply";
  estimatedHours: number;
};

export type RoadmapPhase = {
  id: string;
  monthLabel: string;
  dateRangeLabel: string;
  milestoneDateLabel: string;
  title: string;
  focus: string;
  items: RoadmapItem[];
};

export type CareerChangePlan = {
  currentCareer: CareerChangeCareer;
  targetCareer: CareerChangeCareer;
  reusable: string[];
  missingSkills: string[];
  missingTools: string[];
  estimatedHours: number;
  feasibleMonths: number;
  readinessTarget: number;
  roadmap: RoadmapPhase[];
  checkpoints: RoadmapItem[];
  advice: string;
  riskNotes: string[];
};

export type SavedCareerChangePlan = {
  version: 1;
  form: CareerChangeFormState;
  completedIds: string[];
  generated: boolean;
  updatedAt: string;
};
