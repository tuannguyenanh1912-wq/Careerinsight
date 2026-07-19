import type { Metadata } from "next";
import HubPage from "@/components/hubs/HubPage";
import { careerGrowthHub } from "@/components/hubs/hub-data";

const SITE_URL = "https://careerinsight.vn";

export const metadata: Metadata = {
  title: "Phát triển & Thăng tiến | CareerInsight.vn",
  description:
    "Lập kế hoạch phát triển nghề nghiệp, thăng tiến, tăng thu nhập, nâng cấp kỹ năng và chọn hướng đi tiếp theo trong sự nghiệp.",
  alternates: {
    canonical: `${SITE_URL}/phat-trien-nghe-nghiep`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Phát triển & Thăng tiến | CareerInsight.vn",
    description:
      "Công cụ và nội dung hỗ trợ người đi làm phát triển năng lực, tăng thu nhập và thăng tiến.",
    url: `${SITE_URL}/phat-trien-nghe-nghiep`,
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Phát triển & Thăng tiến | CareerInsight.vn",
    description:
      "Lộ trình phát triển nghề nghiệp và kế hoạch thăng tiến cá nhân.",
  },
};

export default function CareerGrowthPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: careerGrowthHub.title,
      description: careerGrowthHub.description,
      url: `${SITE_URL}${careerGrowthHub.url}`,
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
          name: careerGrowthHub.title,
          item: `${SITE_URL}${careerGrowthHub.url}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: careerGrowthHub.questions.map((item) => ({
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
      <HubPage hub={careerGrowthHub} />
    </>
  );
}