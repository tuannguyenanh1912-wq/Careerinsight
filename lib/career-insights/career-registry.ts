import "server-only";

import fs from "node:fs";
import path from "node:path";

import { CAREER_INSIGHTS_CONFIG } from "./config";
import type { CareerEntity } from "./types";

type UnknownRecord = Record<string, unknown>;

const NAME_KEYS = [
  "name",
  "title",
  "careerName",
  "jobTitle",
  "displayName",
  "careerTitle",
  "tenNghe",
  "ten",
] as const;

function walkJsonFiles(directory: string): string[] {
  if (!fs.existsSync(directory)) return [];

  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) return walkJsonFiles(fullPath);

    return entry.isFile() && entry.name.endsWith(".json")
      ? [fullPath]
      : [];
  });
}

function firstString(
  object: UnknownRecord,
  keys: readonly string[],
): string | undefined {
  for (const key of keys) {
    const value = object[key];

    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return undefined;
}

function findNestedName(
  value: unknown,
  depth = 0,
): string | undefined {
  if (depth > 3 || !value || typeof value !== "object") {
    return undefined;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findNestedName(item, depth + 1);
      if (found) return found;
    }

    return undefined;
  }

  const record = value as UnknownRecord;
  const direct = firstString(record, NAME_KEYS);
  if (direct) return direct;

  for (const nested of Object.values(record)) {
    const found = findNestedName(nested, depth + 1);
    if (found) return found;
  }

  return undefined;
}

function extractCareerEntity(filePath: string): CareerEntity | null {
  try {
    const raw = JSON.parse(
      fs.readFileSync(filePath, "utf8"),
    ) as UnknownRecord;

    const fileSlug = path.basename(filePath, ".json");
    const slug =
      firstString(raw, ["slug", "careerSlug"]) ?? fileSlug;

    const name =
      firstString(raw, NAME_KEYS) ??
      findNestedName(raw) ??
      slug.replaceAll("-", " ");

    return {
      slug,
      name,
      href: `/nghe-nghiep/${slug}`,
    };
  } catch (error) {
    console.warn(
      `[career-insights] Không đọc được hồ sơ nghề: ${filePath}`,
      error,
    );

    return null;
  }
}

let cachedRegistry: Map<string, CareerEntity> | null = null;

export function getCareerRegistry(): Map<string, CareerEntity> {
  if (cachedRegistry) return cachedRegistry;

  cachedRegistry = new Map(
    walkJsonFiles(CAREER_INSIGHTS_CONFIG.careersRoot)
      .map(extractCareerEntity)
      .filter((career): career is CareerEntity => Boolean(career))
      .map((career) => [career.slug, career]),
  );

  return cachedRegistry;
}

export function getCareerBySlug(
  slug: string,
): CareerEntity | null {
  return getCareerRegistry().get(slug) ?? null;
}

export function getExistingCareers(
  slugs: string[] | undefined,
): CareerEntity[] {
  if (!slugs?.length) return [];

  const registry = getCareerRegistry();
  const seen = new Set<string>();

  return slugs.flatMap((slug) => {
    if (seen.has(slug)) return [];

    const career = registry.get(slug);
    if (!career) return [];

    seen.add(slug);
    return [career];
  });
}
