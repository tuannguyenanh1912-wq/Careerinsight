import type { Metadata } from "next";
import { SITE_LOCALE, SITE_NAME, SITE_URL } from "@/lib/seo/constants";
import type { GuideData } from "./types";
import { getGuideUrl } from "./urls";

export function buildGuideMetadata(guide: GuideData): Metadata {
  const pageUrl = getGuideUrl(guide, SITE_URL);
  const imageUrl = guide.heroImage
    ? new URL(guide.heroImage, SITE_URL).toString()
    : `${pageUrl}/opengraph-image`;

  return {
    title: guide.seo.title,
    description: guide.seo.description,
    keywords: guide.seo.keywords,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: guide.eyebrow,
    alternates: { canonical: pageUrl },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: guide.seo.title,
      description: guide.seo.openGraphDescription,
      url: pageUrl,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      section: guide.eyebrow,
      tags: guide.seo.keywords,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: guide.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.seo.title,
      description: guide.seo.twitterDescription,
      images: [imageUrl],
    },
  };
}
