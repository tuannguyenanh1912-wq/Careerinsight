import type { CareerData, CareerPathItem } from "./types";

export const UNKNOWN_TIME = "Chưa có dữ liệu thời gian";

function normalizeList(value?: string[] | string) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

export function getStepTime(item?: CareerPathItem) {
  return item?.years?.trim() || UNKNOWN_TIME;
}

function parseYearRange(text?: string) {
  if (!text || text === UNKNOWN_TIME) return null;

  const nums = text.match(/\d+/g)?.map(Number) ?? [];
  if (nums.length >= 2) return [nums[0], nums[1]] as const;
  if (nums.length === 1) return [nums[0], nums[0]] as const;
  return null;
}

export function getTotalTime(steps: CareerPathItem[]) {
  const ranges = steps.map((step) => parseYearRange(step.years));

  if (ranges.some((range) => !range)) return UNKNOWN_TIME;

  const total = ranges.reduce<[number, number]>(
    (acc, range) => {
      if (!range) return acc;
      return [acc[0] + range[0], acc[1] + range[1]];
    },
    [0, 0]
  );

  return total[0] === total[1] ? `${total[0]} năm` : `${total[0]}–${total[1]} năm`;
}

export function getNextText(
  current: CareerPathItem,
  next: CareerPathItem,
  target: CareerPathItem,
  directPath: boolean
) {
  if (directPath) {
    return next.insight || next.desc || `Đây là chặng trực tiếp từ ${current.title} lên ${target.title}.`;
  }

  return (
    next.insight ||
    next.desc ||
    `Bước thực tế nhất hiện nay là vượt qua chặng ${current.title} → ${next.title} trước khi tiến tới ${target.title}.`
  );
}

export function getJobsText(career: CareerData) {
  const jobs = career.jobs?.map((job) => job.title).filter(Boolean) ?? [];
  return jobs.length
    ? jobs.join(", ")
    : "JSON nghề chưa có dữ liệu jobs.";
}

export function getAdvice(career: CareerData, next: CareerPathItem, target: CareerPathItem) {
  const careerSkillNames = career.skills?.map((skill) => skill.name).filter(Boolean) ?? [];
  const toolItems =
    career.tools?.flatMap((group) =>
      group.items.map((item) => `${group.label}: ${item.text}`)
    ) ?? [];

  return {
    experience: [
      next.insight || next.desc || `JSON nghề chưa có insight/desc cho nấc ${next.title}.`,
      ...normalizeList(next.next),
    ].filter(Boolean),
    skills: [...(next.skills ?? []), ...careerSkillNames].filter(Boolean),
    tools: toolItems.length ? toolItems : ["JSON nghề chưa có dữ liệu tools."],
    authority: normalizeList(next.next).length
      ? normalizeList(next.next)
      : [target.insight || target.desc || `JSON nghề chưa có dữ liệu quyền hạn riêng cho ${target.title}.`],
    benefits: [target.insight || target.desc || `JSON nghề chưa có dữ liệu lợi ích riêng cho ${target.title}.`],
    barriers: career.mistakes?.length
      ? career.mistakes
      : ["JSON nghề chưa có dữ liệu mistakes/rào cản."],
  };
}
