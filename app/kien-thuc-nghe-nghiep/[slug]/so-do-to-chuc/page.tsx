import type { Metadata } from "next";
import { notFound } from "next/navigation";

import OrganizationChartViewer from "@/components/career-insights/OrganizationChartViewer";
import { getCareerBySlug } from "@/lib/career-insights/career-registry";
import {
  getAllCareerInsightArticles,
  getCareerInsightArticleBySlug,
} from "@/lib/career-insights/loaders";
import type { CareerInsightSection } from "@/lib/career-insights/types";

type PageProps = {
  params: Promise<{ slug: string }>;
};

type OrganizationChartSection = Extract<
  CareerInsightSection,
  { type: "organization-chart" }
>;

function getOrganizationChart(slug: string): {
  article: NonNullable<ReturnType<typeof getCareerInsightArticleBySlug>>;
  section: OrganizationChartSection;
} | null {
  const article = getCareerInsightArticleBySlug(slug);
  if (!article || article.status !== "published") return null;

  const section = article.sections.find(
    (item): item is OrganizationChartSection =>
      item.type === "organization-chart",
  );

  return section ? { article, section } : null;
}

export function generateStaticParams() {
  return getAllCareerInsightArticles()
    .filter(
      (article) =>
        article.status === "published" &&
        article.sections.some((section) => section.type === "organization-chart"),
    )
    .map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = getOrganizationChart(slug);
  if (!result) return {};

  return {
    title: `Sơ đồ tổ chức: ${result.article.title}`,
    description: `Xem sơ đồ tổ chức đầy đủ của bài ${result.article.title}.`,
    robots: { index: false, follow: true },
  };
}

export default async function OrganizationChartPage({ params }: PageProps) {
  const { slug } = await params;
  const result = getOrganizationChart(slug);
  if (!result) notFound();

  const { article, section } = result;
  const validNodeIds = new Set(section.nodes.map((node) => node.id));
  const nodes = section.nodes.map((node) => {
    const career = node.careerSlug ? getCareerBySlug(node.careerSlug) : null;

    return {
      ...node,
      parent:
        node.parent && validNodeIds.has(node.parent)
          ? node.parent
          : undefined,
      href: career?.href,
    };
  });

  return (
    <OrganizationChartViewer
      articleTitle={article.title}
      articleHref={`/kien-thuc-nghe-nghiep/${article.slug}`}
      heading={section.heading}
      description={section.description}
      nodes={nodes}
    />
  );
}
