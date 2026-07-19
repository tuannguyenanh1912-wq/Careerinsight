import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Career } from "@/types/career";

const DATA_DIR = path.join(process.cwd(), "data");
const CAREERS_DIR = path.join(DATA_DIR, "careers");
const FIELDS_PATH = path.join(DATA_DIR, "fields.json");

export type CareerData = Career & {
  slug: string;
  kicker?: string;
  postTitle?: string;
};

export type FieldCareer = {
  slug: string;
  title: string;
  careerUrl: string;
};

export type Field = {
  name: string;
  slug: string;
  url: string;
  count: number;
  careers: FieldCareer[];
};

function withDefaults(career: Career, slug: string, field?: Field): CareerData {
  return {
    ...career,
    slug,
    context: career.context || {
      field: field?.name || "",
      fieldUrl: field?.url || (field ? `/linh-vuc/${field.slug}` : ""),
      type: "Hồ sơ nghề nghiệp",
    },
    planUrl: career.planUrl || "/cong-cu/ke-hoach-thang-tien/",
    compareUrl: career.compareUrl || "/cong-cu/so-sanh-nghe/",
    metrics: career.metrics || [],
    profile: career.profile || [],
    path: career.path || [],
    jobs: career.jobs || [],
    skills: career.skills || [],
    tools: career.tools || [],
    ai: career.ai || [],
    transitions: career.transitions || [],
    forecast: career.forecast || [],
    market: career.market || [],
    mistakes: career.mistakes || [],
    faq: career.faq || [],
    schools: career.schools || [],
    career_life: career.career_life || [],
  };
}

export function getAllFields(): Field[] {
  if (!fs.existsSync(FIELDS_PATH)) return [];

  const raw = fs.readFileSync(FIELDS_PATH, "utf8");
  return JSON.parse(raw) as Field[];
}

export function getAllCareerSlugs(): string[] {
  return getAllFields().flatMap((field) =>
    field.careers.map((career) => career.slug)
  );
}

export function getFieldBySlug(slug: string): Field | null {
  return getAllFields().find((field) => field.slug === slug) ?? null;
}

export function getCareerField(slug: string): Field | null {
  return (
    getAllFields().find((field) =>
      field.careers.some((career) => career.slug === slug)
    ) ?? null
  );
}

export function getCareerBySlug(slug: string): CareerData | null {
  const field = getCareerField(slug);
  if (!field) return null;

  const filePath = path.join(CAREERS_DIR, field.slug, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const career = JSON.parse(raw) as Career;

  return withDefaults(career, slug, field);
}

export function getAllCareers(): CareerData[] {
  return getAllCareerSlugs()
    .map((slug) => getCareerBySlug(slug))
    .filter((career): career is CareerData => Boolean(career));
}