import type { Metadata } from "next";

import HiringPlanTool from "@/components/tools/hiring-plan/HiringPlanTool";
import "@/styles/hiring-plan-tool.css";

const canonical = "https://careerinsight.vn/cong-cu/ke-hoach-tuyen-dung";

export const metadata: Metadata = {
  title: "Kế hoạch tuyển dụng | Công cụ nghề nghiệp CareerInsight.vn",
  description:
    "Tạo kế hoạch tuyển dụng theo vị trí, cấp độ và bối cảnh doanh nghiệp: chân dung ứng viên, JD, mức độ khó tuyển, kênh tìm kiếm và quy trình phỏng vấn.",
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: canonical,
    siteName: "CareerInsight.vn",
    title: "Kế hoạch tuyển dụng | CareerInsight.vn",
    description:
      "Xây dựng kế hoạch tuyển dụng thực tế, từ JD và chân dung ứng viên đến sourcing, phỏng vấn, offer và onboarding.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kế hoạch tuyển dụng | CareerInsight.vn",
    description:
      "Tạo kế hoạch tuyển dụng theo vị trí, cấp độ và bối cảnh doanh nghiệp.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Kế hoạch tuyển dụng",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: canonical,
    description:
      "Công cụ hỗ trợ doanh nghiệp xây dựng JD, xác định chân dung ứng viên, mức độ khó tuyển, kênh tìm kiếm và quy trình đánh giá.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "VND" },
    publisher: { "@type": "Organization", name: "CareerInsight.vn", url: "https://careerinsight.vn" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Công cụ nghề nghiệp", item: "https://careerinsight.vn/cong-cu" },
      { "@type": "ListItem", position: 2, name: "Kế hoạch tuyển dụng", item: canonical },
    ],
  },
];

export default function HiringPlanPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HiringPlanTool />
    </>
  );
}
