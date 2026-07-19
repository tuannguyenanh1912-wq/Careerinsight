import type { Metadata } from "next";
import CareerChangeSeoContent from "@/components/tools/career-change/CareerChangeSeoContent";
import CareerChangeTool from "@/components/tools/career-change/CareerChangeTool";
import { getCareerChangeCatalog } from "@/lib/career-change/loader";

const canonical = "https://careerinsight.vn/cong-cu/ke-hoach-chuyen-nghe";

export const metadata: Metadata = {
  title: "Kế hoạch chuyển nghề: Lộ trình và việc cần làm | CareerInsight",
  description: "Tạo kế hoạch chuyển nghề theo tháng, xác định kỹ năng cần bù, dự án cần làm, thời gian chuẩn bị và mức sẵn sàng ứng tuyển.",
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: { title: "Kế hoạch chuyển nghề | CareerInsight", description: "Biến quyết định chuyển nghề thành lộ trình hành động có thể theo dõi.", url: canonical, type: "website", siteName: "CareerInsight.vn" },
  twitter: { card: "summary_large_image", title: "Kế hoạch chuyển nghề | CareerInsight", description: "Lộ trình theo tháng, danh sách việc cần làm và tiến độ chuyển nghề." },
};

const faq = [
  ["30 tuổi có chuyển nghề được không?", "Có. Khả năng chuyển nghề phụ thuộc vào khoảng cách kỹ năng, thời gian chuẩn bị, tài chính và cách tận dụng kinh nghiệm hiện có."],
  ["Nên nghỉ việc trước hay học song song?", "Phần lớn trường hợp nên học và thử trước khi nghỉ việc để giảm rủi ro tài chính và kiểm tra mức phù hợp thực tế."],
  ["Bao giờ nên bắt đầu ứng tuyển?", "Có thể ứng tuyển có chọn lọc khi đã có kỹ năng cốt lõi, hai bằng chứng thực hành và hồ sơ trình bày được giá trị chuyển đổi."],
  ["Kế hoạch có mất khi làm mới trang không?", "Không. Kế hoạch đã tạo và những việc đã hoàn thành sẽ được giữ lại để bạn tiếp tục khi quay lại trang."],
];

export default function CareerChangePage() {
  const catalog = getCareerChangeCatalog();
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebPage", name: "Kế hoạch chuyển nghề", url: canonical, description: metadata.description },
    { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Kế hoạch chuyển nghề CareerInsight", applicationCategory: "EducationalApplication", operatingSystem: "Web", url: canonical, offers: { "@type": "Offer", price: "0", priceCurrency: "VND" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Công cụ nghề nghiệp", item: "https://careerinsight.vn/cong-cu" }, { "@type": "ListItem", position: 2, name: "Kế hoạch chuyển nghề", item: canonical }] },
    { "@context": "https://schema.org", "@type": "HowTo", name: "Cách lập kế hoạch chuyển nghề", step: ["Chọn nghề hiện tại", "Chọn nghề mục tiêu", "Xác định thời gian và khả năng chuyển tiếp", "Tạo lộ trình theo tháng", "Theo dõi việc cần làm và bắt đầu ứng tuyển"] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
  ];
  return <main><CareerChangeTool catalog={catalog} /><CareerChangeSeoContent /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></main>;
}
