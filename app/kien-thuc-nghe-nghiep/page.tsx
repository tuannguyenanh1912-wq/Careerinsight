import type { Metadata } from "next";
import Link from "next/link";

import {
  getAllCareerInsightArticles,
  getCareerInsightCategories,
} from "@/lib/career-insights/loaders";

export const metadata: Metadata = {
  title: "Kiến thức nghề nghiệp",
  description:
    "Các chuyên đề có cấu trúc về doanh nghiệp, nghiệp vụ, kỹ năng, xu hướng và phát triển sự nghiệp.",
  alternates: {
    canonical: "/kien-thuc-nghe-nghiep",
  },
};

export default function CareerKnowledgeIndexPage() {
  const categories = getCareerInsightCategories();
  const articles = getAllCareerInsightArticles();

  return (
    <main id="ci-career-insights">
      <div className="ci-knowledge-page-shell">
          <section className="ci-knowledge-index-hero">
          <p className="ci-knowledge-kicker">
            Kiến thức nghề nghiệp
          </p>

          <h1>
            Hiểu sâu hơn về công việc và hành trình sự nghiệp
          </h1>

          <p>
            Các chuyên đề có cấu trúc về doanh nghiệp, quy trình,
            kỹ năng, xu hướng và phát triển sự nghiệp.
          </p>
        </section>

        <section className="ci-knowledge-category-grid">
          {categories.map((category) => (
            <Link
              className="ci-knowledge-category-card"
              href={`/kien-thuc-nghe-nghiep/chu-de/${category.slug}`}
              key={category.slug}
            >
              <div>
                <span>Chủ đề</span>
                <h2>{category.name}</h2>
                <p>{category.description}</p>
              </div>

              <span className="ci-knowledge-card-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </section>

        <section className="ci-knowledge-latest">
          <div className="ci-knowledge-section-heading">
            <div>
              <p className="ci-knowledge-kicker">Mới cập nhật</p>
              <h2>Chuyên đề nghề nghiệp</h2>
            </div>
          </div>

          <div className="ci-knowledge-card-grid">
            {articles.map((article) => {
              const category = categories.find(
                (item) => item.slug === article.category,
              );

              return (
                <Link
                  className="ci-knowledge-article-card"
                  href={`/kien-thuc-nghe-nghiep/${article.slug}`}
                  key={article.slug}
                >
                  <div>
                    <p className="ci-knowledge-card-category">
                      {category?.name ?? "Kiến thức nghề nghiệp"}
                    </p>

                    <h3>{article.title}</h3>
                    <p>{article.summary}</p>
                  </div>

                  <span
                    className="ci-knowledge-card-arrow"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
