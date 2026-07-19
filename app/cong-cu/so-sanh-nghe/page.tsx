import type { Metadata } from "next";
import CareerCompareTool from "@/components/tools/CareerCompareTool";
import { getCareerCompareData } from "@/lib/career-compare-data";

const SITE_URL = "https://careerinsight.vn";

export const metadata: Metadata = {
  title: "So sánh nghề | Công cụ nghề nghiệp CareerInsight.vn",
  description:
    "So sánh hai nghề theo lĩnh vực, vị trí việc làm, lộ trình thăng tiến, kỹ năng, công cụ, tác động AI và hướng chuyển ngang.",
  alternates: { canonical: `${SITE_URL}/cong-cu/so-sanh-nghe` },
  robots: { index: true, follow: true },
  openGraph: {
    title: "So sánh nghề | CareerInsight.vn",
    description:
      "Đặt hai nghề cạnh nhau để so sánh điểm giống, điểm khác, lộ trình phát triển và tác động của AI.",
    url: `${SITE_URL}/cong-cu/so-sanh-nghe`,
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "So sánh nghề | CareerInsight.vn",
    description:
      "So sánh hai nghề theo dữ liệu nghề nghiệp, kỹ năng, lộ trình và AI.",
  },
};

export default function CareerComparePage() {
  const careers = getCareerCompareData();
  const fields = Array.from(new Set(careers.map((career) => career.field))).sort((a, b) =>
    a.localeCompare(b, "vi")
  );

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "So sánh nghề",
      applicationCategory: "CareerApplication",
      operatingSystem: "Web",
      url: `${SITE_URL}/cong-cu/so-sanh-nghe`,
      inLanguage: "vi-VN",
      description:
        "Công cụ giúp người dùng so sánh hai nghề theo lĩnh vực, vị trí việc làm, kỹ năng, lộ trình thăng tiến, tác động AI và hướng chuyển ngang.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "VND" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Công cụ", item: `${SITE_URL}/cong-cu` },
        { "@type": "ListItem", position: 3, name: "So sánh nghề", item: `${SITE_URL}/cong-cu/so-sanh-nghe` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Công cụ So sánh nghề dùng để làm gì?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Công cụ So sánh nghề giúp đặt hai nghề cạnh nhau để xem khác biệt về lĩnh vực, vị trí việc làm, kỹ năng, lộ trình phát triển, tác động AI và hướng chuyển ngang.",
          },
        },
        {
          "@type": "Question",
          name: "Nên dùng So sánh nghề khi nào?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nên dùng khi bạn đang phân vân giữa hai lựa chọn nghề nghiệp và cần nhìn rõ điểm giống, điểm khác trước khi quyết định.",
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
      <CareerCompareTool careers={careers} fields={fields} />
    </>
  );
}
