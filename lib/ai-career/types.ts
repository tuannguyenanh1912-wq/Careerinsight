export type WorkType = "routine" | "analysis" | "people" | "creative" | "field";
export type CareerLevel = "student" | "junior" | "mid" | "senior" | "lead";

export type AiCareerOption = {
  slug: string;
  title: string;
  careerUrl: string;
  fieldSlug: string;
  fieldName: string;
};

export type AiCareerField = {
  name: string;
  slug: string;
  url: string;
  careers: AiCareerOption[];
};

export type AiCareerProfile = {
  slug: string;
  title: string;
  fieldSlug: string;
  fieldName: string;
  careerUrl: string;
  lead?: string;
  ai: [string, string, string][];
  survival: string[];
  forecast: [string, string][];
  transitions: { title: string; url: string; desc: string }[];
  skills: string[];
  tools: string[];
};

export type AiCareerResult = {
  impactScore: number;
  impactLabel: string;
  opportunityScore: number;
  readinessScore: number;
  confidenceLabel: "Trung bình" | "Khá" | "Cao";
  summary: string;
  reasons: string[];
  aiCanDo: string[];
  humanValue: string[];
  skillsToBuild: string[];
  recommendedTools: string[];
  timeline: { label: string; score: number; description: string }[];
  roadmap: { period: string; title: string; description: string }[];
};
