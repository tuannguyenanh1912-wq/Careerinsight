import type {
  JobPlanData,
  JobPlanFormState,
  JobPlanTask,
  PersonalizedJobPlan,
  PersonalizedStage,
} from "@/types/job-plan";

const EXPERIENCE_SCORE = {
  student: 4,
  fresh: 10,
  junior: 20,
  mid: 29,
  senior: 35,
} as const;

const TARGET_ADJUSTMENT = {
  intern: 12,
  fresher: 8,
  junior: 2,
  senior: -8,
  lead: -14,
} as const;

export function buildPersonalizedJobPlan(
  source: JobPlanData,
  form: JobPlanFormState,
): PersonalizedJobPlan {
  const selectedWeaknesses = new Set(form.weaknessKeys);

  const stages: PersonalizedStage[] = source.stages
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((stage) => {
      const tasks = stage.tasks
        .filter((task) => {
          const experienceMatches =
            !task.experience?.length ||
            (form.experience !== "" && task.experience.includes(form.experience));
          const targetMatches =
            !task.targets?.length ||
            (form.target !== "" && task.targets.includes(form.target));
          return experienceMatches && targetMatches;
        })
        .map((task) => ({
          ...task,
          priorityReason: task.weaknessKeys?.some((key) => selectedWeaknesses.has(key))
            ? "Ưu tiên theo điểm yếu bạn đã chọn"
            : undefined,
        }))
        .sort((a, b) => {
          const aPriority = a.priorityReason ? 1 : 0;
          const bPriority = b.priorityReason ? 1 : 0;
          if (aPriority !== bPriority) return bPriority - aPriority;
          return Number(b.required) - Number(a.required);
        });

      return { ...stage, tasks };
    });

  const allTasks = stages.flatMap((stage) => stage.tasks);
  const immediateActions = uniqueTasks([
    ...allTasks.filter((task) => task.priorityReason),
    ...allTasks.filter((task) => task.required),
  ]).slice(0, 3);

  let score = 28;
  if (form.experience) score += EXPERIENCE_SCORE[form.experience];
  if (form.target) score += TARGET_ADJUSTMENT[form.target];

  score += form.assets.cv ? 8 : 0;
  score += form.assets.evidence ? 10 : 0;
  score += form.assets.jdResearch ? 7 : 0;
  score += form.assets.interviewPractice ? 6 : 0;
  score -= form.weaknessKeys.length * 4;
  score = Math.max(20, Math.min(92, score));

  let label = "Cần chuẩn bị nền tảng";
  let summary = "Hãy hoàn thành các việc ưu tiên trước khi mở rộng số lượng hồ sơ ứng tuyển.";
  if (score >= 75) {
    label = "Khá sẵn sàng";
    summary = "Bạn có thể bắt đầu ứng tuyển có chọn lọc và tiếp tục cải thiện qua phản hồi thực tế.";
  } else if (score >= 58) {
    label = "Có nền tảng, cần bổ sung";
    summary = "Bạn đã có một phần nền tảng nhưng nên xử lý các điểm nghẽn chính trước khi nộp nhiều hồ sơ.";
  } else if (score >= 40) {
    label = "Cần chuẩn bị có trọng tâm";
    summary = "Tập trung vào 2–3 nhiệm vụ ưu tiên sẽ hiệu quả hơn cố gắng hoàn thiện mọi thứ cùng lúc.";
  }

  return {
    readiness: { score, label, summary },
    stages,
    immediateActions,
  };
}

function uniqueTasks(tasks: JobPlanTask[]): JobPlanTask[] {
  const seen = new Set<string>();
  return tasks.filter((task) => {
    if (seen.has(task.key)) return false;
    seen.add(task.key);
    return true;
  });
}
