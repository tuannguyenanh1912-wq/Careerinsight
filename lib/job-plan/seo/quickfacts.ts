import type { JobPlanData, JobPlanQuickFact } from "@/types/job-plan";

export function buildQuickFacts(plan: JobPlanData): JobPlanQuickFact[] {
  return plan.seoEngine?.quickFacts ?? [];
}
