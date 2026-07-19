import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = "https://careerinsight.vn";

export const metadata: Metadata = {
  title: "Công cụ nghề nghiệp | CareerInsight.vn",
  description:
    "Bộ công cụ nghề nghiệp giúp bạn định hướng nghề, so sánh nghề, lập kế hoạch thăng tiến, xin việc, chuyển nghề, tuyển dụng và đánh giá tác động của AI.",
  alternates: {
    canonical: `${SITE_URL}/cong-cu`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Công cụ nghề nghiệp | CareerInsight.vn",
    description:
      "Các công cụ hỗ trợ ra quyết định nghề nghiệp theo từng giai đoạn phát triển.",
    url: `${SITE_URL}/cong-cu`,
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Công cụ nghề nghiệp | CareerInsight.vn",
    description:
      "Định hướng nghề, so sánh nghề, kế hoạch thăng tiến, xin việc, chuyển nghề, tuyển dụng và AI.",
  },
};

type ToolIcon =
  | "compass"
  | "compare"
  | "roadmap"
  | "briefcase"
  | "bridge"
  | "users"
  | "ai"
  | "arrow";

const tools = [
  {
    label: "Chọn nghề",
    title: "Định hướng nghề nghiệp",
    description:
      "Tìm nhóm nghề phù hợp với sở thích, tính cách, năng lực và môi trường làm việc mong muốn.",
    href: "/cong-cu/dinh-huong-nghe-nghiep",
    icon: "compass" as ToolIcon,
    primary: true,
  },
  {
    label: "Ra quyết định",
    title: "So sánh nghề",
    description:
      "Đặt hai nghề cạnh nhau để so sánh mức phù hợp, áp lực, lộ trình phát triển và rủi ro tương lai.",
    href: "/cong-cu/so-sanh-nghe",
    icon: "compare" as ToolIcon,
  },
  {
    label: "Phát triển",
    title: "Kế hoạch thăng tiến",
    description:
      "Xác định bước tiếp theo trong nghề, kỹ năng cần bổ sung và hướng đi để lên cấp rõ ràng hơn.",
    href: "/cong-cu/ke-hoach-thang-tien",
    icon: "roadmap" as ToolIcon,
  },
  {
    label: "Xin việc",
    title: "Kế hoạch xin việc",
    description:
      "Lập kế hoạch chuẩn bị CV, kỹ năng, phỏng vấn và chiến lược ứng tuyển theo nghề mục tiêu.",
    href: "/cong-cu/ke-hoach-xin-viec",
    icon: "briefcase" as ToolIcon,
  },
  {
    label: "Chuyển hướng",
    title: "Kế hoạch chuyển nghề",
    description:
      "Đánh giá khoảng cách giữa nghề hiện tại và nghề muốn chuyển sang, sau đó gợi ý lộ trình chuyển tiếp.",
    href: "/cong-cu/ke-hoach-chuyen-nghe",
    icon: "bridge" as ToolIcon,
  },
  {
    label: "Sếp & HR",
    title: "Kế hoạch tuyển dụng",
    description:
      "Phân tích nhu cầu tuyển, tạo JD gợi ý, xác định nguồn ứng viên và lập quy trình tuyển dụng thực tế.",
    href: "/cong-cu/ke-hoach-tuyen-dung",
    icon: "users" as ToolIcon,
  },
  {
    label: "AI & tương lai",
    title: "AI ảnh hưởng nghề",
    description:
      "Xem phần việc nào dễ bị AI tác động, kỹ năng nào cần nâng cấp và cách giữ lợi thế trong nghề.",
    href: "/cong-cu/ai-va-nghe-nghiep",
    icon: "ai" as ToolIcon,
  },
];

const pathItems = [
  {
    title: "Chưa biết hợp nghề gì",
    description:
      "Dùng Định hướng nghề nghiệp để có danh sách nghề nên khám phá trước.",
  },
  {
    title: "Đang phân vân giữa hai nghề",
    description:
      "Dùng So sánh nghề để nhìn rõ điểm khác nhau trước khi quyết định.",
  },
  {
    title: "Đã chọn nghề",
    description:
      "Dùng Kế hoạch xin việc hoặc Kế hoạch thăng tiến tùy bạn đang ở giai đoạn nào.",
  },
  {
    title: "Muốn chuyển hướng",
    description:
      "Dùng Kế hoạch chuyển nghề để đánh giá khoảng cách và rủi ro trước khi chuyển hẳn.",
  },
];

