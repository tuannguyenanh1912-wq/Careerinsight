import type { StaticHiringCareerData } from "./static-loader";
import { getHiringPlanCanonical } from "./seo";
import { uniqueStrings } from "./static-loader";

export interface HiringFaqItem {
  question: string;
  answer: string;
}

export function buildHiringFaq(data: StaticHiringCareerData): HiringFaqItem[] {
  const { profile, careerKnowledge, fieldKnowledge } = data;
  const title = profile.title;
  const topSkills = uniqueStrings([
    ...(careerKnowledge?.keySkills?.map((item) => item.title) ?? []),
    ...(profile.skills?.map((item) => item.name) ?? []),
    ...(fieldKnowledge?.hiringSignals ?? []),
  ]).slice(0, 5);
  const interviewQuestions = uniqueStrings([
    ...(careerKnowledge?.interview?.map((item) => item.question) ?? []),
    ...(fieldKnowledge?.interviewThemes?.map((item) => item.question) ?? []),
  ]).slice(0, 3);
  const firstLevel = profile.path?.[0];

  return [
    {
      question: `Tuyển ${title} cần ưu tiên năng lực nào?`,
      answer: `Nên ưu tiên ${joinVietnamese(topSkills)}. Khi sàng lọc, cần yêu cầu ứng viên giải thích vai trò cá nhân và đưa ra bằng chứng hoặc sản phẩm có thể kiểm chứng.`,
    },
    {
      question: `Nên đánh giá ứng viên ${title} bằng cách nào?`,
      answer: `Kết hợp CV, bằng chứng năng lực, một bài test hoặc case ngắn và phỏng vấn theo cùng một scorecard. Không nên quyết định chỉ dựa trên số năm kinh nghiệm hoặc tên công ty cũ.`,
    },
    {
      question: `Phỏng vấn ${title} nên hỏi gì?`,
      answer: interviewQuestions.length
        ? `Có thể bắt đầu bằng các câu hỏi: ${interviewQuestions.join("; ")}. Mỗi câu trả lời nên được đánh giá theo bối cảnh, hành động, vai trò cá nhân và kết quả.`
        : `Nên hỏi về một nhiệm vụ thực tế, cách ứng viên ra quyết định, cách xử lý phản hồi và kết quả cụ thể đã tạo ra trong công việc trước đây.`,
    },
    {
      question: `JD ${title} nên có những nội dung nào?`,
      answer: `JD nên nêu rõ mục tiêu vị trí, 3–5 kết quả đầu ra, nhiệm vụ chính, kỹ năng bắt buộc, kỹ năng có thể đào tạo, công cụ cần dùng, tuyến báo cáo, mức thu nhập, quyền lợi và kỳ vọng trong thời gian thử việc.`,
    },
    {
      question: `Mức lương ${title} tham khảo là bao nhiêu?`,
      answer: firstLevel?.income
        ? `Theo hồ sơ nghề CareerInsight, cấp độ ${firstLevel.title} có mức thu nhập tham khảo ${firstLevel.income}. Mức thực tế còn phụ thuộc vào kinh nghiệm, địa điểm, quy mô doanh nghiệp, phạm vi trách nhiệm và chất lượng bằng chứng năng lực.`
        : `Mức lương cần được xác định theo cấp độ, địa điểm, phạm vi trách nhiệm, kỹ năng bắt buộc và mức độ khan hiếm của ứng viên trên thị trường.`,
    },
  ];
}

export function buildHiringPlanSchemas(data: StaticHiringCareerData) {
  const { profile } = data;
  const canonical = getHiringPlanCanonical(profile.slug);
  const faq = buildHiringFaq(data);
  const skills = uniqueStrings([
    ...(data.careerKnowledge?.keySkills?.map((item) => item.title) ?? []),
    ...(profile.skills?.map((item) => item.name) ?? []),
  ]).slice(0, 10);

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: `Kế hoạch tuyển dụng ${profile.title}`,
      description: `Công cụ tạo JD, tiêu chí sàng lọc, câu hỏi phỏng vấn và kế hoạch tuyển dụng ${profile.title}.`,
      inLanguage: "vi-VN",
      isPartOf: { "@id": "https://careerinsight.vn/#website" },
      about: { "@id": `${canonical}#occupation` },
      mainEntity: { "@id": `${canonical}#software` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: "https://careerinsight.vn" },
        { "@type": "ListItem", position: 2, name: "Công cụ nghề nghiệp", item: "https://careerinsight.vn/cong-cu" },
        { "@type": "ListItem", position: 3, name: "Kế hoạch tuyển dụng", item: "https://careerinsight.vn/cong-cu/ke-hoach-tuyen-dung" },
        { "@type": "ListItem", position: 4, name: profile.title, item: canonical },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${canonical}#software`,
      name: `Công cụ lập kế hoạch tuyển dụng ${profile.title}`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: canonical,
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "VND" },
      featureList: [
        "Tạo JD tham khảo",
        "Đánh giá mức độ khó tuyển",
        "Xây dựng chân dung ứng viên",
        "Gợi ý câu hỏi phỏng vấn",
        "Gợi ý kênh tìm ứng viên",
        "Kế hoạch tuyển dụng và onboarding",
      ],
      provider: { "@type": "Organization", name: "CareerInsight.vn", url: "https://careerinsight.vn" },
    },
    {
      "@context": "https://schema.org",
      "@type": "Occupation",
      "@id": `${canonical}#occupation`,
      name: profile.title,
      description: profile.lead,
      occupationLocation: { "@type": "Country", name: "Việt Nam" },
      skills: skills.join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `${canonical}#howto`,
      name: `Cách lập kế hoạch tuyển dụng ${profile.title}`,
      description: `Quy trình bốn bước để tuyển ${profile.title} có tiêu chí rõ ràng và giảm rủi ro tuyển sai.`,
      totalTime: "P42D",
      step: [
        { "@type": "HowToStep", position: 1, name: "Làm rõ nhu cầu", text: "Xác định nhiệm vụ, kết quả đầu ra, tiêu chí bắt buộc và tiêu chí có thể đào tạo." },
        { "@type": "HowToStep", position: 2, name: "Viết JD và mở nguồn", text: "Viết JD theo kết quả đầu ra và lựa chọn các kênh ứng viên phù hợp." },
        { "@type": "HowToStep", position: 3, name: "Sàng lọc và phỏng vấn", text: "Dùng checklist, bài test ngắn, câu hỏi theo năng lực và scorecard thống nhất." },
        { "@type": "HowToStep", position: 4, name: "Chốt offer và onboarding", text: "Phản hồi nhanh, làm rõ kỳ vọng thử việc và chuẩn bị kế hoạch 30–90 ngày đầu." },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];
}

function joinVietnamese(items: string[]): string {
  if (!items.length) return "năng lực chuyên môn, khả năng giải quyết vấn đề và bằng chứng thực tế";
  if (items.length === 1) return items[0];
  return `${items.slice(0, -1).join(", ")} và ${items.at(-1)}`;
}
