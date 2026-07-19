import type { Metadata } from "next";
import fieldsData from "@/data/fields.json";
import CareersIndexClient from "@/components/career/CareersIndexClient";

const SITE_URL = "https://careerinsight.vn";

const fields = fieldsData;

const totalCareers = fields.reduce(
  (sum, field) => sum + field.careers.length,
  0
);

export const metadata: Metadata = {
  title: "Nghề nghiệp | Thư viện nghề CareerInsight.vn",
  description:
    "Khám phá thư viện nghề nghiệp CareerInsight.vn theo lĩnh vực, vị trí việc làm, lộ trình phát triển và định hướng nghề nghiệp.",
  alternates: {
    canonical: `${SITE_URL}/nghe-nghiep`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Nghề nghiệp | CareerInsight.vn",
    description:
      "Danh sách nghề nghiệp theo lĩnh vực, giúp bạn khám phá nghề phù hợp và hiểu lộ trình phát triển.",
    url: `${SITE_URL}/nghe-nghiep`,
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nghề nghiệp | CareerInsight.vn",
    description:
      "Khám phá thư viện nghề nghiệp theo lĩnh vực tại CareerInsight.vn.",
  },
};

export default function CareersIndexPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Nghề nghiệp",
      description: "Thư viện nghề nghiệp theo lĩnh vực trên CareerInsight.vn.",
      url: `${SITE_URL}/nghe-nghiep`,
      inLanguage: "vi-VN",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: totalCareers,
        itemListElement: fields.flatMap((field) =>
          field.careers.map((career, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: career.title,
            url: `${SITE_URL}${career.careerUrl}`,
          }))
        ),
      },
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
          name: "Nghề nghiệp",
          item: `${SITE_URL}/nghe-nghiep`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "CareerInsight.vn có bao nhiêu nghề?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `CareerInsight.vn hiện có ${totalCareers} nghề trong thư viện.`,
          },
        },
        {
          "@type": "Question",
          name: "Có thể xem nghề theo lĩnh vực không?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Có. Thư viện nghề được nhóm theo ${fields.length} lĩnh vực nghề nghiệp chính.`,
          },
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <CareersIndexClient fields={fields} />
    </>
  );
}