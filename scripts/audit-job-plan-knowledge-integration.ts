import { getAllJobPlans, getAllRawJobPlans } from "../lib/job-plan/loader";

const raw = getAllRawJobPlans();
const resolved = getAllJobPlans();

const errors: string[] = [];

if (raw.length !== resolved.length) {
  errors.push(`Số lượng raw (${raw.length}) khác resolved (${resolved.length}).`);
}

for (const plan of resolved) {
  if (!plan.careerSlug) errors.push("Thiếu careerSlug.");
  if (!plan.careerTitle) errors.push(`${plan.careerSlug}: thiếu careerTitle.`);
  if (!plan.evidence.length) errors.push(`${plan.careerSlug}: thiếu evidence.`);
  if (!plan.interviewFocus.length) errors.push(`${plan.careerSlug}: thiếu interviewFocus.`);
  if (!plan.commonMistakes.length) errors.push(`${plan.careerSlug}: thiếu commonMistakes.`);
  if (plan.stages.some((stage) => stage.tasks.length === 0)) {
    errors.push(`${plan.careerSlug}: có stage không có task.`);
  }
}

console.log({
  rawPlans: raw.length,
  resolvedPlans: resolved.length,
  errors: errors.length,
  details: errors,
});

if (errors.length) process.exitCode = 1;
