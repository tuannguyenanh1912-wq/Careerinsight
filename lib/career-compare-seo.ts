import type { CareerCompareItem } from "@/lib/career-compare-data";
import type { CareerComparison } from "@/lib/career-compare-types";
import type { RelatedComparePair } from "@/lib/career-compare-related";

export function buildCompareTitle(left: CareerCompareItem, right: CareerCompareItem) {
  return `So sánh ${left.title} và ${right.title} | CareerInsight.vn`;
}

export function buildCompareDescription(left: CareerCompareItem, right: CareerCompareItem) {
  return `So sánh ${left.title} và ${right.title} về công việc, kỹ năng, lộ trình thăng tiến, thu nhập dài hạn, tác động AI, môi trường làm việc và hướng chuyển nghề phù hợp.`;
}

export function buildCompareFaq(left: CareerCompareItem, right: CareerCompareItem, comparison?: CareerComparison) {
  const similarity = comparison ? `${comparison.similarity}%` : "một mức nhất định";
  const level = comparison?.similarityLevel || "cần xem xét theo nhiều tiêu chí";

  return [
    {
      question: `${left.title} và ${right.title} giống nhau ở điểm nào?`,
      answer: comparison?.commonHighlights?.length
        ? `Hai nghề có ${similarity} mức giống nhau (${level}). Một số điểm chung nổi bật là: ${comparison.commonHighlights.slice(0, 4).join("; ")}.`
        : `Hai nghề có thể giống nhau ở một số nhóm kỹ năng, công cụ, môi trường làm việc hoặc hướng phát triển. Trang này đặt hai nghề cạnh nhau để giúp bạn nhìn rõ hơn.`,
    },
    {
      question: `${left.title} và ${right.title} khác nhau ở đâu?`,
      answer: comparison?.differenceHighlights?.length
        ? `Khác biệt đáng chú ý gồm: ${comparison.differenceHighlights.slice(0, 4).join("; ")}.`
        : `Hai nghề thường khác nhau ở nhiệm vụ hằng ngày, kỹ năng trọng tâm, áp lực công việc, lộ trình phát triển và mức tác động của AI.`,
    },
    {
      question: `Nên chọn ${left.title} hay ${right.title}?`,
      answer: `Nên chọn dựa trên mức phù hợp với kỹ năng hiện tại, môi trường làm việc mong muốn, khả năng chịu áp lực, mục tiêu thu nhập và hướng phát triển dài hạn. Nếu còn phân vân, hãy đọc hồ sơ chi tiết của từng nghề trước khi quyết định.`,
    },
    {
      question: `AI ảnh hưởng đến ${left.title} và ${right.title} như thế nào?`,
      answer: `AI thường ảnh hưởng đến từng phần việc cụ thể thay vì thay thế toàn bộ nghề. Hãy xem phần tác động AI trong bảng so sánh để biết phần nào dễ được hỗ trợ, phần nào vẫn cần con người kiểm soát và chịu trách nhiệm.`,
    },
  ];
}

export function shouldIndexComparison(comparison: CareerComparison) {
  if (comparison.confidence === "Thấp") return false;
  if (comparison.evidenceCount < 8) return false;
  return true;
}

export function buildCompareJsonLd({
  siteUrl,
  canonicalPath,
  left,
  right,
  comparison,
  relatedPairs,
}: {
  siteUrl: string;
  canonicalPath: string;
  left: CareerCompareItem;
  right: CareerCompareItem;
  comparison: CareerComparison;
  relatedPairs: RelatedComparePair[];
}) {
  const canonical = `${siteUrl}${canonicalPath}`;
  const faq = buildCompareFaq(left, right, comparison);

  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `So sánh ${left.title} và ${right.title}`,
      description: buildCompareDescription(left, right),
      url: canonical,
      inLanguage: "vi-VN",
      dateModified: new Date().toISOString(),
      author: {
        "@type": "Organization",
        name: "CareerInsight.vn",
        url: siteUrl,
      },
      publisher: {
        "@type": "Organization",
        name: "CareerInsight.vn",
        url: siteUrl,
      },
      about: [
        { "@type": "Occupation", name: left.title, url: `${siteUrl}${left.url}` },
        { "@type": "Occupation", name: right.title, url: `${siteUrl}${right.url}` },
      ],
      mainEntityOfPage: canonical,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Công cụ", item: `${siteUrl}/cong-cu` },
        { "@type": "ListItem", position: 3, name: "So sánh nghề", item: `${siteUrl}/cong-cu/so-sanh-nghe` },
        { "@type": "ListItem", position: 4, name: `${left.title} vs ${right.title}`, item: canonical },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `Các so sánh liên quan đến ${left.title} và ${right.title}`,
      itemListElement: relatedPairs.map((pair, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: pair.title,
        url: `${siteUrl}${pair.href}`,
      })),
    },
  ];
}
