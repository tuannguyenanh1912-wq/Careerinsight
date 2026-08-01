import { getAllCareerInsightArticles } from "@/lib/career-insights/loaders";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://careerinsight.vn";

export const careerInsightUrls = getAllCareerInsightArticles().map(
  (article) => ({
    url: `${SITE_URL}/kien-thuc-nghe-nghiep/${article.slug}`,
    lastModified:
      article.updatedAt ??
      article.publishedAt ??
      new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.72,
  }),
);

// Gộp careerInsightUrls vào mảng URL sitemap hiện có.
