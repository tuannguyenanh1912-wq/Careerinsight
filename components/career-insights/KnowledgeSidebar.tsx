import Link from "next/link";

import type {
  CareerInsightArticle,
  CareerInsightCategory,
} from "@/lib/career-insights/types";

type Props = {
  categories: CareerInsightCategory[];
  articles: CareerInsightArticle[];
  currentArticle: CareerInsightArticle;
};

export default function KnowledgeSidebar({
  categories,
  articles,
  currentArticle,
}: Props) {
  return (
    <aside
      className="ci-knowledge-docs-sidebar"
      aria-label="Điều hướng Kiến thức nghề nghiệp"
    >
      <div className="ci-knowledge-docs-sidebar__inner">
        <div className="ci-knowledge-docs-sidebar__heading">
          <span>Thư viện</span>
          <strong>Kiến thức nghề nghiệp</strong>
        </div>

        <nav
          className="ci-knowledge-docs-nav"
          aria-label="Các chuyên đề Kiến thức nghề nghiệp"
        >
          {categories.map((category) => {
            const categoryArticles = articles
              .filter(
                (article) =>
                  article.status === "published" &&
                  article.category === category.slug,
              )
              .sort((a, b) => a.title.localeCompare(b.title, "vi"));

            const isCurrentCategory =
              category.slug === currentArticle.category;

            return (
              <details
                className="ci-knowledge-docs-group"
                key={category.slug}
                open={isCurrentCategory}
              >
                <summary>
                  <span className="ci-knowledge-docs-group__title">
                    {category.name}
                  </span>

                  <span
                    className="ci-knowledge-docs-group__chevron"
                    aria-hidden="true"
                  >
                    ›
                  </span>
                </summary>

                <div className="ci-knowledge-docs-group__content">
                  <Link
                    className="ci-knowledge-docs-group__all"
                    href={`/kien-thuc-nghe-nghiep/chu-de/${category.slug}`}
                  >
                    Xem toàn bộ chuyên đề
                    <span aria-hidden="true">→</span>
                  </Link>

                  {categoryArticles.length ? (
                    <ul>
                      {categoryArticles.map((article) => {
                        const isCurrent =
                          article.slug === currentArticle.slug;

                        return (
                          <li key={article.slug}>
                            <Link
                              aria-current={isCurrent ? "page" : undefined}
                              className={
                                isCurrent
                                  ? "ci-knowledge-docs-link is-active"
                                  : "ci-knowledge-docs-link"
                              }
                              href={`/kien-thuc-nghe-nghiep/${article.slug}`}
                            >
                              <span
                                className="ci-knowledge-docs-link__dot"
                                aria-hidden="true"
                              />
                              <span>{article.title}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </div>
              </details>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
