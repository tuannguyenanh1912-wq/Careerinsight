import path from "node:path";

export const CAREER_INSIGHTS_CONFIG = {
  articlesRoot: path.join(
    process.cwd(),
    "data",
    "career-insights",
    "articles",
  ),
  categoriesFile: path.join(
    process.cwd(),
    "data",
    "career-insights",
    "categories.json",
  ),
  careersRoot: path.join(process.cwd(), "data", "careers"),
  routeBase: "/kien-thuc-nghe-nghiep",
} as const;
