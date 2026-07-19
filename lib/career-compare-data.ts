import fs from "node:fs";
import path from "node:path";
import fieldsData from "@/data/fields.json";
import type { Career } from "@/types/career";
import { normalizeCareerForTool } from "@/lib/career-normalize";

export type CompareMetric = [string, string];
export type ComparePair = [string, string];
export type CompareAiItem = [string, string, string];

export type CareerCompareItem = {
  title: string;
  slug: string;
  url: string;
  field: string;
  fieldUrl: string;
  positions: string;
  path: string;
  transitions: string;
  tags: string[];
  lead: string;
  metrics: CompareMetric[];
  skills: string[];
  tools: string[];
  ai: CompareAiItem[];
  forecast: ComparePair[];
  careerLife: string[];
};

type FieldItem = {
  name: string;
  slug: string;
  url: string;
  count?: number;
  careers: {
    slug: string;
    title: string;
    careerUrl: string;
  }[];
};

const fields = fieldsData as FieldItem[];

function normalizeUrl(url: string) {
  if (!url) return "";
  if (url === "/") return url;
  return url.replace(/\/+$/, "");
}

function readJsonFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) return readJsonFiles(fullPath);
    if (entry.isFile() && entry.name.endsWith(".json")) return [fullPath];

    return [];
  });
}

function slugFromFile(filePath: string) {
  return path.basename(filePath, path.extname(filePath));
}

function findCareerInFields(slug: string) {
  for (const field of fields) {
    const career = field.careers.find((item) => item.slug === slug);
    if (career) return { field, career };
  }

  return null;
}

function getTags(career: Career, fieldName: string): string[] {
  const chips = career.fit?.chips?.map(([label]) => label).filter(Boolean) || [];
  const profileNature =
    career.profile
      ?.filter(([label]) => /nhóm|môi trường|căng thẳng|ổn định/i.test(label))
      .map(([, value]) => value)
      .filter(Boolean) || [];

  return Array.from(new Set([...chips, ...profileNature, fieldName])).slice(0, 6);
}

function toCompareItem(career: Career, fallback: {
  slug: string;
  url: string;
  field: string;
  fieldUrl: string;
}): CareerCompareItem {
  const normalized = normalizeCareerForTool(career, fallback);

  return {
    title: normalized.title,
    slug: normalized.slug,
    url: normalized.url,
    field: normalized.field || fallback.field,
    fieldUrl: normalized.fieldUrl || fallback.fieldUrl,
    positions: normalized.positions || "Xem chi tiết trong hồ sơ nghề.",
    path: normalized.roadmap.length
      ? normalized.roadmap.join(" → ")
      : "Người mới → Nhân viên → Chuyên viên → Quản lý / Chuyên gia",
    transitions: normalized.transitions.length
      ? normalized.transitions.map((item) => item.title).join(", ")
      : "Xem hồ sơ nghề",
    tags: getTags(career, normalized.field || fallback.field),
    lead: normalized.lead,
    metrics: normalized.metrics.map((metric) => [metric.label, metric.value]),
    skills: normalized.skills.length ? normalized.skills : ["Xem hồ sơ nghề"],
    tools: normalized.tools.length ? normalized.tools : ["Đang cập nhật"],
    ai: normalized.ai.length
      ? normalized.ai
      : [["Tác động AI", "Đang cập nhật", "Xem chi tiết trong hồ sơ nghề."]],
    forecast: normalized.forecast.length
      ? normalized.forecast
      : [["Dự báo", "Xem chi tiết trong hồ sơ nghề."]],
    careerLife: normalized.careerLife.length
      ? normalized.careerLife
      : ["Xem hồ sơ nghề"],
  };
}

function createPlaceholderCareer(slug: string, title: string): Career {
  return {
    slug,
    title,
    lead:
      "Dữ liệu so sánh nhanh đang được chuẩn hóa. Hãy mở hồ sơ nghề để xem đầy đủ công việc chính, kỹ năng, lộ trình phát triển và tác động của AI.",
    metrics: [
      { icon: "ci-icon-stability", label: "Độ ổn định", value: "Xem hồ sơ nghề" },
      { icon: "ci-icon-income", label: "Thu nhập dài hạn", value: "Xem hồ sơ nghề" },
      { icon: "ci-icon-competition", label: "Áp lực công việc", value: "Xem hồ sơ nghề" },
      { icon: "ci-icon-ai", label: "AI ảnh hưởng", value: "Xem hồ sơ nghề" },
    ],
    jobs: [
      {
        key: "placeholder",
        title: "Xem chi tiết trong hồ sơ nghề",
      },
    ],
    path: [
      { key: "new", title: "Người mới" },
      { key: "staff", title: "Nhân viên" },
      { key: "specialist", title: "Chuyên viên" },
      { key: "manager", title: "Quản lý / Chuyên gia" },
    ],
    skills: [{ name: "Xem hồ sơ nghề" }],
    tools: [{ label: "Công cụ / chứng chỉ", items: ["Đang cập nhật"] }],
    ai: [["Tác động AI", "Đang cập nhật", "Xem chi tiết trong hồ sơ nghề."]],
    forecast: [["Dự báo", "Xem chi tiết trong hồ sơ nghề."]],
    transitions: [],
    career_life: [
      {
        title: "Môi trường làm việc",
        items: ["Xem hồ sơ nghề"],
      },
    ],
  };
}

export function getCareerCompareData(): CareerCompareItem[] {
  const careersDir = path.join(process.cwd(), "data", "careers");
  const files = readJsonFiles(careersDir);

  const bySlug = new Map<string, CareerCompareItem>();

  files.forEach((filePath) => {
    const slug = slugFromFile(filePath);
    const fieldMap = findCareerInFields(slug);
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as Career;

    const fallback = {
      slug,
      url: normalizeUrl(fieldMap?.career.careerUrl || `/nghe-nghiep/${slug}`),
      field: fieldMap?.field.name || raw.context?.field || "Đang cập nhật",
      fieldUrl: normalizeUrl(fieldMap?.field.url || raw.context?.fieldUrl || ""),
    };

    bySlug.set(slug, toCompareItem(raw, fallback));
  });

  fields.forEach((field) => {
    field.careers.forEach((career) => {
      if (bySlug.has(career.slug)) return;

      const placeholder = createPlaceholderCareer(career.slug, career.title);

      bySlug.set(
        career.slug,
        toCompareItem(placeholder, {
          slug: career.slug,
          url: normalizeUrl(career.careerUrl),
          field: field.name,
          fieldUrl: normalizeUrl(field.url),
        })
      );
    });
  });

  return Array.from(bySlug.values()).sort((a, b) =>
    a.title.localeCompare(b.title, "vi")
  );
}
