import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { AiCareerField, AiCareerOption, AiCareerProfile } from "./types";

type RawField = { name: string; slug: string; url?: string; careers?: { slug: string; title: string; careerUrl?: string }[] };
type RawCareer = {
  title?: string; lead?: string; ai?: [string,string,string][];
  ai_future?: { survival?: string[] }; forecast?: [string,string][];
  transitions?: { title:string; url:string; desc:string }[];
  skills?: { name?: string }[]; tools?: { items?: { text?: string }[] }[];
};

const dataRoot = path.join(process.cwd(), "data");
const careersRoot = path.join(dataRoot, "careers");
const readJson = <T,>(filePath: string): T | null => {
  try { return JSON.parse(fs.readFileSync(filePath, "utf8")) as T; } catch { return null; }
};

export function loadAiCareerFields(): AiCareerField[] {
  const raw = readJson<RawField[]>(path.join(dataRoot, "fields.json")) ?? [];
  return raw.map((field) => ({
    name: field.name,
    slug: field.slug,
    url: field.url || `/linh-vuc/${field.slug}`,
    careers: (field.careers ?? []).map((career): AiCareerOption => ({
      slug: career.slug,
      title: career.title,
      careerUrl: career.careerUrl || `/nghe-nghiep/${career.slug}`,
      fieldSlug: field.slug,
      fieldName: field.name,
    })),
  }));
}

function findCareerFile(fieldSlug: string, careerSlug: string) {
  const direct = path.join(careersRoot, fieldSlug, `${careerSlug}.json`);
  if (fs.existsSync(direct)) return direct;
  if (!fs.existsSync(careersRoot)) return null;
  for (const entry of fs.readdirSync(careersRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const candidate = path.join(careersRoot, entry.name, `${careerSlug}.json`);
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

export function loadAiCareerProfile(career: AiCareerOption): AiCareerProfile | undefined {
  const file = findCareerFile(career.fieldSlug, career.slug);
  if (!file) return undefined;
  const raw = readJson<RawCareer>(file);
  if (!raw) return undefined;
  return {
    slug: career.slug,
    title: raw.title || career.title,
    fieldSlug: career.fieldSlug,
    fieldName: career.fieldName,
    careerUrl: career.careerUrl,
    lead: raw.lead,
    ai: raw.ai ?? [],
    survival: raw.ai_future?.survival ?? [],
    forecast: raw.forecast ?? [],
    transitions: raw.transitions ?? [],
    skills: (raw.skills ?? []).map((x) => x.name).filter((x): x is string => Boolean(x)),
    tools: (raw.tools ?? []).flatMap((g) => g.items ?? []).map((x) => x.text).filter((x): x is string => Boolean(x)),
  };
}

export function loadAllAiCareerProfiles() {
  return loadAiCareerFields().flatMap((f) => f.careers).map(loadAiCareerProfile).filter((x): x is AiCareerProfile => Boolean(x));
}

export function findAiCareer(slug: string) {
  const career = loadAiCareerFields().flatMap((f) => f.careers).find((x) => x.slug === slug);
  return career ? { career, profile: loadAiCareerProfile(career) } : null;
}
