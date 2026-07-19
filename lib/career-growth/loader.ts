import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import type { CareerGrowthData, GrowthYearsCompact } from "./types";

async function findCareerFile(dir: string, slug: string): Promise<string | null> {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isFile() && entry.name === `${slug}.json`) return fullPath;

    if (entry.isDirectory()) {
      const found = await findCareerFile(fullPath, slug);
      if (found) return found;
    }
  }

  return null;
}

export async function getAllCareerGrowthSlugs(): Promise<string[]> {
  const careersRoot = path.join(/* turbopackIgnore: true */ process.cwd(), "data", "careers");
  const slugs: string[] = [];

  async function walk(dir: string) {
    const entries = await readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) await walk(fullPath);

      if (entry.isFile() && entry.name.endsWith(".json")) {
        slugs.push(entry.name.replace(".json", ""));
      }
    }
  }

  await walk(careersRoot);
  return slugs;
}

export async function getCareerGrowthData(slug: string) {
  const careerFile = await findCareerFile(
    path.join(/* turbopackIgnore: true */ process.cwd(), "data", "careers"),
    slug
  );

  if (!careerFile) return null;

  const [careerRaw, yearsRaw] = await Promise.all([
    readFile(careerFile, "utf8"),
    readFile(
      path.join(
        /* turbopackIgnore: true */ process.cwd(),
        "data",
        "growth",
        "growth-years-compact.json"
      ),
      "utf8"
    ),
  ]);

  const career = JSON.parse(careerRaw) as CareerGrowthData;
  const years = JSON.parse(yearsRaw) as GrowthYearsCompact;

  const careerYears = years.careers.find((item) => item.career === slug);
  const yearMap = new Map(
    careerYears?.path.map((item) => [item.key, item.years]) ?? []
  );

  return {
    ...career,
    slug,
    path: career.path.map((item) => ({
      ...item,
      years: item.years ?? yearMap.get(item.key),
    })),
  };
}