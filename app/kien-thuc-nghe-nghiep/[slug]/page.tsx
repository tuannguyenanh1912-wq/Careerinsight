import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CareerInsightArticlePage from "@/components/career-insights/ArticlePage";
import {
  getAllCareerInsightArticles,
  getCareerInsightArticleBySlug,
  getCareerInsightCategories,
} from "@/lib/career-insights/loaders";
import { buildCareerInsightMetadata } from "@/lib/career-insights/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllCareerInsightArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getCareerInsightArticleBySlug(slug);

  if (!article || article.status !== "published") return {};
  return buildCareerInsightMetadata(article);
}

export default async function CareerKnowledgeArticlePage({
  params,
}: PageProps) {
  const { slug } = await params;
  const article = getCareerInsightArticleBySlug(slug);

  if (!article || article.status !== "published") notFound();

  const categories = getCareerInsightCategories();
  const articles = getAllCareerInsightArticles().filter(
    (item) => item.status === "published",
  );
  const category = categories.find(
    (item) => item.slug === article.category,
  );

  return (
    <CareerInsightArticlePage
      article={article}
      category={category}
      categories={categories}
      articles={articles}
    />
  );
}
