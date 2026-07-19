import {
  SITE_IDS,
  SITE_LANGUAGE,
  SITE_LOGO_URL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/constants";
import type { GuideData } from "./types";
import { GUIDE_HUBS } from "./types";
import { getGuideUrl, getHubPath } from "./urls";

function compact<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

export function buildGuideJsonLd(guide: GuideData) {
  const pageUrl = getGuideUrl(guide, SITE_URL);
  const hub = GUIDE_HUBS[guide.hubSlug];
  const hubUrl = `${SITE_URL}${getHubPath(guide.hubSlug)}`;
  const imageUrl = guide.heroImage
    ? new URL(guide.heroImage, SITE_URL).toString()
    : `${pageUrl}/opengraph-image`;

  const entityNodes = (guide.entities ?? []).map((entity) => ({
    "@type": entity.type ?? "Thing",
    name: entity.name,
    alternateName: entity.alternateName,
    sameAs: entity.sameAs,
  }));

  return compact({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": SITE_IDS.organization,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: SITE_LOGO_URL,
        },
      },
      {
        "@type": "WebSite",
        "@id": SITE_IDS.website,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { "@id": SITE_IDS.organization },
        inLanguage: SITE_LANGUAGE,
      },
      {
        "@type": "ImageObject",
        "@id": `${pageUrl}#primaryimage`,
        url: imageUrl,
        contentUrl: imageUrl,
        width: 1200,
        height: 630,
        caption: guide.title,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Trang chủ",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: hub.title,
            item: hubUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.seo.title,
        description: guide.seo.description,
        isPartOf: { "@id": SITE_IDS.website },
        about: entityNodes,
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        primaryImageOfPage: { "@id": `${pageUrl}#primaryimage` },
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        inLanguage: SITE_LANGUAGE,
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: guide.title,
        description: guide.description,
        image: { "@id": `${pageUrl}#primaryimage` },
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        isPartOf: {
          "@type": "CollectionPage",
          "@id": `${hubUrl}#webpage`,
          name: hub.title,
          description: hub.description,
          url: hubUrl,
        },
        author: { "@id": SITE_IDS.organization },
        publisher: { "@id": SITE_IDS.organization },
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        articleSection: hub.title,
        keywords: guide.seo.keywords.join(", "),
        about: entityNodes,
        timeRequired: `PT${guide.readingMinutes}M`,
        inLanguage: SITE_LANGUAGE,
      },
      ...(guide.faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: guide.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.title,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.description,
                },
              })),
            },
          ]
        : []),
    ],
  });
}
