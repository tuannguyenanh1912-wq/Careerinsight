import type {
  JobPlanData,
  JobPlanEvidence,
  JobPlanStage,
  JobPlanTask,
} from "@/types/job-plan";
import type { ResolvedCareerKnowledge } from "@/types/career-knowledge";

function mergeEvidence(
  plan: JobPlanData,
  knowledge: ResolvedCareerKnowledge,
): JobPlanEvidence[] {
  const knowledgeEvidence = knowledge.evidence.map((item, index) => ({
    key: `knowledge-${knowledge.careerSlug}-evidence-${index + 1}`,
    title: item.title,
    description: `${item.whyItMatters} Ví dụ tốt: ${item.strongExample}`,
  }));

  const merged = [...knowledgeEvidence, ...plan.evidence];
  const seen = new Set<string>();

  return merged.filter((item) => {
    const key = item.title.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function enrichTask(
  task: JobPlanTask,
  knowledge: ResolvedCareerKnowledge,
): JobPlanTask {
  const relatedSkill = knowledge.keySkills.find((skill) =>
    task.title.toLowerCase().includes(skill.title.toLowerCase()),
  );

  if (!relatedSkill) return task;

  return {
    ...task,
    description: `${task.description} ${relatedSkill.summary}`,
  };
}

function mergeStages(
  plan: JobPlanData,
  knowledge: ResolvedCareerKnowledge,
): JobPlanStage[] {
  return plan.stages.map((stage) => ({
    ...stage,
    tasks: stage.tasks.map((task) => enrichTask(task, knowledge)),
  }));
}

export function resolveJobPlanContent(
  plan: JobPlanData,
  knowledge: ResolvedCareerKnowledge,
): JobPlanData {
  if (plan.careerSlug !== knowledge.careerSlug) {
    throw new Error(
      `Không thể merge Job Plan ${plan.careerSlug} với Career Knowledge ${knowledge.careerSlug}.`,
    );
  }

  return {
    ...plan,
    careerTitle: knowledge.careerTitle,
    fieldSlug: knowledge.fieldSlug,
    fieldName: knowledge.fieldName,
    profile: {
      ...plan.profile,
      portfolioPriority: knowledge.portfolioGuidance.priority,
      certificatePriority: knowledge.certificateGuidance.priority,
      englishPriority: knowledge.englishGuidance.priority,
      networkingPriority: knowledge.networkingGuidance.priority,
    },
    evidence: mergeEvidence(plan, knowledge),
    stages: mergeStages(plan, knowledge),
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
    seoEngine: plan.seoEngine
      ? {
          ...plan.seoEngine,
          fitSignals: knowledge.fitSignals,
          avoidSignals: knowledge.avoidSignals,
          keySkills: knowledge.keySkills.map((item) => item.title),
          aiPriority: knowledge.aiGuidance.priority,
          sourceNotes: knowledge.sourceNotes,
          reviewedAt: knowledge.reviewedAt,
        }
      : plan.seoEngine,
  };
}
