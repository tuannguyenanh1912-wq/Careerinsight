import type { JobPlanData } from "@/types/job-plan";
import type { ResolvedCareerKnowledge } from "@/types/career-knowledge";

export function applyKnowledgeToJobPlan(
  plan: JobPlanData,
  knowledge: ResolvedCareerKnowledge,
): JobPlanData {
  if (plan.careerSlug !== knowledge.careerSlug) {
    throw new Error("Job Plan và Career Knowledge không cùng nghề.");
  }

  return {
    ...plan,
    profile: {
      ...plan.profile,
      portfolioPriority: knowledge.portfolioGuidance.priority,
      certificatePriority: knowledge.certificateGuidance.priority,
      englishPriority: knowledge.englishGuidance.priority,
      networkingPriority: knowledge.networkingGuidance.priority,
    },
    evidence: knowledge.evidence.map((item, index) => ({
      key: `knowledge-evidence-${index + 1}`,
      title: item.title,
      description: `${item.whyItMatters} Ví dụ tốt: ${item.strongExample}`,
    })),
    interviewFocus: knowledge.interview.map((item) => item.question),
    commonMistakes: knowledge.commonFailures,
    staticSeo: plan.staticSeo
      ? {
          ...plan.staticSeo,
          summary: knowledge.positioning,
          hiringFocus: knowledge.employerMindset,
          mainChallenge: knowledge.commonFailures.join(" "),
          preparationAdvice: knowledge.careerSwitchGuidance.join(" "),
        }
      : plan.staticSeo,
  };
}
