export type HiringLevel = "intern" | "junior" | "mid" | "senior" | "lead";
export type CompanyContext = "startup" | "sme" | "corporate" | "factory" | "agency";
export type HiringPain = "jd" | "source" | "screen" | "interview" | "offer";
export type CareerFamily = "technical" | "digital" | "business" | "data" | "operation" | "people" | "creative" | "service" | "general";

export interface CareerKnowledge {
  tasks?: string[];
  skills?: string[];
  tools?: string[];
  mistakes?: string[];
  successTraits?: string[];
  marketSignals?: string[];
}
export interface CareerOption { slug:string; title:string; careerUrl:string; knowledge?:CareerKnowledge; }
export interface FieldOption { name:string; slug:string; url:string; careers:CareerOption[]; }
export interface WeightedChannel { name:string; weight:number; note:string; }
export interface HiringProfile { family:CareerFamily; skills:string[]; channels:string[]; tests:string[]; interviewQuestions?:string[]; redFlags?:string[]; sourcing?:WeightedChannel[]; }
export interface SelectOption<T extends string = string> { value:T; label:string; }
export interface JdReview { score:number; strengths:string[]; missing:string[]; recommendations:string[]; }
