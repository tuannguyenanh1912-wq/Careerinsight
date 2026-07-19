import type { Metadata } from "next";
import HubPage from "@/components/hubs/HubPage";
import { careerChangeHub } from "@/components/hubs/hub-data";

const SITE_URL = "https://careerinsight.vn";

export const metadata: Metadata = {
  title: "Chuyển nghề & Làm lại | CareerInsight.vn",
  description:
    "Lập kế hoạch chuyển nghề, đánh giá kỹ năng có thể chuyển tiếp, rủi ro tài chính và hướng học lại phù hợp.",
  alternates: {
    canonical: `${SITE_URL}/chuyen-nghe`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Chuyển nghề & Làm lại | CareerInsight.vn",
    description:
      "Hướng dẫn đánh giá nghề hiện tại, chọn nghề mới và lập kế hoạch chuyển nghề thực tế.",
    url: `${SITE_URL}/chuyen-nghe`,
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chuyển nghề & Làm lại | CareerInsight.vn",
    description: "Lập kế hoạch chuyển nghề và làm lại một cách thực tế.",
  },
};

export default function CareerChangePage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: careerChangeHub.title,
      description: careerChangeHub.description,
      url: `${SITE_URL}${careerChangeHub.url}`,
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
          name: careerChangeHub.title,
          item: `${SITE_URL}${careerChangeHub.url}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: careerChangeHub.questions.map((item) => ({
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
      <HubPage hub={careerChangeHub} />
    </>
  );
}