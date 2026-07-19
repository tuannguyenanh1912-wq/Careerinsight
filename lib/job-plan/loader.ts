import { JOB_PLAN_MAP } from "@/data/job-plans";
import {
  getResolvedCareerKnowledge,
} from "@/lib/career-knowledge";
import { resolveJobPlanContent } from "@/lib/job-plan/content";
import type { JobPlanData } from "@/types/job-plan";

export function getRawJobPlanBySlug(slug: string): JobPlanData | null {
  return JOB_PLAN_MAP[slug] ?? null;
}

export function getJobPlanBySlug(slug: string): JobPlanData | null {
  const rawPlan = getRawJobPlanBySlug(slug);
  if (!rawPlan) return null;

  const knowledge = getResolvedCareerKnowledge(slug);
  if (!knowledge) return rawPlan;

  return resolveJobPlanContent(rawPlan, knowledge);
}

export function hasJobPlan(slug: string): boolean {
  return Boolean(JOB_PLAN_MAP[slug]);
}

export function getJobPlanSlugs(): string[] {
  return Object.keys(JOB_PLAN_MAP);
}

export function getIndexableJobPlanSlugs(): string[] {
  return Object.values(JOB_PLAN_MAP)
    .filter((plan) => {
      const status = plan.staticSeo?.status ?? "draft";
      return status === "ready" || status === "review";
    })
    .map((plan) => plan.careerSlug);
}

export function getAllRawJobPlans(): JobPlanData[] {
  return Object.values(JOB_PLAN_MAP);
}

export function getAllJobPlans(): JobPlanData[] {
  return getAllRawJobPlans().map((plan) => {
    const knowledge = getResolvedCareerKnowledge(plan.careerSlug);
    return knowledge ? resolveJobPlanContent(plan, knowledge) : plan;
  });
}
