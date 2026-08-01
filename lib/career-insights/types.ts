export type ArticleStatus = "draft" | "published" | "archived";

export type InlineContent =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "numbered-list"; items: string[] };

export type CareerInsightSection =
  | {
      id: string;
      type: "rich-text";
      heading: string;
      content: InlineContent[];
    }
  | {
      id: string;
      type: "career-list";
      heading: string;
      items: Array<{
        /**
         * Tên vị trí trong doanh nghiệp. Đây là nội dung bài viết,
         * không bắt buộc phải là tên một hồ sơ nghề.
         */
        title?: string;
        note: string;

        /**
         * Hồ sơ nghề canonical dùng để đọc thêm.
         * Chỉ tạo link khi slug thực sự tồn tại trong data/careers.
         */
        careerSlug?: string;
        careerLinkLabel?: string;
      }>;
    }
  | {
      id: string;
      type: "organization-map";
      heading: string;
      groups: Array<{
        name: string;
        description: string;
        responsibilities?: string[];
        careerSlugs?: string[];
      }>;
    }
  | {
      id: string;
      type: "steps";
      heading: string;
      items: Array<{ title: string; description: string }>;
    }
  | {
      id: string;
      type: "comparison-table";
      heading: string;
      columns: string[];
      rows: Array<{ label: string; values: string[] }>;
    }
  | {
      id: string;
      type: "organization-chart";
      heading: string;
      description?: string;
      nodes: Array<{
        id: string;
        title: string;
        parent?: string;
        description?: string;
        careerSlug?: string;
        tone?: "primary" | "secondary" | "neutral";
        badge?: string;
        icon?:
          | "briefcase"
          | "calculator"
          | "scale"
          | "users"
          | "building"
          | "file-check";
        metrics?: string[];
      }>;
    }
  | {
      id: string;
      type: "callout";
      heading?: string;
      tone?: "note" | "warning" | "action";
      content: string;
    };

export type CareerInsightArticle = {
  /*
   * Bắt buộc để một bài có thể xuất bản:
   * status, slug, category, title, summary và sections.
   */
  status: ArticleStatus;
  slug: string;
  category: string;
  title: string;
  summary: string;
  sections: CareerInsightSection[];

  /*
   * Các trường bổ sung. Thiếu vẫn có thể xuất bản.
   */
  schemaVersion?: number;
  seo?: {
    title?: string;
    description?: string;
  };
  publishedAt?: string;
  updatedAt?: string;
  reviewedAt?: string;
  keyFacts?: Array<{
    label: string;
    value: string;
  }>;
  relatedCareers?: string[];
  relatedFields?: string[];
  relatedTools?: string[];
  relatedArticles?: string[];
  faq?: Array<{
    question: string;
    answer: string;
  }>;
  sources?: Array<{
    title: string;
    url?: string;
    type?: "editorial" | "official" | "report" | "other";
  }>;
};

export type CareerInsightCategory = {
  slug: string;
  name: string;
  description: string;
};

export type CareerEntity = {
  slug: string;
  name: string;
  href: string;
};

export type ToolEntity = {
  key: string;
  name: string;
  href: string;
};

export type ArticleLinkState = {
  linkedCareerSlugs: Set<string>;
  linkedToolKeys: Set<string>;
};
