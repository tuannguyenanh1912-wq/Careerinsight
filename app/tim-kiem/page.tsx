import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  BriefcaseBusiness,
  Layers3,
  Search,
  Sparkles,
  Wrench,
} from "lucide-react";
import { getSearchCatalog } from "@/lib/search/catalog";
import { searchSite } from "@/lib/search/engine";
import type { SearchItemType } from "@/lib/search/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tìm kiếm | CareerInsight.vn",
  description:
    "Tìm nghề nghiệp, lĩnh vực, kỹ năng, hướng dẫn và công cụ trên CareerInsight.vn.",
  alternates: {
    canonical: "https://careerinsight.vn/tim-kiem",
  },
  robots: {
    index: false,
    follow: true,
  },
};

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const POPULAR_QUERIES = [
  "data analyst",
  "marketing",
  "kế toán",
  "AI",
  "CV",
  "chuyển nghề",
];

const TYPE_ANCHORS: Record<SearchItemType, string> = {
  career: "nghe-nghiep",
  field: "linh-vuc",
  guide: "huong-dan",
  tool: "cong-cu",
};

function getTypeIcon(type: SearchItemType) {
  switch (type) {
    case "career":
      return <BriefcaseBusiness size={19} aria-hidden="true" />;
    case "field":
      return <Layers3 size={19} aria-hidden="true" />;
    case "guide":
      return <BookOpenText size={19} aria-hidden="true" />;
    case "tool":
      return <Wrench size={19} aria-hidden="true" />;
  }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = rawQuery?.trim() ?? "";
  const groups = query ? searchSite(query) : [];
  const totalResults = groups.reduce(
    (total, group) => total + group.results.length,
    0,
  );

  const catalog = getSearchCatalog();
  const catalogStats = {
    career: catalog.filter((item) => item.type === "career").length,
    field: catalog.filter((item) => item.type === "field").length,
    guide: catalog.filter((item) => item.type === "guide").length,
    tool: catalog.filter((item) => item.type === "tool").length,
  };

  return (
    <main id="ci-search-page">
      <section className="ci-search-hero" aria-labelledby="search-page-title">
        <div className="ci-search-hero-copy">
          <span className="ci-search-kicker">Tìm kiếm CareerInsight.vn</span>
          <h1 id="search-page-title">Tìm nghề, lĩnh vực và hướng đi phù hợp</h1>
          <p>
            Tra cứu hồ sơ nghề, kỹ năng, chứng chỉ, lĩnh vực, hướng dẫn và công
            cụ hỗ trợ ra quyết định nghề nghiệp.
          </p>

          <form
            className="ci-search-form"
            action="/tim-kiem"
            method="get"
            role="search"
          >
            <Search size={20} aria-hidden="true" />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Ví dụ: Data Analyst, Python, CV, chuyển nghề..."
              aria-label="Từ khóa tìm kiếm"
              autoComplete="off"
              required
            />
            <button type="submit">Tìm kiếm</button>
          </form>

          <div className="ci-search-popular" aria-label="Từ khóa tìm kiếm phổ biến">
            <span>Tìm nhiều:</span>
            {POPULAR_QUERIES.slice(0, 4).map((item) => (
              <Link key={item} href={`/tim-kiem?q=${encodeURIComponent(item)}`}>
                {item}
              </Link>
            ))}
          </div>
        </div>

        <aside className="ci-search-overview" aria-label="Phạm vi dữ liệu tìm kiếm">
          <div className="ci-search-overview-head">
            <div>
              <span>Kho dữ liệu</span>
              <strong>Khám phá nhanh</strong>
            </div>
            <span className="ci-search-overview-icon">
              <Sparkles size={20} aria-hidden="true" />
            </span>
          </div>

          <dl>
            <div>
              <dt>Nghề nghiệp</dt>
              <dd>{catalogStats.career}+</dd>
            </div>
            <div>
              <dt>Lĩnh vực</dt>
              <dd>{catalogStats.field}</dd>
            </div>
            <div>
              <dt>Hướng dẫn</dt>
              <dd>{catalogStats.guide}</dd>
            </div>
            <div>
              <dt>Công cụ</dt>
              <dd>{catalogStats.tool}</dd>
            </div>
          </dl>

          <p>
            Tìm theo tên nghề, kỹ năng, chứng chỉ, lĩnh vực hoặc vấn đề nghề
            nghiệp bạn đang quan tâm.
          </p>
        </aside>
      </section>

      {!query ? (
        <section className="ci-search-empty" aria-labelledby="popular-search-title">
          <h2 id="popular-search-title">Gợi ý tìm kiếm</h2>
          <p>
            Bắt đầu với một nghề, kỹ năng, chứng chỉ hoặc vấn đề bạn đang quan
            tâm.
          </p>
          <div className="ci-search-suggestions">
            {POPULAR_QUERIES.map((item) => (
              <Link key={item} href={`/tim-kiem?q=${encodeURIComponent(item)}`}>
                {item}
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <section className="ci-search-results" aria-live="polite">
          <div className="ci-search-result-head">
            <div className="ci-search-result-copy">
              <span>Kết quả tìm kiếm</span>
              <h2>“{query}”</h2>
              <p>
                Tìm trong tên nghề, kỹ năng, chứng chỉ, lĩnh vực, hướng dẫn và
                công cụ.
              </p>
            </div>

            <div className="ci-search-result-meta">
              <strong>{totalResults} kết quả phù hợp</strong>

              {groups.length > 0 ? (
                <nav
                  className="ci-search-result-nav"
                  aria-label="Đi đến nhóm kết quả"
                >
                  {groups.map((group) => (
                    <a
                      key={group.type}
                      href={`#${TYPE_ANCHORS[group.type]}`}
                    >
                      {group.label}
                      <span>{group.results.length}</span>
                    </a>
                  ))}
                </nav>
              ) : null}
            </div>
          </div>

          {groups.length === 0 ? (
            <div className="ci-search-no-results">
              <h2>Chưa tìm thấy kết quả phù hợp</h2>
              <p>
                Hãy thử từ khóa ngắn hơn, bỏ dấu, dùng tên nghề khác hoặc tìm
                theo lĩnh vực rộng hơn.
              </p>
              <Link href="/nghe-nghiep">Khám phá thư viện nghề</Link>
            </div>
          ) : (
            <div className="ci-search-groups">
              {groups.map((group) => (
                <section
                  className="ci-search-group"
                  id={TYPE_ANCHORS[group.type]}
                  key={group.type}
                >
                  <div className="ci-search-group-title">
                    <span className="ci-search-group-icon">
                      {getTypeIcon(group.type)}
                    </span>
                    <div>
                      <h2>{group.label}</h2>
                      <p>{group.results.length} kết quả nổi bật</p>
                    </div>
                  </div>

                  <div className="ci-search-result-grid">
                    {group.results.map((result) => (
                      <Link
                        className="ci-search-card"
                        href={result.url}
                        key={result.id}
                      >
                        <span>{result.eyebrow}</span>
                        <h3>{result.title}</h3>
                        <p>{result.description}</p>
                        <small>
                          Xem chi tiết
                          <ArrowRight size={16} aria-hidden="true" />
                        </small>
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
