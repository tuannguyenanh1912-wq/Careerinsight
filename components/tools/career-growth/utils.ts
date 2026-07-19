import type { CareerData, CareerPathItem } from "./types";

export const UNKNOWN_TIME = "Chưa có trong dữ liệu JSON";

export function listify(value?: string[] | string): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value.filter(Boolean) : [value].filter(Boolean);
}

export function getStepTime(_item?: CareerPathItem): string {
  return UNKNOWN_TIME;
}

export function getTotalTime(_steps: CareerPathItem[]): string {
  return UNKNOWN_TIME;
}

export function flattenTools(career: CareerData): string[] {
  return (career.tools || []).flatMap((group) =>
    (group.items || []).map((item) => `${group.label}: ${item.text}`)
  );
}

export function getJobsText(career: CareerData): string {
  const titles = (career.jobs || [])
    .map((job) => job.title)
    .filter((title): title is string => Boolean(title));
  if (titles.length > 0) return titles.join(", ");
  return "Chưa có dữ liệu vị trí việc làm trong JSON nghề.";
}

export function getNextText(current: CareerPathItem, next: CareerPathItem, target: CareerPathItem, directPath: boolean): string {
  if (directPath) {
    return next.insight || next.desc || `Đây là chặng trực tiếp từ ${current.title} lên ${target.title}.`;
  }
  return next.insight || next.desc || `Bước thực tế nhất hiện nay là vượt qua chặng ${current.title} → ${next.title} trước khi tiến tới ${target.title}.`;
}

export function getAdvice(career: CareerData, next: CareerPathItem, target: CareerPathItem) {
  const experience = [next.insight, next.desc, ...listify(next.next)].filter(Boolean) as string[];
  const skills = [...(next.skills || []), ...((career.skills || []).map((skill) => skill.name))].filter(Boolean);
  const tools = flattenTools(career);
  const authority = [...(next.tasks || []).map((task) => `Có thể đảm nhận: ${task}`), ...listify(next.next)].filter(Boolean);
  const benefits = [target.desc, target.insight, target.income ? `Thu nhập tham khảo ở vị trí mục tiêu: ${target.income}.` : undefined].filter(Boolean) as string[];
  const barriers = listify(next.next).map((item) => `Chưa đáp ứng: ${item}`);

  return {
    experience: experience.length ? experience : ["JSON nghề chưa có dữ liệu kinh nghiệm riêng cho chặng này."],
    skills: skills.length ? Array.from(new Set(skills)).slice(0, 8) : ["JSON nghề chưa có dữ liệu kỹ năng riêng cho chặng này."],
    tools: tools.length ? tools.slice(0, 10) : ["JSON nghề chưa có dữ liệu công cụ hoặc chứng chỉ."],
    authority: authority.length ? authority.slice(0, 8) : ["JSON nghề chưa có dữ liệu quyền hạn hoặc phạm vi trách nhiệm mới."],
    benefits: benefits.length ? benefits : ["JSON nghề chưa có dữ liệu lợi ích riêng cho vị trí mục tiêu."],
    barriers: barriers.length ? barriers.slice(0, 6) : ["JSON nghề chưa có dữ liệu rào cản riêng; cần bổ sung thêm vào trường path.next nếu muốn hiển thị chi tiết hơn."],
  };
}
