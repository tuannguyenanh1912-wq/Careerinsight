import "server-only";

import fieldsData from "@/data/fields.json";
import { guides } from "@/lib/guides/registry";
import { getGuidePath } from "@/lib/guides/urls";
import { getAllCareers } from "@/lib/careers";
import type { CareerData, Field } from "@/lib/careers";
import type { LinkedText } from "@/types/career";
import type { SearchItem } from "./types";

const TOOL_ITEMS: SearchItem[] = [
  {
    id: "tool:dinh-huong-nghe-nghiep",
    type: "tool",
    title: "Định hướng nghề nghiệp",
    url: "/cong-cu/dinh-huong-nghe-nghiep",
    eyebrow: "Công cụ",
    description:
      "Tìm nhóm nghề phù hợp với sở thích, tính cách, năng lực và môi trường làm việc mong muốn.",
    keywords: ["chọn nghề", "hợp nghề", "định hướng", "trắc nghiệm nghề"],
  },
  {
    id: "tool:so-sanh-nghe",
    type: "tool",
    title: "So sánh nghề",
    url: "/cong-cu/so-sanh-nghe",
    eyebrow: "Công cụ",
    description:
      "Đặt hai nghề cạnh nhau để so sánh mức phù hợp, áp lực, thu nhập, lộ trình và rủi ro tương lai.",
    keywords: ["so sánh 2 nghề", "chọn giữa hai nghề", "thu nhập", "áp lực"],
  },
  {
    id: "tool:ke-hoach-thang-tien",
    type: "tool",
    title: "Kế hoạch thăng tiến",
    url: "/cong-cu/ke-hoach-thang-tien",
    eyebrow: "Công cụ",
    description:
      "Xác định bước tiếp theo trong nghề, kỹ năng cần bổ sung và hướng đi để lên cấp rõ ràng hơn.",
    keywords: ["thăng tiến", "lên chức", "lộ trình nghề", "phát triển sự nghiệp"],
  },
  {
    id: "tool:ke-hoach-xin-viec",
    type: "tool",
    title: "Kế hoạch xin việc",
    url: "/cong-cu/ke-hoach-xin-viec",
    eyebrow: "Công cụ",
    description:
      "Lập kế hoạch chuẩn bị CV, kỹ năng, phỏng vấn và chiến lược ứng tuyển theo nghề mục tiêu.",
    keywords: ["xin việc", "cv", "phỏng vấn", "ứng tuyển"],
  },
  {
    id: "tool:ke-hoach-chuyen-nghe",
    type: "tool",
    title: "Kế hoạch chuyển nghề",
    url: "/cong-cu/ke-hoach-chuyen-nghe",
    eyebrow: "Công cụ",
    description:
      "Đánh giá khoảng cách giữa nghề hiện tại và nghề muốn chuyển sang, sau đó gợi ý lộ trình chuyển tiếp.",
    keywords: ["chuyển nghề", "đổi nghề", "làm lại", "reskill"],
  },
  {
    id: "tool:ke-hoach-tuyen-dung",
    type: "tool",
    title: "Kế hoạch tuyển dụng",
    url: "/cong-cu/ke-hoach-tuyen-dung",
    eyebrow: "Công cụ",
    description:
      "Phân tích nhu cầu tuyển, tạo JD gợi ý, xác định nguồn ứng viên và lập quy trình tuyển dụng thực tế.",
    keywords: ["tuyển dụng", "jd", "nhân sự", "phỏng vấn ứng viên"],
  },
  {
    id: "tool:ai-va-nghe-nghiep",
    type: "tool",
    title: "AI ảnh hưởng nghề",
    url: "/cong-cu/ai-va-nghe-nghiep",
    eyebrow: "Công cụ",
    description:
      "Xem phần việc nào dễ bị AI tác động, kỹ năng nào cần nâng cấp và cách giữ lợi thế trong nghề.",
    keywords: ["ai", "tự động hóa", "tương lai nghề nghiệp", "mất việc"],
  },
];

function linkedTextToString(value: LinkedText): string {
  if (typeof value === "string") return value;
  return value.text ?? value.title ?? value.name ?? "";
}

function flattenCareerKeywords(career: CareerData): string[] {
  const values: string[] = [];

  values.push(career.title, career.kicker ?? "", career.postTitle ?? "");
  values.push(career.context?.field ?? "", career.context?.type ?? "");
  values.push(career.lead ?? "", career.conclusion ?? "");

  for (const row of career.profile ?? []) values.push(...row);
  for (const skill of career.skills ?? []) {
    if (Array.isArray(skill)) values.push(...skill);
    else values.push(skill.name ?? "", skill.text ?? "", skill.title ?? "", skill.level ?? "");
  }
  for (const path of career.path ?? []) {
    values.push(path.title, path.desc ?? "", path.insight ?? "", path.income ?? "");
    for (const value of path.tasks ?? []) values.push(linkedTextToString(value));
    for (const value of path.skills ?? []) values.push(linkedTextToString(value));
  }
  for (const job of career.jobs ?? []) {
    values.push(job.title, job.short ?? "", job.subtitle ?? "", job.role ?? "");
    for (const value of job.skills ?? []) values.push(linkedTextToString(value));
    for (const value of job.degree ?? []) values.push(linkedTextToString(value));
  }
  for (const school of career.schools ?? []) values.push(school.name, school.strength ?? "");
  for (const row of career.ai ?? []) values.push(...row);
  for (const row of career.forecast ?? []) values.push(...row);
  for (const row of career.market ?? []) values.push(...row);

  return values.filter(Boolean);
}

function careerToSearchItem(career: CareerData): SearchItem {
  return {
    id: `career:${career.slug}`,
    type: "career",
    title: career.title,
    url: `/nghe-nghiep/${career.slug}`,
    eyebrow: career.context?.field || "Nghề nghiệp",
    description: career.lead || `Khám phá hồ sơ nghề ${career.title}.`,
    keywords: flattenCareerKeywords(career),
  };
}

function fieldToSearchItem(field: Field): SearchItem {
  return {
    id: `field:${field.slug}`,
    type: "field",
    title: field.name,
    url: field.url || `/linh-vuc/${field.slug}`,
    eyebrow: "Lĩnh vực nghề nghiệp",
    description: `Khám phá ${field.count} nghề thuộc lĩnh vực ${field.name}.`,
    keywords: field.careers.flatMap((career) => [career.title, career.slug]),
  };
}

export function getSearchCatalog(): SearchItem[] {
  const careers = getAllCareers().map(careerToSearchItem);
  const fields = (fieldsData as Field[]).map(fieldToSearchItem);
  const guideItems: SearchItem[] = guides.map((guide) => ({
    id: `guide:${guide.hubSlug}/${guide.slug}`,
    type: "guide",
    title: guide.title,
    url: getGuidePath(guide),
    eyebrow: guide.eyebrow,
    description: guide.description,
    keywords: [
      guide.summary,
      ...guide.seo.keywords,
      ...guide.entities?.flatMap((entity) => [entity.name, entity.alternateName ?? ""]) ?? [],
      ...guide.contentCards.flatMap((card) => [card.title, card.description]),
      ...guide.faqs.flatMap((faq) => [faq.title, faq.description]),
    ],
  }));

  return [...careers, ...fields, ...guideItems, ...TOOL_ITEMS];
}
