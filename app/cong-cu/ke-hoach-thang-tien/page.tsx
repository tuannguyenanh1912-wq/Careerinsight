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

export default function CareerGrowthPage() {
  return <CareerGrowthTool fields={fields} />;
}
