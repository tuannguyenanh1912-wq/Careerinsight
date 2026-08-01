import type { Metadata } from "next";
import AiCareerTool from "@/components/tools/ai-career/AiCareerTool";
import { loadAiCareerFields, loadAllAiCareerProfiles } from "@/lib/ai-career/loaders";

export const metadata: Metadata = {
  title: "AI và nghề nghiệp | Đánh giá mức độ AI thay thế từng nghề | CareerInsight.vn",
  description: "Đánh giá AI có thể thay thế bao nhiêu phần trăm công việc, những kỹ năng cần bổ sung và cách thích nghi với AI theo từng nghề.",
  alternates: { canonical: "/cong-cu/ai-va-nghe-nghiep" },
  openGraph: { title: "AI ảnh hưởng nghề nghiệp như thế nào?", description: "Nhận báo cáo AI nghề nghiệp theo nghề, cấp độ và phần việc chính.", url: "/cong-cu/ai-va-nghe-nghiep", type: "website" },
  twitter: { card: "summary_large_image", title: "AI và nghề nghiệp", description: "Đánh giá tác động, cơ hội và lộ trình thích nghi với AI." },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "SoftwareApplication", name: "Công cụ AI và nghề nghiệp", applicationCategory: "EducationalApplication", operatingSystem: "Web", url: "https://careerinsight.vn/cong-cu/ai-va-nghe-nghiep", offers: { "@type": "Offer", price: "0", priceCurrency: "VND" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: "https://careerinsight.vn" },
        { "@type": "ListItem", position: 2, name: "Công cụ nghề nghiệp", item: "https://careerinsight.vn/cong-cu" },
        { "@type": "ListItem", position: 3, name: "AI và nghề nghiệp", item: "https://careerinsight.vn/cong-cu/ai-va-nghe-nghiep" },
      ] },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><AiCareerTool fields={loadAiCareerFields()} profiles={loadAllAiCareerProfiles()} /></>;
}
