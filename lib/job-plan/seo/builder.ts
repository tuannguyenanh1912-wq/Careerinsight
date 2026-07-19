import type { JobPlanData } from "@/types/job-plan";
import { buildQuickFacts } from "./quickfacts";
import { buildRelatedCareers } from "./related";

export function buildJobPlanSeoView(
  plan: JobPlanData,
  allPlans: JobPlanData[],
) {
  if (!plan.staticSeo || !plan.seoEngine) {
    throw new Error(`Thiếu dữ liệu SEO cho ${plan.careerSlug}`);
  }

  return {
    quickAnswer: plan.seoEngine.quickAnswer,
    quickFacts: buildQuickFacts(plan),
    fitSignals: plan.seoEngine.fitSignals,
    avoidSignals: plan.seoEngine.avoidSignals,
    keySkills: plan.seoEngine.keySkills,
    expectedResults: plan.seoEngine.expectedResults,
    relatedCareers: buildRelatedCareers(plan, allPlans),
    faq: plan.staticSeo.faq,
    sourceNotes: plan.seoEngine.sourceNotes,
    reviewedAt: plan.seoEngine.reviewedAt,
  };
}
