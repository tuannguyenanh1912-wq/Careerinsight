import { getJobPlanBySlug } from "@/lib/job-plan/loader";

const plan = getJobPlanBySlug("account-management");

if (!plan) {
  throw new Error("Không tìm thấy Job Plan.");
}

console.log(plan.profile);
console.log(plan.evidence);
console.log(plan.interviewFocus);
console.log(plan.commonMistakes);
