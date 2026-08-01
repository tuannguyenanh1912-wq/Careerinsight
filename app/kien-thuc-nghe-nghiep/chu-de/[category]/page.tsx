import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import KnowledgeBreadcrumb from "@/components/career-insights/KnowledgeBreadcrumb";
import {
  getCareerInsightArticlesByCategory,
  getCareerInsightCategories,
} from "@/lib/career-insights/loaders";

type PageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return getCareerInsightCategories().map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCareerInsightCategories().find(
    (item) => item.slug === categorySlug,
  );

  if (!category) return {};

  return {
    title: `${category.name} | Kiến thức nghề nghiệp`,
    description: category.description,
    alternates: {
      canonical: `/kien-thuc-nghe-nghiep/chu-de/${category.slug}`,
    },
  };
}

export default async function CareerKnowledgeCategoryPage({
  params,
}: PageProps) {
  const { category: categorySlug } = await params;
  const category = getCareerInsightCategories().find(
    (item) => item.slug === categorySlug,
  );

  if (!category) notFound();

  const articles = getCareerInsightArticlesByCategory(
    category.slug,
  );

  return (
    <main id="ci-career-insights">
      <div className="ci-knowledge-page-shell">
        <KnowledgeBreadcrumb
          items={[
            {
              label: "Kiến thức nghề nghiệp",
              href: "/kien-thuc-nghe-nghiep",
            },
            {
              label: category.name,
            },
          ]}
        />

        <section className="ci-knowledge-index-hero">
          <p className="ci-knowledge-kicker">
            Kiến thức nghề nghiệp
          </p>

          <h1>{category.name}</h1>
          <p>{category.description}</p>
        </section>

        {articles.length ? (
          <section className="ci-knowledge-card-grid ci-knowledge-card-grid--category">
            {articles.map((article) => (
              <Link
                className="ci-knowledge-article-card"
                href={`/kien-thuc-nghe-nghiep/${article.slug}`}
                key={article.slug}
              >
                <div>
                  <p className="ci-knowledge-card-category">
                    {category.name}
                  </p>

                  <h2>{article.title}</h2>
                  <p>{article.summary}</p>
                </div>

                <span
                  className="ci-knowledge-card-arrow"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            ))}
          </section>
        ) : (
          <section className="ci-knowledge-empty-state">
            <h2>Chưa có chuyên đề được xuất bản</h2>
            <p>
              Nội dung trong chủ đề này đang được biên soạn và sẽ
              được bổ sung theo thời gian.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
