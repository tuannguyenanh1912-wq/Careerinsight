import type { Metadata } from "next";
import HubPage from "@/components/hubs/HubPage";
import { careerAiHub } from "@/components/hubs/hub-data";

const SITE_URL = "https://careerinsight.vn";

export const metadata: Metadata = {
  title: "Nghề nghiệp & AI | CareerInsight.vn",
  description:
    "Hiểu AI đang ảnh hưởng đến nghề nghiệp như thế nào, phần việc nào dễ tự động hóa và kỹ năng nào cần nâng cấp để thích nghi.",
  alternates: {
    canonical: `${SITE_URL}/nghe-nghiep-va-ai`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Nghề nghiệp & AI | CareerInsight.vn",
    description:
      "Đánh giá tác động của AI theo nghề, kỹ năng AI cho công việc và tương lai nghề nghiệp.",
    url: `${SITE_URL}/nghe-nghiep-va-ai`,
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nghề nghiệp & AI | CareerInsight.vn",
    description:
      "Hiểu AI ảnh hưởng đến nghề của bạn và cách nâng cấp kỹ năng để thích nghi.",
  },
};

export default function CareerAiPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: careerAiHub.title,
      description: careerAiHub.description,
      url: `${SITE_URL}${careerAiHub.url}`,
      inLanguage: "vi-VN",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: careerAiHub.title,
          item: `${SITE_URL}${careerAiHub.url}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: careerAiHub.questions.map((item) => ({
        "@type": "Question",
        name: item.title,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.description,
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <HubPage hub={careerAiHub} />
    </>
  );
}