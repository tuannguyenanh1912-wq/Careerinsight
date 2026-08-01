import type { Metadata } from "next";
import CareerGrowthTool from "@/components/tools/career-growth/CareerGrowthTool";
import fields from "@/data/fields.json";

export const metadata: Metadata = {
  title: "Kế hoạch thăng tiến nghề nghiệp | CareerInsight.vn",
  description:
    "Tạo kế hoạch thăng tiến nghề nghiệp theo từng nấc nghề, kỹ năng cần chứng minh, thu nhập mục tiêu và hướng phát triển liên quan.",
  alternates: {
    canonical: "/cong-cu/ke-hoach-thang-tien",
  },
  openGraph: {
    title: "Kế hoạch thăng tiến nghề nghiệp | CareerInsight.vn",
    description:
      "Công cụ tạo bản đồ thăng tiến nghề nghiệp dựa trên dữ liệu nghề CareerInsight.vn.",
    url: "/cong-cu/ke-hoach-thang-tien",
    type: "website",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Kế hoạch thăng tiến nghề nghiệp",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://careerinsight.vn/cong-cu/ke-hoach-thang-tien",
    description:
      "Công cụ tạo kế hoạch thăng tiến nghề nghiệp theo từng nấc nghề, kỹ năng, thu nhập và mục tiêu phát triển.",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Trang chủ",
        item: "https://careerinsight.vn",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Công cụ",
        item: "https://careerinsight.vn/cong-cu",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Kế hoạch thăng tiến",
        item: "https://careerinsight.vn/cong-cu/ke-hoach-thang-tien",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Công cụ kế hoạch thăng tiến dùng để làm gì?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Công cụ giúp xây dựng lộ trình thăng tiến nghề nghiệp dựa trên vị trí hiện tại, mục tiêu phát triển và dữ liệu nghề nghiệp.",
        },
      },
      {
        "@type": "Question",
        name: "Kết quả có áp dụng cho mọi doanh nghiệp không?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Lộ trình mang tính tham khảo và có thể thay đổi theo ngành nghề, quy mô doanh nghiệp và năng lực của từng cá nhân.",
        },
      },
    ],
  },
];

export default function CareerGrowthPage() {
  return (
    <>
      {jsonLd.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}

      <CareerGrowthTool fields={fields} />
    </>
  );
}
