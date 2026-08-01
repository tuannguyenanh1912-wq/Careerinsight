import Link from "next/link";

import ArticleSection from "./ArticleSections";
import KnowledgeBreadcrumb from "./KnowledgeBreadcrumb";
import KnowledgeSidebar from "./KnowledgeSidebar";
import { getExistingCareers } from "@/lib/career-insights/career-registry";
import { createArticleLinkState } from "@/lib/career-insights/linking";
import { buildCareerInsightJsonLd } from "@/lib/career-insights/seo";
import type {
  CareerInsightArticle,
  CareerInsightCategory,
} from "@/lib/career-insights/types";

type Props = {
  article: CareerInsightArticle;
  category?: CareerInsightCategory;
  categories: CareerInsightCategory[];
  articles: CareerInsightArticle[];
};

export default function CareerInsightArticlePage({
  article,
  category,
  categories,
  articles,
}: Props) {
  const linkState = createArticleLinkState();
  const jsonLd = buildCareerInsightJsonLd(article);
  const relatedCareers = getExistingCareers(article.relatedCareers);

  return (
    <main id="ci-career-insights">
      {jsonLd.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}

      <article className="ci-knowledge-article ci-knowledge-article--docs">
        <KnowledgeBreadcrumb
          items={[
            {
              label: "Kiến thức nghề nghiệp",
              href: "/kien-thuc-nghe-nghiep",
            },
            {
              label: category?.name ?? "Chuyên đề",
              href: category
                ? `/kien-thuc-nghe-nghiep/chu-de/${category.slug}`
                : undefined,
            },
            {
              label: article.title,
            },
          ]}
        />

        <div className="ci-knowledge-docs-layout">
          <KnowledgeSidebar
            categories={categories}
            articles={articles}
            currentArticle={article}
          />

          <div className="ci-knowledge-docs-main">
            <header className="ci-knowledge-hero">
              <p className="ci-knowledge-kicker">
                {category?.name ?? "Kiến thức nghề nghiệp"}
              </p>

              <h1>{article.title}</h1>
              <p className="ci-knowledge-summary">{article.summary}</p>

              <div className="ci-knowledge-meta">
                {article.updatedAt ? (
                  <span>Cập nhật: {article.updatedAt}</span>
                ) : null}

                {article.reviewedAt ? (
                  <span>Rà soát: {article.reviewedAt}</span>
                ) : null}
              </div>
            </header>

            {article.keyFacts?.length ? (
              <section
                className="ci-knowledge-key-facts"
                aria-label="Thông tin nhanh"
              >
                {article.keyFacts.map((fact, index) => (
                  <article key={`${fact.label}-${index}`}>
                    <span>{fact.label}</span>
                    <strong>{fact.value}</strong>
                  </article>
                ))}
              </section>
            ) : null}

            <div className="ci-knowledge-content">
              {article.sections.map((section) => (
                <ArticleSection
                  key={section.id}
                  section={section}
                  linkState={linkState}
                />
              ))}
            </div>

            {relatedCareers.length ? (
              <section className="ci-knowledge-related">
                <div className="ci-knowledge-section-title">
                  <p>Nội dung liên quan</p>
                  <h2>Nghề liên quan</h2>
                </div>

                <ul className="ci-knowledge-related-careers">
                  {relatedCareers.map((career) => (
                    <li key={career.slug}>
                      <Link href={career.href}>
                        <span>{career.name}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {article.faq?.length ? (
              <section className="ci-knowledge-faq">
                <div className="ci-knowledge-section-title">
                  <p>Giải đáp nhanh</p>
                  <h2>Câu hỏi thường gặp</h2>
                </div>

                {article.faq.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </section>
            ) : null}

            <section className="ci-knowledge-editorial-note">
              <p className="ci-knowledge-editorial-note__title">
                Nguồn, biên tập và lưu ý sử dụng
              </p>

              {article.sources?.length ? (
                <p className="ci-knowledge-editorial-note__sources">
                  Nguồn biên tập:{" "}
                  {article.sources.map((source, index) => (
                    <span key={`${source.title}-${source.url ?? index}`}>
                      {index > 0 ? "; " : ""}
                      {source.url ? (
                        <a
                          href={source.url}
                          rel="nofollow noopener noreferrer"
                          target="_blank"
                        >
                          {source.title}
                        </a>
                      ) : (
                        source.title
                      )}
                    </span>
                  ))}
                  .
                </p>
              ) : null}

              <p>
                Nội dung được biên soạn nhằm hỗ trợ người đọc tìm hiểu cơ cấu
                tổ chức, chức năng bộ phận, quy trình, kỹ năng và các thay đổi
                thường gặp trong thị trường lao động. Thực tế có thể khác đáng
                kể tùy quy mô, phạm vi hoạt động, nhóm khách hàng, địa phương,
                mô hình quản trị và quy định nội bộ của từng tổ chức.
              </p>

              <p>
                Thông tin trên trang mang tính tham khảo và giải thích khái
                quát; không thay thế tư vấn chuyên môn, pháp lý, thuế, kế toán,
                kiểm toán, quản trị nhân sự hoặc tuyển dụng. Trước khi sử dụng
                thông tin cho quyết định chuyên môn, tổ chức hoặc tuân thủ,
                người đọc cần đối chiếu nguồn chính thức và trao đổi với chuyên
                gia có thẩm quyền phù hợp.
              </p>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
