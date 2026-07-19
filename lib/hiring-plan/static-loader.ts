import "server-only";

import fs from "node:fs";
import path from "node:path";

export interface CareerPathLevel {
  key?: string;
  title: string;
  income?: string;
  desc?: string;
  insight?: string;
  tasks?: string[];
  skills?: string[];
  next?: string[];
  fdi?: {
    salary?: string;
    english?: string;
    skills?: string;
    discipline?: string;
  };
}

export interface CareerJob {
  key?: string;
  title: string;
  short?: string;
  subtitle?: string;
  role?: string;
  responsibilities?: string[];
  tasks?: string[];
  skills?: string[];
  degree?: string[];
  day?: string[];
  next?: string;
}

export interface CareerProfile {
  slug: string;
  fieldSlug: string;
  context: {
    field: string;
    fieldUrl: string;
    type?: string;
  };
  title: string;
  lead: string;
  planUrl?: string;
  compareUrl?: string;
  metrics?: Array<{ icon?: string; value: string; label: string }>;
  fit?: {
    chips?: Array<[string, string]>;
    scores?: Array<[string, string]>;
    success_traits?: string[];
  };
  profile?: Array<[string, string]>;
  path?: CareerPathLevel[];
  jobs?: CareerJob[];
  skills?: Array<{ name: string; level?: string; percent?: string; url?: string }>;
  tools?: Array<{ label: string; items: Array<{ text: string; url?: string }> }>;
  ai?: Array<[string, string, string]>;
  ai_future?: { survival?: string[] };
  forecast?: Array<[string, string]>;
  transitions?: Array<{ title: string; url: string; desc: string }>;
  market?: Array<[string, string, string]>;
  career_life?: Array<{ title: string; items: string[] }>;
  mistakes?: string[];
  faq?: Array<[string, string]>;
  conclusion?: string;
}

export interface CareerKnowledge {
  version?: number;
  careerSlug: string;
  careerTitle?: string;
  fieldSlug: string;
  status?: "draft" | "review" | "ready" | string;
  positioning?: string;
  employerExpectations?: string[];
  fitSignals?: string[];
  avoidSignals?: string[];
  keySkills?: Array<{
    key?: string;
    title: string;
    summary?: string;
    examples?: string[];
  }>;
  evidence?: Array<{
    title: string;
    whyItMatters?: string;
    strongExample?: string;
    weakExample?: string;
  }>;
  interview?: Array<{
    question: string;
    employerIntent?: string;
    preparationAdvice?: string;
  }>;
  commonFailures?: string[];
  portfolioGuidance?: {
    priority?: string;
    summary?: string;
    recommendedContents?: string[];
  };
  first90DaysFocus?: string[];
  reviewedAt?: string;
}

export interface FieldKnowledge {
  version?: number;
  fieldSlug: string;
  fieldName?: string;
  status?: "draft" | "review" | "ready" | string;
  employerMindset?: string;
  hiringSignals?: string[];
  fitSignals?: string[];
  avoidSignals?: string[];
  coreSkills?: Array<{ title: string; summary?: string; examples?: string[] }>;
  evidencePrinciples?: string[];
  interviewThemes?: Array<{
    question: string;
    employerIntent?: string;
    preparationAdvice?: string;
  }>;
  commonFailures?: string[];
  first90DaysFocus?: string[];
  reviewedAt?: string;
}

export interface StaticHiringCareerData {
  profile: CareerProfile;
  careerKnowledge: CareerKnowledge | null;
  fieldKnowledge: FieldKnowledge | null;
  seoScore: number;
  indexable: boolean;
}

const ROOT = process.cwd();
const CAREERS_ROOT = path.join(ROOT, "data", "careers");
const CAREER_KNOWLEDGE_ROOT = path.join(ROOT, "data", "career-knowledge", "careers");
const FIELD_KNOWLEDGE_ROOT = path.join(ROOT, "data", "career-knowledge", "fields");

function readJson<T>(filePath: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
  } catch {
    return null;
  }
}

function normalizeInternalUrl(url: string | undefined, fallback: string): string {
  const value = url?.trim() || fallback;
  if (value === "/") return value;
  return value.replace(/\/+$/, "");
}

