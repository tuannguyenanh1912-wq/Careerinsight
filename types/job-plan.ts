export type JobPlanSeoRating = 1 | 2 | 3 | 4 | 5;

export type JobPlanQuickFact = {
  key: string;
  label: string;
  value: string;
  rating?: JobPlanSeoRating;
  tone: "brand" | "info" | "success" | "warning" | "purple" | "neutral";
};

export type JobPlanSeoEngineData = {
  quickAnswer: string;
  quickFacts: JobPlanQuickFact[];
  fitSignals: string[];
  avoidSignals: string[];
  keySkills: string[];
  competitionLevel: "low" | "medium" | "high";
  aiPriority: JobPlanPriority;
  expectedResults: Record<string, string>;
  sourceNotes: string[];
  reviewedAt: string;
};

export type JobPlanSeoStatus = "ready" | "review" | "draft";

export type JobPlanFaq = {
  question: string;
  answer: string;
};

export type JobPlanStaticSeo = {
  status: JobPlanSeoStatus;
  summary: string;
  hiringFocus: string;
  mainChallenge: string;
  preparationAdvice: string;
  faq: JobPlanFaq[];
};

export type JobPlanPriority = "low" | "medium" | "high";
export type ExperienceKey = "student" | "fresh" | "junior" | "mid" | "senior";
export type TargetKey = "intern" | "fresher" | "junior" | "senior" | "lead";

export type FieldCareer = {
  slug: string;
  title: string;
  careerUrl: string;
};

export type FieldIndexItem = {
  name: string;
  slug: string;
  url: string;
  count: number;
  careers: FieldCareer[];
};

export type JobPlanWeakness = {
  key: string;
  label: string;
  description: string;
  icon: "cv" | "experience" | "skill" | "interview" | "search" | "tool" | "language";
};

export type JobPlanEvidence = {
  key: string;
  title: string;
  description: string;
};

export type JobPlanTask = {
  key: string;
  title: string;
  description: string;
  required: boolean;
  weaknessKeys?: string[];
  experience?: ExperienceKey[];
  targets?: TargetKey[];
  resourceUrl?: string;
  resourceLabel?: string;
};

export type JobPlanStage = {
  key: string;
  order: number;
  title: string;
  estimatedTime: string;
  goal: string;
  tasks: JobPlanTask[];
  completionCriteria: string[];
};

export type JobPlanData = {
  version: 1;
  careerSlug: string;
  careerTitle: string;
  careerUrl: string;
  fieldSlug: string;
  fieldName: string;
  fieldUrl: string;
  profile: {
    portfolioPriority: JobPlanPriority;
    certificatePriority: JobPlanPriority;
    linkedinPriority: JobPlanPriority;
    networkingPriority: JobPlanPriority;
    englishPriority: JobPlanPriority;
    practicalEvidencePriority: JobPlanPriority;
  };
  targetLevels: Array<{
    key: TargetKey;
    label: string;
  }>;
  weaknesses: JobPlanWeakness[];
  evidence: JobPlanEvidence[];
  stages: JobPlanStage[];
  interviewFocus: string[];
  applicationChannels: string[];
  commonMistakes: string[];
  staticSeo?: JobPlanStaticSeo;
  seoEngine?: JobPlanSeoEngineData;
};

export type PreparationAssets = {
  cv: boolean;
  evidence: boolean;
  jdResearch: boolean;
  interviewPractice: boolean;
};

export type JobPlanFormState = {
  fieldSlug: string;
  careerSlug: string;
  experience: ExperienceKey | "";
  experienceLabel: string;
  target: TargetKey | "";
  targetLabel: string;
  weaknessKeys: string[];
  assets: PreparationAssets;
};

export type PersonalizedStage = JobPlanStage & {
  tasks: Array<JobPlanTask & { priorityReason?: string }>;
};

export type PersonalizedJobPlan = {
  readiness: {
    score: number;
    label: string;
    summary: string;
  };
  stages: PersonalizedStage[];
  immediateActions: JobPlanTask[];
};