export default function ToolsPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Công cụ nghề nghiệp",
      description:
        "Bộ công cụ hỗ trợ định hướng nghề nghiệp, so sánh nghề, lập kế hoạch phát triển, xin việc, chuyển nghề, tuyển dụng và đánh giá tác động của AI.",
      url: `${SITE_URL}/cong-cu`,
      inLanguage: "vi-VN",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: tools.length,
        itemListElement: tools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.title,
          url: `${SITE_URL}${tool.href}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Trang chủ",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Công cụ",
          item: `${SITE_URL}/cong-cu`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Nên dùng công cụ nào trước?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nếu chưa biết hợp nghề gì, nên bắt đầu với công cụ Định hướng nghề nghiệp. Nếu đang phân vân giữa hai nghề, dùng So sánh nghề.",
          },
        },
        {
          "@type": "Question",
          name: "CareerInsight.vn có những công cụ nghề nghiệp nào?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CareerInsight.vn có các công cụ định hướng nghề nghiệp, so sánh nghề, kế hoạch thăng tiến, kế hoạch xin việc, kế hoạch chuyển nghề, kế hoạch tuyển dụng và AI ảnh hưởng nghề.",
          },
        },
      ],
    },
  ];

  return (
    <main id="ci-tools-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="ci-tools-hero">
        <h1>Công cụ nghề nghiệp</h1>
        <p>
          Bộ công cụ giúp bạn ra quyết định nghề nghiệp theo từng tình huống cụ
          thể: chọn nghề, so sánh nghề, lập kế hoạch phát triển, chuẩn bị xin
          việc, chuyển nghề, tuyển dụng và đánh giá tác động của AI.
        </p>
      </section>

      <section className="ci-tools-section ci-featured-tool">
        <div className="ci-featured-content">
          <span className="ci-kicker">Công cụ nên bắt đầu trước</span>
          <h2>Định hướng nghề nghiệp</h2>
          <p>
            Nếu bạn chưa chắc mình hợp nghề gì, hãy bắt đầu bằng bài định
            hướng. Công cụ sẽ giúp bạn nhìn rõ nhóm nghề phù hợp hơn với sở
            thích, cách làm việc, năng lực và môi trường mong muốn.
          </p>
          <Link href="/cong-cu/dinh-huong-nghe-nghiep" className="ci-main-btn">
            Bắt đầu định hướng
            <ToolIconSvg icon="arrow" />
          </Link>
        </div>

        <div className="ci-featured-card">
          <span className="ci-featured-icon">
            <ToolIconSvg icon="compass" />
          </span>
          <b>Phù hợp khi bạn chưa biết nên chọn nghề nào</b>
          <p>Trả lời một số câu hỏi để nhận gợi ý nghề nên khám phá trước.</p>
        </div>
      </section>

      <section className="ci-tools-section">
        <div className="ci-section-head">
          <h2>Chọn công cụ theo nhu cầu hiện tại</h2>
          <p>
            Mỗi công cụ phục vụ một tình huống khác nhau. Hãy bắt đầu từ vấn đề
            bạn đang cần xử lý nhất.
          </p>
        </div>

        <div className="ci-tools-grid">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              className={`ci-tool-card${tool.primary ? " is-primary" : ""}`}
              href={tool.href}
            >
              <span className="ci-card-icon">
                <ToolIconSvg icon={tool.icon} />
              </span>

              <div>
                <span className="ci-card-label">{tool.label}</span>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
                <small>
                  Mở công cụ <ToolIconSvg icon="arrow" />
                </small>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="ci-tools-section ci-path-section">
        <div className="ci-section-head">
          <h2>Nên dùng công cụ nào trước?</h2>
          <p>Nếu chưa chắc bắt đầu từ đâu, bạn có thể đi theo thứ tự dưới đây.</p>
        </div>

        <div className="ci-path-grid">
          {pathItems.map((item, index) => (
            <div className="ci-path-card" key={item.title}>
              <span>{index + 1}</span>
              <b>{item.title}</b>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function ToolIconSvg({ icon }: { icon: ToolIcon }) {
  switch (icon) {
    case "compass":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M16 8l-2.5 5.5L8 16l2.5-5.5L16 8z" />
        </svg>
      );
    case "compare":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 4H4v6" />
          <path d="M14 20h6v-6" />
          <path d="M20 4l-7 7" />
          <path d="M4 20l7-7" />
        </svg>
      );
    case "roadmap":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 19V5m0 0h6v6H4m10 8h6v-6h-6m0-8h6v6h-6" />
        </svg>
      );
    case "briefcase":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5h6v2" />
          <path d="M3 12h18" />
        </svg>
      );
    case "bridge":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 18h18" />
          <path d="M5 18c1-6 4-10 7-10s6 4 7 10" />
          <path d="M8 18v-4" />
          <path d="M12 18v-6" />
          <path d="M16 18v-4" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M9 9h6v6H9z" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" />
        </svg>
      );
    case "arrow":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      );
  }
}