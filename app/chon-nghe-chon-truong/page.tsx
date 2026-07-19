import type { Metadata } from "next";
import HubPage from "@/components/hubs/HubPage";
import { chooseCareerHub } from "@/components/hubs/hub-data";

const SITE_URL = "https://careerinsight.vn";

export const metadata: Metadata = {
  title: "Chọn nghề & Chọn trường | CareerInsight.vn",
  description:
    "Bắt đầu định hướng nghề nghiệp từ việc hiểu bản thân, khám phá nghề phù hợp, chọn ngành học và chọn trường phù hợp.",
  alternates: {
    canonical: `${SITE_URL}/chon-nghe-chon-truong`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Chọn nghề & Chọn trường | CareerInsight.vn",
    description:
      "Lộ trình chọn nghề, chọn ngành, chọn trường dựa trên dữ liệu nghề nghiệp và mức độ phù hợp cá nhân.",
    url: `${SITE_URL}/chon-nghe-chon-truong`,
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chọn nghề & Chọn trường | CareerInsight.vn",
    description:
      "Định hướng nghề nghiệp, chọn ngành học và chọn trường phù hợp.",
  },
};

export default function ChooseCareerSchoolPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: chooseCareerHub.title,
      description: chooseCareerHub.description,
      url: `${SITE_URL}${chooseCareerHub.url}`,
      inLanguage: "vi-VN",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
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
          name: chooseCareerHub.title,
          item: `${SITE_URL}${chooseCareerHub.url}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: chooseCareerHub.questions.map((item) => ({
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
      <HubPage hub={chooseCareerHub} />
    </>
  );
}