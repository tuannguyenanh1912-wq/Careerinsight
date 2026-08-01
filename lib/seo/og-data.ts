import { promises as fs } from "node:fs";
import path from "node:path";

type CareerOgData = {
  name: string;
  description: string;
  field?: string;
};

type FieldOgData = {
  name: string;
  description: string;
};

function humanizeSlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

async function findJsonRecursively(
  directory: string,
  filename: string,
): Promise<string | null> {
  const entries = await fs.readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      const found = await findJsonRecursively(entryPath, filename);
      if (found) return found;
    } else if (entry.isFile() && entry.name === filename) {
      return entryPath;
    }
  }

  return null;
}

function firstString(
  value: unknown,
  candidates: string[],
  fallback = "",
): string {
  if (!value || typeof value !== "object") return fallback;

  const record = value as Record<string, unknown>;

  for (const candidate of candidates) {
    const item = record[candidate];
    if (typeof item === "string" && item.trim()) return item.trim();
  }

  return fallback;
}

export async function getCareerOgData(slug: string): Promise<CareerOgData> {
  const careersRoot = path.join(
    /* turbopackIgnore: true */ process.cwd(),
    "data",
    "careers",
  );

  try {
    const filePath = await findJsonRecursively(careersRoot, `${slug}.json`);

    if (!filePath) {
      return {
        name: humanizeSlug(slug),
        description: "Lộ trình, kỹ năng, thu nhập và tác động của AI.",
      };
    }

    const raw = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(raw) as unknown;

    return {
      name: firstString(data, ["name", "title", "careerName"], humanizeSlug(slug)),
      description: firstString(
        data,
        ["summary", "description", "shortDescription", "overview"],
        "Lộ trình, kỹ năng, thu nhập và tác động của AI.",
      ),
      field: firstString(data, ["field", "fieldName", "category"]),
    };
  } catch {
    return {
      name: humanizeSlug(slug),
      description: "Lộ trình, kỹ năng, thu nhập và tác động của AI.",
    };
  }
}

export async function getFieldOgData(slug: string): Promise<FieldOgData> {
  const candidates = [
    path.join(
      /* turbopackIgnore: true */ process.cwd(),
      "data",
      "career-knowledge",
      "fields",
      `${slug}.json`,
    ),
    path.join(
      /* turbopackIgnore: true */ process.cwd(),
      "data",
      "fields",
      `${slug}.json`,
    ),
  ];

  for (const filePath of candidates) {
    try {
      const raw = await fs.readFile(filePath, "utf8");
      const data = JSON.parse(raw) as unknown;

      return {
        name: firstString(data, ["name", "title", "fieldName"], humanizeSlug(slug)),
        description: firstString(
          data,
          ["summary", "description", "shortDescription", "overview"],
          "Khám phá các nghề, cơ hội và lộ trình phát triển trong lĩnh vực này.",
        ),
      };
    } catch {
      // Try the next candidate.
    }
  }

  return {
    name: humanizeSlug(slug),
    description:
      "Khám phá các nghề, cơ hội và lộ trình phát triển trong lĩnh vực này.",
  };
}

const GUIDE_TITLES: Record<string, string> = {
  "cv-cho-nguoi-moi": "CV cho người mới: Cách viết để tăng cơ hội được gọi phỏng vấn",
  "chuan-bi-phong-van": "Chuẩn bị phỏng vấn: Những việc cần làm trước ngày gặp nhà tuyển dụng",
  "tang-luong-thuong-luong": "Tăng lương và thương lượng: Chuẩn bị dữ liệu trước khi đề xuất",
  "chuyen-vi-tri-chuyen-cong-ty": "Chuyển vị trí hay chuyển công ty: Cách đánh giá lựa chọn phù hợp",
  "ky-nang-chuyen-doi-nghe-nghiep": "Kỹ năng chuyển đổi nghề nghiệp: Chuẩn bị trước khi bắt đầu",
  "hoc-lai-de-chuyen-nghe": "Học lại để chuyển nghề: Chọn kỹ năng và lộ trình thực tế",
  "onboarding-nhan-su-moi": "Onboarding nhân sự mới: Quy trình giúp người mới bắt nhịp nhanh",
  "danh-gia-hieu-suat-nhan-su": "Đánh giá hiệu suất nhân sự: Tiêu chí rõ ràng và công bằng",
  "ky-nang-ai-cho-cong-viec": "Kỹ năng AI cho công việc: Năng lực cần có để làm việc hiệu quả hơn",
  "ung-dung-ai-trong-quy-trinh-lam-viec": "Ứng dụng AI trong quy trình làm việc",
  "tuong-lai-nghe-nghiep-trong-ky-nguyen-ai":
    "Tương lai nghề nghiệp trong kỷ nguyên AI",
};

export function getGuideTitle(slug: string) {
  return GUIDE_TITLES[slug] ?? humanizeSlug(slug);
}