export function listCareerEntries(): Array<{ fieldSlug: string; careerSlug: string }> {
  if (!fs.existsSync(CAREERS_ROOT)) return [];

  return fs
    .readdirSync(CAREERS_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((fieldEntry) => {
      const fieldDir = path.join(CAREERS_ROOT, fieldEntry.name);
      return fs
        .readdirSync(fieldDir, { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
        .map((entry) => ({
          fieldSlug: fieldEntry.name,
          careerSlug: entry.name.replace(/\.json$/, ""),
        }));
    });
}

export function listCareerSlugs(): string[] {
  return listCareerEntries().map((item) => item.careerSlug);
}

export function loadStaticHiringCareer(careerSlug: string): StaticHiringCareerData | null {
  const entry = listCareerEntries().find((item) => item.careerSlug === careerSlug);
  if (!entry) return null;

  const profilePath = path.join(CAREERS_ROOT, entry.fieldSlug, `${careerSlug}.json`);
  const rawProfile = readJson<Omit<CareerProfile, "slug" | "fieldSlug">>(profilePath);
  if (!rawProfile) return null;

  const profile: CareerProfile = {
    ...rawProfile,
    slug: careerSlug,
    fieldSlug: entry.fieldSlug,
    context: {
      ...rawProfile.context,
      fieldUrl: normalizeInternalUrl(
        rawProfile.context?.fieldUrl,
        `/linh-vuc/${entry.fieldSlug}`,
      ),
    },
    planUrl: normalizeInternalUrl(rawProfile.planUrl, "/cong-cu/ke-hoach-thang-tien"),
    compareUrl: normalizeInternalUrl(rawProfile.compareUrl, "/cong-cu/so-sanh-nghe"),
  };

  const careerKnowledge = readJson<CareerKnowledge>(
    path.join(CAREER_KNOWLEDGE_ROOT, `${careerSlug}.json`),
  );
  const fieldKnowledge = readJson<FieldKnowledge>(
    path.join(FIELD_KNOWLEDGE_ROOT, `${entry.fieldSlug}.json`),
  );

  const seoScore = scoreStaticHiringCareer(profile, careerKnowledge, fieldKnowledge);

  return {
    profile,
    careerKnowledge,
    fieldKnowledge,
    seoScore,
    indexable: seoScore >= 70,
  };
}

export function scoreStaticHiringCareer(
  profile: CareerProfile,
  careerKnowledge: CareerKnowledge | null,
  fieldKnowledge: FieldKnowledge | null,
): number {
  let score = 0;
  if (profile.lead?.length >= 180) score += 12;
  if ((profile.path?.length ?? 0) >= 3) score += 14;
  if ((profile.jobs?.length ?? 0) >= 2) score += 12;
  if ((profile.skills?.length ?? 0) >= 4) score += 10;
  if ((profile.tools?.length ?? 0) >= 2) score += 8;
  if ((profile.mistakes?.length ?? 0) >= 4) score += 8;
  if ((profile.faq?.length ?? 0) >= 4) score += 8;
  if ((careerKnowledge?.keySkills?.length ?? 0) >= 3) score += 8;
  if ((careerKnowledge?.interview?.length ?? 0) >= 3) score += 8;
  if ((careerKnowledge?.fitSignals?.length ?? 0) >= 3) score += 5;
  if ((fieldKnowledge?.hiringSignals?.length ?? 0) >= 3) score += 5;
  if (careerKnowledge?.status === "ready") score += 2;
  return Math.min(100, score);
}

const DEFAULT_PILOT_SLUGS = [
  "3d-design",
  "account-management",
  "data-analyst",
  "lap-trinh-phan-mem",
  "digital-marketing",
  "ke-toan-doanh-nghiep",
  "business-development",
  "tuyen-dung-talent-acquisition",
  "ky-su-co-khi",
  "logistics",
];

export function getStaticHiringSlugs(): string[] {
  const allSlugs = listCareerSlugs();
  const mode = process.env.HIRING_PLAN_STATIC_MODE ?? "pilot";
  const configured = (process.env.HIRING_PLAN_STATIC_SLUGS ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (mode === "all") {
    return allSlugs.filter((slug) => loadStaticHiringCareer(slug)?.indexable);
  }

  const pilot = configured.length ? configured : DEFAULT_PILOT_SLUGS;
  return pilot.filter(
    (slug) => allSlugs.includes(slug) && loadStaticHiringCareer(slug)?.indexable,
  );
}

export function uniqueStrings(items: Array<string | undefined | null>): string[] {
  return [...new Set(items.map((item) => item?.trim()).filter(Boolean) as string[])];
}
