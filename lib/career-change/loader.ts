import "server-only";

import fs from "node:fs";
import path from "node:path";
import fieldsJson from "@/data/fields.json";
import { FIELD_FAMILIES } from "./constants";
import { uniqueText } from "./normalize";
import type { CareerChangeCatalog, CareerChangeCareer, CareerFamily } from "./types";

type FieldSource = {
  name: string;
  slug: string;
  url: string;
  careers: Array<{ slug: string; title: string; careerUrl: string }>;
};

type CareerSource = {
  skills?: Array<{ name?: string }>;
  tools?: Array<{ label?: string; items?: Array<{ text?: string }> }>;
  transitions?: Array<{ title?: string; url?: string }>;
  mistakes?: string[];
};

const FALLBACK_SKILLS = ["Giao tiếp", "Giải quyết vấn đề", "Quản lý công việc", "Khả năng học", "Làm việc nhóm"];
const FALLBACK_TOOLS = ["Excel", "Google Workspace", "Email", "Công cụ chuyên môn", "Phần mềm quản lý công việc"];

function walkJsonFiles(directory: string): string[] {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walkJsonFiles(fullPath);
    return entry.isFile() && entry.name.endsWith(".json") ? [fullPath] : [];
  });
}

function loadProfiles(): Map<string, CareerSource> {
  const result = new Map<string, CareerSource>();
  const root = path.join(process.cwd(), "data", "careers");
  for (const filePath of walkJsonFiles(root)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf8")) as CareerSource;
      result.set(path.basename(filePath, ".json"), parsed);
    } catch (error) {
      console.warn(`[career-change] Không thể đọc ${filePath}`, error);
    }
  }
  return result;
}

export function getCareerChangeCatalog(): CareerChangeCatalog {
  const profiles = loadProfiles();
  return (fieldsJson as FieldSource[]).map((field) => {
    const family = FIELD_FAMILIES[field.slug] ?? ("business" as CareerFamily);
    return {
      slug: field.slug,
      name: field.name,
      url: field.url,
      family,
      careers: field.careers.map((career): CareerChangeCareer => {
        const profile = profiles.get(career.slug);
        const skills = uniqueText(profile?.skills?.map((item) => item.name) ?? []);
        const allTools = profile?.tools ?? [];
        const software = allTools
          .filter((group) => /phần mềm|công cụ/i.test(group.label ?? ""))
          .flatMap((group) => group.items?.map((item) => item.text) ?? []);
        const certificates = allTools
          .filter((group) => /chứng chỉ/i.test(group.label ?? ""))
          .flatMap((group) => group.items?.map((item) => item.text) ?? []);
        return {
          slug: career.slug,
          title: career.title,
          url: career.careerUrl,
          fieldSlug: field.slug,
          fieldName: field.name,
          family,
          skills: skills.length ? skills.slice(0, 10) : FALLBACK_SKILLS,
          tools: uniqueText(software).length ? uniqueText(software).slice(0, 10) : FALLBACK_TOOLS,
          certificates: uniqueText(certificates).slice(0, 6),
          transitions: (profile?.transitions ?? [])
            .filter((item): item is { title: string; url: string } => Boolean(item.title && item.url))
            .slice(0, 5),
          mistakes: uniqueText(profile?.mistakes ?? []).slice(0, 5),
        };
      }),
    };
  });
}
