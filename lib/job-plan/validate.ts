import type { JobPlanData } from "@/types/job-plan";

export function validateJobPlan(value: unknown): value is JobPlanData {
  if (!value || typeof value !== "object") return false;
  const data = value as Partial<JobPlanData>;

  return (
    data.version === 1 &&
    typeof data.careerSlug === "string" &&
    typeof data.careerTitle === "string" &&
    typeof data.careerUrl === "string" &&
    typeof data.fieldSlug === "string" &&
    typeof data.fieldName === "string" &&
    typeof data.fieldUrl === "string" &&
    Array.isArray(data.targetLevels) &&
    Array.isArray(data.weaknesses) &&
    Array.isArray(data.evidence) &&
    Array.isArray(data.stages) &&
    data.stages.every(
      (stage) =>
        typeof stage?.key === "string" &&
        typeof stage?.title === "string" &&
        Array.isArray(stage?.tasks) &&
        stage.tasks.every(
          (task) =>
            typeof task?.key === "string" &&
            typeof task?.title === "string" &&
            typeof task?.description === "string",
        ),
    )
  );
}
