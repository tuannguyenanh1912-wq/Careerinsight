import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import type {
  CareerGrowthData,
  GrowthYearsCompact,
} from "./types";

const CAREERS_ROOT = path.join(
  /* turbopackIgnore: true */
  process.cwd(),
  "data",
  "careers",
);

const GROWTH_YEARS_PATH = path.join(
  /* turbopackIgnore: true */
  process.cwd(),
  "data",
  "growth",
  "growth-years-compact.json",
);

let careerFileIndexPromise: Promise<Map<string, string>> | null =
  null;

let growthYearsPromise: Promise<GrowthYearsCompact> | null =
  null;

async function buildCareerFileIndex(): Promise<
  Map<string, string>
> {
  if (careerFileIndexPromise) {
    return careerFileIndexPromise;
  }

  careerFileIndexPromise = (async () => {
    const index = new Map<string, string>();

    async function walk(dir: string): Promise<void> {
      const entries = await readdir(dir, {
        withFileTypes: true,
      });

      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);

        if (entry.isDirectory()) {
          await walk(fullPath);
          continue;
        }

        if (
          !entry.isFile() ||
          !entry.name.endsWith(".json")
        ) {
          continue;
        }

        const slug = path.basename(
          entry.name,
          ".json",
        );

        index.set(slug, fullPath);
      }
    }

    await walk(CAREERS_ROOT);

    return index;
  })();

  return careerFileIndexPromise;
}

async function findCareerFile(
  slug: string,
): Promise<string | null> {
  const index = await buildCareerFileIndex();

  return index.get(slug) ?? null;
}

async function loadGrowthYears(): Promise<GrowthYearsCompact> {
  if (growthYearsPromise) {
    return growthYearsPromise;
  }

  growthYearsPromise = readFile(
    GROWTH_YEARS_PATH,
    "utf8",
  ).then(
    (raw) => JSON.parse(raw) as GrowthYearsCompact,
  );

  return growthYearsPromise;
}

export async function getAllCareerGrowthSlugs(): Promise<
  string[]
> {
  const index = await buildCareerFileIndex();

  return [...index.keys()];
}

export async function getCareerGrowthData(
  slug: string,
): Promise<
  (CareerGrowthData & { slug: string }) | null
> {
  const careerFile = await findCareerFile(slug);

  if (!careerFile) {
    return null;
  }

  const [careerRaw, years] = await Promise.all([
    readFile(careerFile, "utf8"),
    loadGrowthYears(),
  ]);

  const career = JSON.parse(
    careerRaw,
  ) as CareerGrowthData;

  const careerYears = years.careers.find(
    (item) => item.career === slug,
  );

  const yearMap = new Map(
    careerYears?.path.map((item) => [
      item.key,
      item.years,
    ]) ?? [],
  );

  return {
    ...career,
    slug,
    path: career.path.map((item) => ({
      ...item,
      years:
        item.years ??
        yearMap.get(item.key),
    })),
  };
}