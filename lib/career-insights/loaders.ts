import "server-only";

import fs from "node:fs";
import path from "node:path";

import { CAREER_INSIGHTS_CONFIG } from "./config";
import type {
  CareerInsightArticle,
  CareerInsightCategory,
} from "./types";

function walkJsonFiles(directory: string): string[] {
  if (!fs.existsSync(directory)) return [];

  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walkJsonFiles(fullPath);
    return entry.isFile() && entry.name.endsWith(".json") ? [fullPath] : [];
  });
}

function readJson<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
}

export function getCareerInsightCategories(): CareerInsightCategory[] {
  if (!fs.existsSync(CAREER_INSIGHTS_CONFIG.categoriesFile)) return [];
  return readJson<CareerInsightCategory[]>(
    CAREER_INSIGHTS_CONFIG.categoriesFile,
  );
}

export function getAllCareerInsightArticles(options?: {
  includeDrafts?: boolean;
}): CareerInsightArticle[] {
  const includeDrafts = options?.includeDrafts ?? false;

  return walkJsonFiles(CAREER_INSIGHTS_CONFIG.articlesRoot)
    .map((filePath) => readJson<CareerInsightArticle>(filePath))
    .filter((article) =>
      includeDrafts
        ? article.status !== "archived"
        : article.status === "published",
    )
    .sort((a, b) =>
      (b.updatedAt ?? b.publishedAt ?? "").localeCompare(
        a.updatedAt ?? a.publishedAt ?? "",
      ),
    );
}

export function getCareerInsightArticleBySlug(
  slug: string,
): CareerInsightArticle | null {
  return (
    getAllCareerInsightArticles({ includeDrafts: true }).find(
      (article) => article.slug === slug,
    ) ?? null
  );
}

export function getCareerInsightArticlesByCategory(
  category: string,
): CareerInsightArticle[] {
  return getAllCareerInsightArticles().filter(
    (article) => article.category === category,
  );
}
