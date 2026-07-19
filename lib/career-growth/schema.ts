import type { CareerGrowthData } from "./types";

const SITE_URL = "https://careerinsight.vn";

export function buildCareerGrowthSchema(
  career: CareerGrowthData & { slug?: string }
) {
  const slug = career.slug ?? "";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "CareerInsight.vn",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Kế hoạch thăng tiến",
            item: `${SITE_URL}/cong-cu/ke-hoach-thang-tien`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: career.title,
            item: `${SITE_URL}/cong-cu/ke-hoach-thang-tien/${slug}`,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: `Kế hoạch thăng tiến ${career.title}`,
        applicationCategory: "CareerPlanningApplication",
        operatingSystem: "Web",
        url: `${SITE_URL}/cong-cu/ke-hoach-thang-tien/${slug}`,
      },
      {
        "@type": "Article",
        headline: `Kế hoạch thăng tiến ${career.title}`,
        description: career.lead,
        author: {
          "@type": "Organization",
          name: "CareerInsight.vn",
        },
        publisher: {
          "@type": "Organization",
          name: "CareerInsight.vn",
        },
      },
      career.faq?.length
        ? {
            "@type": "FAQPage",
            mainEntity: career.faq.map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: {
                "@type": "Answer",
                text: answer,
              },
            })),
          }
        : null,
    ].filter(Boolean),
  };
}