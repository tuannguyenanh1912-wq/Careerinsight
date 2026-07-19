import type { Metadata } from "next";
import HubPage from "@/components/hubs/HubPage";
import { bossHrHub } from "@/components/hubs/hub-data";

const SITE_URL = "https://careerinsight.vn";

export const metadata: Metadata = {
  title: "Sếp & HR | CareerInsight.vn",
  description:
    "Nội dung và công cụ hỗ trợ sếp, HR, trưởng nhóm và doanh nghiệp nhỏ trong tuyển dụng, onboarding, đánh giá hiệu suất và giữ người.",
  alternates: {
    canonical: `${SITE_URL}/sep-va-hr`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Sếp & HR | CareerInsight.vn",
    description:
      "Tuyển đúng người, giao việc rõ ràng, đánh giá công bằng và giữ người phù hợp.",
    url: `${SITE_URL}/sep-va-hr`,
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sếp & HR | CareerInsight.vn",
    description:
      "Công cụ và nội dung cho tuyển dụng, quản lý nhân sự và phát triển đội ngũ.",
  },
};

export default function BossHrPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: bossHrHub.title,
      description: bossHrHub.description,
      url: `${SITE_URL}${bossHrHub.url}`,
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
          name: bossHrHub.title,
          item: `${SITE_URL}${bossHrHub.url}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: bossHrHub.questions.map((item) => ({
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
      <HubPage hub={bossHrHub} />
    </>
  );
}