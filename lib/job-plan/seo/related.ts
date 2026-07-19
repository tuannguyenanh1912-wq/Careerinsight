import type { JobPlanData } from "@/types/job-plan";

export function buildRelatedCareers(
  current: JobPlanData,
  allPlans: JobPlanData[],
  limit = 4,
): JobPlanData[] {
  const sameField = allPlans.filter(
    (plan) =>
      plan.careerSlug !== current.careerSlug &&
      plan.fieldSlug === current.fieldSlug &&
      plan.staticSeo?.status !== "draft",
  );

  const others = allPlans.filter(
    (plan) =>
      plan.careerSlug !== current.careerSlug &&
      plan.fieldSlug !== current.fieldSlug &&
      plan.staticSeo?.status !== "draft",
  );

  return [...sameField, ...others].slice(0, limit);
}
