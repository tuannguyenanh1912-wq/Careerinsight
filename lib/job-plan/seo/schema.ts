import type { JobPlanData } from "@/types/job-plan";

const SITE_URL = "https://careerinsight.vn";
const BASE_PATH = "/cong-cu/ke-hoach-xin-viec";

export function buildJobPlanSchemas(plan: JobPlanData) {
  if (!plan.staticSeo || !plan.seoEngine) return [];

  const url = `${SITE_URL}${BASE_PATH}/${plan.careerSlug}`;
  const updated = plan.seoEngine.reviewedAt;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Công cụ nghề nghiệp", item: `${SITE_URL}/cong-cu` },
      { "@type": "ListItem", position: 3, name: "Kế hoạch xin việc", item: `${SITE_URL}${BASE_PATH}` },
      { "@type": "ListItem", position: 4, name: plan.careerTitle, item: url },
    ],
  };

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: `Kế hoạch xin việc ${plan.careerTitle}`,
    description: plan.staticSeo.summary,
    inLanguage: "vi-VN",
    dateModified: updated,
    breadcrumb: { "@id": `${url}#breadcrumb` },
    mainEntity: { "@id": `${url}#application` },
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "CareerInsight.vn", url: SITE_URL },
  };

  const application = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${url}#application`,
    name: `Kế hoạch xin việc ${plan.careerTitle}`,
    url,
    description: `Công cụ miễn phí tạo kế hoạch xin việc nghề ${plan.careerTitle}.`,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Career planning tool",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript and a modern web browser",
    inLanguage: "vi-VN",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "VND" },
    provider: { "@type": "Organization", name: "CareerInsight.vn", url: SITE_URL },
  };

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: `Kế hoạch xin việc ${plan.careerTitle}`,
    description: plan.staticSeo.summary,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    dateModified: updated,
    datePublished: updated,
    inLanguage: "vi-VN",
    author: { "@type": "Organization", name: "CareerInsight.vn", url: SITE_URL },
    publisher: { "@type": "Organization", name: "CareerInsight.vn", url: SITE_URL },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: plan.staticSeo.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `Cách chuẩn bị xin việc ${plan.careerTitle}`,
    description: `Các giai đoạn chuẩn bị hồ sơ, năng lực và phỏng vấn nghề ${plan.careerTitle}.`,
    totalTime: "P6W",
    step: plan.stages.map((stage) => ({
      "@type": "HowToStep",
      name: stage.title,
      text: stage.goal,
      itemListElement: stage.tasks.map((task) => ({
        "@type": "HowToDirection",
        text: `${task.title}: ${task.description}`,
      })),
    })),
  };

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Checklist xin việc ${plan.careerTitle}`,
    itemListElement: plan.stages.flatMap((stage) =>
      stage.tasks.map((task, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: task.title,
      })),
    ),
  };

  return [breadcrumb, webPage, application, article, faq, howTo, itemList];
}
