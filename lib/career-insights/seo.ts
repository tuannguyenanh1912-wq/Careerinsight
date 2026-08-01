import type { Metadata } from "next";

import { CAREER_INSIGHTS_CONFIG } from "./config";
import type { CareerInsightArticle } from "./types";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://careerinsight.vn";

export function buildCareerInsightMetadata(
  article: CareerInsightArticle,
): Metadata {
  const canonical = `${SITE_URL}${CAREER_INSIGHTS_CONFIG.routeBase}/${article.slug}`;
  const title = article.seo?.title?.trim() || article.title;
  const description =
    article.seo?.description?.trim() || article.summary;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title,
      description,
      siteName: "CareerInsight.vn",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildCareerInsightJsonLd(
  article: CareerInsightArticle,
) {
  const url = `${SITE_URL}${CAREER_INSIGHTS_CONFIG.routeBase}/${article.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    mainEntityOfPage: url,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: "CareerInsight.vn",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "CareerInsight.vn",
      url: SITE_URL,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Kiến thức nghề nghiệp",
        item: `${SITE_URL}${CAREER_INSIGHTS_CONFIG.routeBase}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: article.title,
        item: url,
      },
    ],
  };

  const faqSchema =
    article.faq?.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return [articleSchema, breadcrumbSchema, faqSchema].filter(Boolean);
}
