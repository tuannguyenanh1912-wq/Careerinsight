import type { Metadata } from "next";
import CareerDirectionTool from "@/components/tools/CareerDirectionTool";

const SITE_URL = "https://careerinsight.vn";

export const metadata: Metadata = {
  title: "Định hướng nghề nghiệp | Tìm nghề phù hợp với bạn",
  description:
    "Công cụ định hướng nghề nghiệp giúp bạn tìm nhóm nghề phù hợp với cách làm việc, môi trường mong muốn, điểm mạnh và mục tiêu phát triển.",
  alternates: {
    canonical: `${SITE_URL}/cong-cu/dinh-huong-nghe-nghiep`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Định hướng nghề nghiệp | CareerInsight.vn",
    description:
      "Trả lời một số câu hỏi để nhận gợi ý nghề nên khám phá trước trong thư viện CareerInsight.vn.",
    url: `${SITE_URL}/cong-cu/dinh-huong-nghe-nghiep`,
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Định hướng nghề nghiệp | CareerInsight.vn",
    description:
      "Tìm nghề phù hợp với cách làm việc, điểm mạnh, môi trường và mục tiêu nghề nghiệp của bạn.",
  },
};

export default function CareerDirectionToolPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Định hướng nghề nghiệp",
      applicationCategory: "Career guidance tool",
      operatingSystem: "Web",
      url: `${SITE_URL}/cong-cu/dinh-huong-nghe-nghiep`,
      inLanguage: "vi-VN",
      description:
        "Công cụ giúp người dùng trả lời một số câu hỏi về cách làm việc, môi trường phù hợp, điểm mạnh và mục tiêu để nhận gợi ý nghề nên khám phá trước.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "VND",
      },
      publisher: {
        "@type": "Organization",
        name: "CareerInsight.vn",
        url: SITE_URL,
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
          name: "Công cụ",
          item: `${SITE_URL}/cong-cu`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Định hướng nghề nghiệp",
          item: `${SITE_URL}/cong-cu/dinh-huong-nghe-nghiep`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Công cụ định hướng nghề nghiệp dùng để làm gì?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Công cụ giúp bạn chọn các yếu tố về kiểu công việc, môi trường, điểm mạnh và mục tiêu để nhận danh sách nghề nên khám phá trước.",
          },
        },
        {
          "@type": "Question",
          name: "Kết quả có phải kết luận cuối cùng không?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Không. Kết quả là gợi ý ban đầu để bạn đọc sâu hơn về hồ sơ nghề, lộ trình thăng tiến, kỹ năng cần có và các hướng chuyển ngang.",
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
      <CareerDirectionTool />
    </>
  );
}
