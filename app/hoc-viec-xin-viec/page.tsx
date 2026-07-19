import type { Metadata } from "next";
import HubPage from "@/components/hubs/HubPage";
import { jobReadyHub } from "@/components/hubs/hub-data";

const SITE_URL = "https://careerinsight.vn";

export const metadata: Metadata = {
  title: "Học việc & Xin việc | CareerInsight.vn",
  description:
    "Hướng dẫn sinh viên, người mới ra trường và người chuẩn bị đi làm xây dựng kế hoạch xin việc, CV, phỏng vấn và kỹ năng học việc.",
  alternates: {
    canonical: `${SITE_URL}/hoc-viec-xin-viec`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Học việc & Xin việc | CareerInsight.vn",
    description:
      "Chuẩn bị CV, phỏng vấn, kỹ năng học việc và kế hoạch xin việc cho người mới.",
    url: `${SITE_URL}/hoc-viec-xin-viec`,
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Học việc & Xin việc | CareerInsight.vn",
    description:
      "Lộ trình sẵn sàng đi làm cho sinh viên và người mới ra trường.",
  },
};

export default function JobReadyPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: jobReadyHub.title,
      description: jobReadyHub.description,
      url: `${SITE_URL}${jobReadyHub.url}`,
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
          name: jobReadyHub.title,
          item: `${SITE_URL}${jobReadyHub.url}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: jobReadyHub.questions.map((item) => ({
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />

      <HubPage hub={jobReadyHub} />
    </>
  );
}