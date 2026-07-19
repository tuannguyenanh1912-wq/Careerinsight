import type { HubIcon } from "@/components/hubs/hub-data";

export const GUIDE_HUBS = {
  "hoc-viec-xin-viec": {
    title: "Học việc & Xin việc",
    description: "Hướng dẫn chuẩn bị hồ sơ, phỏng vấn, học việc và thích nghi với môi trường làm việc.",
  },
  "phat-trien-nghe-nghiep": {
    title: "Phát triển & Thăng tiến",
    description: "Hướng dẫn phát triển năng lực, thu nhập và lộ trình thăng tiến.",
  },
  "chuyen-nghe": {
    title: "Chuyển nghề & Làm lại",
    description: "Hướng dẫn đánh giá, chuẩn bị và thực hiện kế hoạch chuyển nghề.",
  },
  "sep-va-hr": {
    title: "Sếp & HR",
    description: "Hướng dẫn tuyển dụng, onboarding, đánh giá và quản trị đội ngũ.",
  },
  "nghe-nghiep-va-ai": {
    title: "Nghề nghiệp & AI",
    description: "Hướng dẫn thích nghi và sử dụng AI trong công việc.",
  },
} as const;

export type GuideHubSlug = keyof typeof GUIDE_HUBS;

export type GuideCard = {
  title: string;
  description: string;
  icon?: HubIcon;
};

export type GuideExample = {
  label: string;
  title: string;
  content: string;
  tone: "good" | "bad" | "neutral";
};

export type GuideEntity = {
  name: string;
  alternateName?: string;
  type?: "Thing" | "Occupation" | "EducationalOccupationalProgram";
  sameAs?: string[];
};

export type GuideData = {
  slug: string;
  hubSlug: GuideHubSlug;
  summary: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  featured?: boolean;
  heroImage?: string;
  entities?: GuideEntity[];
  relatedCareerSlugs?: string[];

  seo: {
    title: string;
    description: string;
    keywords: string[];
    openGraphDescription: string;
    twitterDescription: string;
  };

  title: string;
  description: string;
  eyebrow: string;
  hubHref: string;
  primaryAction: { label: string; href: string; icon: HubIcon };
  secondaryAction: { label: string; href: string; icon: HubIcon };
  checklistTitle: string;
  checklistItems: string[];
  summaryTitle: string;
  summaryDescription: string;
  summaries: GuideCard[];
  processTitle: string;
  processDescription: string;
  processSteps: string[];
  contentTitle: string;
  contentDescription: string;
  contentCards: GuideCard[];
  exampleTitle: string;
  exampleDescription: string;
  examples: GuideExample[];
  mistakesTitle: string;
  mistakesDescription: string;
  mistakes: string[];
  finalChecklistTitle: string;
  finalChecklistDescription: string;
  finalChecklist: GuideCard[];
  faqTitle: string;
  faqDescription: string;
  faqs: { title: string; description: string }[];
  related: {
    title: string;
    description: string;
    href: string;
    icon: HubIcon;
    cta: string;
  }[];
  finalCta: {
    title: string;
    description: string;
    label: string;
    href: string;
    icon: HubIcon;
  };
};
