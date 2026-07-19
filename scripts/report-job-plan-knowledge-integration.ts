import { getAllJobPlans, getAllRawJobPlans } from "../lib/job-plan/loader";

const rawMap = new Map(
  getAllRawJobPlans().map((plan) => [plan.careerSlug, plan]),
);

const rows = getAllJobPlans().map((plan) => {
  const raw = rawMap.get(plan.careerSlug)!;

  return {
    careerSlug: plan.careerSlug,
    evidenceRaw: raw.evidence.length,
    evidenceResolved: plan.evidence.length,
    interviewResolved: plan.interviewFocus.length,
    mistakesResolved: plan.commonMistakes.length,
    portfolioPriority: plan.profile.portfolioPriority,
    certificatePriority: plan.profile.certificatePriority,
    englishPriority: plan.profile.englishPriority,
    networkingPriority: plan.profile.networkingPriority,
  };
});

console.table(rows);
