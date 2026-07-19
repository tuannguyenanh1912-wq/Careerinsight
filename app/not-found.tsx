import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Không tìm thấy trang | CareerInsight.vn",
  description:
    "Trang bạn đang tìm không tồn tại hoặc đã được chuyển sang địa chỉ khác.",
  robots: {
    index: false,
    follow: true,
  },
};

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m15 9-2 4-4 2 2-4 4-2Z" />
    </svg>
  );
}

function LibraryIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
      <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5v-16Z" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </svg>
  );
}

function ToolboxIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 6V4h6v2" />
      <rect x="3" y="6" width="18" height="14" rx="3" />
      <path d="M3 11h18" />
      <path d="M10 11v2h4v-2" />
    </svg>
  );
}

const quickLinks = [
  {
    title: "Thư viện nghề",
    description: "Khám phá hồ sơ nghề, kỹ năng và lộ trình phát triển.",
    href: "/nghe-nghiep",
    icon: LibraryIcon,
  },
  {
    title: "Lĩnh vực nghề nghiệp",
    description: "Tìm hiểu 20 nhóm lĩnh vực và các nghề liên quan.",
    href: "/linh-vuc",
    icon: GridIcon,
  },
  {
    title: "Công cụ hướng nghiệp",
    description: "So sánh nghề, lập kế hoạch và đánh giá hướng đi.",
    href: "/cong-cu",
    icon: ToolboxIcon,
  },
];

export default function NotFound() {
  return (
    <main id="ci-not-found">
      <section className="ci-not-found-hero" aria-labelledby="not-found-title">
        <div className="ci-not-found-copy">
          <span className="ci-not-found-kicker">Không tìm thấy trang</span>

          <div className="ci-not-found-code" aria-hidden="true">
            404
          </div>

          <h1 id="not-found-title">Có vẻ bạn đã đi lệch khỏi lộ trình</h1>

          <p>
            Trang này có thể đã được chuyển, đổi địa chỉ hoặc không còn tồn tại.
            Bạn có thể tìm lại nội dung cần thiết hoặc tiếp tục khám phá CareerInsight.
          </p>

          <form className="ci-not-found-search" action="/tim-kiem" role="search">
            <SearchIcon />
            <label className="ci-visually-hidden" htmlFor="not-found-search-input">
              Tìm kiếm trên CareerInsight
            </label>
            <input
              id="not-found-search-input"
              name="q"
              type="search"
              placeholder="Tìm nghề, kỹ năng, chứng chỉ hoặc lĩnh vực..."
              autoComplete="off"
            />
            <button type="submit">Tìm kiếm</button>
          </form>

          <div className="ci-not-found-actions">
            <Link className="ci-not-found-primary" href="/">
              Về trang chủ
              <ArrowIcon />
            </Link>

            <Link className="ci-not-found-secondary" href="/chon-nghe-chon-truong">
              <CompassIcon />
              Bắt đầu chọn nghề
            </Link>
          </div>
        </div>

        <div className="ci-not-found-visual" aria-hidden="true">
          <div className="ci-not-found-orbit ci-not-found-orbit-one" />
          <div className="ci-not-found-orbit ci-not-found-orbit-two" />
          <div className="ci-not-found-compass">
            <CompassIcon />
          </div>
          <span className="ci-not-found-dot ci-not-found-dot-one" />
          <span className="ci-not-found-dot ci-not-found-dot-two" />
          <span className="ci-not-found-dot ci-not-found-dot-three" />
        </div>
      </section>

      <section className="ci-not-found-links" aria-labelledby="not-found-links-title">
        <div className="ci-not-found-section-head">
          <span>Tiếp tục khám phá</span>
          <h2 id="not-found-links-title">Có thể bạn đang tìm một trong những mục này</h2>
        </div>

        <div className="ci-not-found-grid">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link key={item.href} className="ci-not-found-card" href={item.href}>
                <span className="ci-not-found-card-icon">
                  <Icon />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <small>
                    Khám phá
                    <ArrowIcon />
                  </small>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
