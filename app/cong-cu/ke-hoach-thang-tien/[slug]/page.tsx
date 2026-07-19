import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";

import {
  getAllCareerGrowthSlugs,
  getCareerGrowthData,
} from "@/lib/career-growth/loader";
import { buildCareerGrowthSchema } from "@/lib/career-growth/schema";
import type { CareerPathItem } from "@/lib/career-growth/types";

const SITE_URL = "https://careerinsight.vn";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getAllCareerGrowthSlugs();
  return slugs.map((slug) => ({ slug }));
}

function formatPath(path: CareerPathItem[]): string {
  return path.map((item) => item.title).join(" → ");
}

function cleanIncome(value?: string): string {
  if (!value) return "Đang cập nhật";
  const normalized = value.trim();
  const match = normalized.match(
    /[\d,.]+(?:\s*[–—-]\s*[\d,.]+\+?)?\s*triệu\/tháng/i
  );
  if (match?.[0]) return match[0].replace(/\s+/g, " ").trim();
  return normalized
    .split(/\s*(?:\(|;|, gồm|gồm lương|tùy quy mô)/i)[0]
    .trim();
}

function parseYearRange(value?: string): readonly [number, number] | null {
  if (!value) return null;
  const numbers = value.match(/\d+/g)?.map(Number) ?? [];
  if (numbers.length >= 2) return [numbers[0], numbers[1]] as const;
  if (numbers.length === 1) return [numbers[0], numbers[0]] as const;
  return null;
}

function getTotalTime(path: CareerPathItem[]): string | null {
  const promotionSteps = path.slice(1);
  if (!promotionSteps.length) return null;

  let min = 0;
  let max = 0;

  for (const item of promotionSteps) {
    const range = parseYearRange(item.years);
    if (!range) return null;
    min += range[0];
    max += range[1];
  }

  return min === max ? `${min} năm` : `${min}–${max} năm`;
}

function getPromotionStages(path: CareerPathItem[]) {
  return path.slice(0, -1).map((from, index) => {
    const to = path[index + 1];
    return {
      from,
      to,
      years: to.years,
      stageNumber: index + 1,
      isFirst: index === 0,
      isLast: index === path.length - 2,
    };
  });
}

function getStageLabel({
  stageNumber,
  isFirst,
  isLast,
}: {
  stageNumber: number;
  isFirst: boolean;
  isLast: boolean;
}) {
  if (isFirst) return "Giai đoạn gần nhất";
  if (isLast) return "Giai đoạn về đích";
  return `Giai đoạn ${stageNumber}`;
}

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const career = await getCareerGrowthData(slug);

  if (!career) {
    return {
      title: "Không tìm thấy kế hoạch thăng tiến | CareerInsight.vn",
      robots: { index: false, follow: false },
    };
  }

  const first = career.path.at(0);
  const last = career.path.at(-1);
  const title = `Kế hoạch thăng tiến nghề ${career.title} | CareerInsight.vn`;
  const description =
    first && last
      ? `Lộ trình thăng tiến nghề ${career.title} từ ${first.title} đến ${last.title}: thời gian từng chặng, thu nhập, kỹ năng, nhiệm vụ và điều kiện phát triển.`
      : `Xem lộ trình, thời gian, thu nhập và kỹ năng cần thiết để thăng tiến trong nghề ${career.title}.`;
  const canonical = `${SITE_URL}/cong-cu/ke-hoach-thang-tien/${slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "CareerInsight.vn",
      locale: "vi_VN",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CareerGrowthStaticPage({ params }: PageProps) {
  const { slug } = await params;
  const career = await getCareerGrowthData(slug);

  if (!career || !Array.isArray(career.path) || career.path.length === 0) {
    notFound();
  }

  const first = career.path[0];
  const last = career.path[career.path.length - 1];
  const totalTime = getTotalTime(career.path);
  const stages = getPromotionStages(career.path);
  const schema = buildCareerGrowthSchema(career);

  const toolUrl = "/cong-cu/ke-hoach-thang-tien";
  const careerProfileUrl = `/nghe-nghiep/${slug}`;
  const compareUrl = "/cong-cu/so-sanh-nghe";

  return (
    <main id="ci-growth-tool">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      <section className="ci-tool-hero">
        <nav className="ci-context-row" aria-label="Breadcrumb">
          <Link href="/cong-cu" className="ci-context-pill">
            Công cụ nghề nghiệp
          </Link>
          <span aria-hidden="true">•</span>
          <Link href={toolUrl} className="ci-context-text">
            Kế hoạch thăng tiến
          </Link>
          <span aria-hidden="true">•</span>
          <span className="ci-context-text">{career.title}</span>
        </nav>

        <h1>Kế hoạch thăng tiến nghề {career.title}</h1>
        <p>
          {career.lead ||
            `Khám phá các nấc phát triển, thời gian tích lũy, thu nhập và năng lực cần thiết để tiến xa hơn trong nghề ${career.title}.`}
        </p>
      </section>

      <div className="ci-result-wrap">
        <section className="ci-result-hero">
          <div className="ci-result-top">
            <div>
              <span className="ci-kicker">Tóm tắt lộ trình</span>
              <h2>
                {first.title} → {last.title}
              </h2>
              <p>
                Lộ trình gồm {career.path.length} nấc nghề nghiệp và{" "}
                {stages.length} chặng phát triển. Thời gian thực tế có thể thay
                đổi theo năng lực, quy mô tổ chức và cơ hội bổ nhiệm.
              </p>
            </div>
          </div>

          <div className="ci-metric-row ci-metric-row-v7">
            <div className="ci-metric-card">
              <span>Lĩnh vực</span>
              <b>{career.context?.field || "Đang cập nhật"}</b>
            </div>
            <div className="ci-metric-card">
              <span>Số nấc nghề nghiệp</span>
              <b>{career.path.length} nấc</b>
            </div>
            <div className="ci-metric-card">
              <span>Tổng thời gian tham khảo</span>
              <b>{totalTime || "Đang cập nhật"}</b>
            </div>
            <div className="ci-metric-card">
              <span>Vị trí cấp cao</span>
              <b>{last.title}</b>
            </div>
            <div className="ci-metric-card">
              <span>Thu nhập cấp cao</span>
              <b>{cleanIncome(last.income)}</b>
            </div>
            <div className="ci-metric-card">
              <span>Nghề nghiệp</span>
              <b>{career.title}</b>
            </div>
          </div>

          <div className="ci-ladder-panel-v7 is-long">
            {totalTime ? (
              <div className="ci-ladder-total-v">
                <div>
                  <span>Tổng thời gian tham khảo</span>
                  <strong>{totalTime}</strong>
                </div>
                <small>
                  Từ {first.title} đến {last.title}
                </small>
              </div>
            ) : null}

            <div className="ci-ladder-vertical">
              {career.path.map((item, index) => {
                const isCurrent = index === 0;
                const isTarget = index === career.path.length - 1;
                const nextItem = career.path[index + 1];

                return (
                  <Fragment key={item.key}>
                    <div
                      className={[
                        "ci-ladder-v-row",
                        isCurrent ? "is-current" : "",
                        isTarget ? "is-target" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <span className="ci-ladder-v-dot" aria-hidden="true" />

                      <div className="ci-ladder-v-card">
                        <span className="ci-ladder-role">
                          {isCurrent
                            ? "Vị trí khởi đầu"
                            : isTarget
                              ? "Vị trí cấp cao"
                              : "Vị trí trung gian"}
                        </span>
                        <strong>{item.title}</strong>
                        {item.income ? (
                          <span className="ci-ladder-income">
                            {cleanIncome(item.income)}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    {nextItem ? (
                      <div className="ci-ladder-v-segment">
                        <span className="ci-ladder-v-arrow" aria-hidden="true" />
                        {nextItem.years ? (
                          <span className="ci-ladder-v-years">
                            {nextItem.years}
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                  </Fragment>
                );
              })}
            </div>

            <div className="ci-ladder-caption">
              Lộ trình tổng quan: {formatPath(career.path)}
            </div>
          </div>
        </section>

        <section className="ci-result-module is-soft">
          <div className="ci-module-head">
            <div>
              <h2>Các chặng thăng tiến trong nghề {career.title}</h2>
              <p>
                Mỗi chặng thể hiện bước chuyển từ vị trí hiện tại sang nấc kế
                tiếp, cùng với kỹ năng và điều kiện cần chuẩn bị.
              </p>
            </div>
          </div>

          <div className="ci-phase-grid">
            {stages.map((stage) => (
              <article
                className="ci-phase-card"
                key={`${stage.from.key}-${stage.to.key}`}
              >
                <div className="ci-phase-label">{getStageLabel(stage)}</div>
                <h3>
                  {stage.from.title} → {stage.to.title}
                </h3>
                {stage.years ? <b>{stage.years}</b> : null}
                {stage.to.insight ? (
                  <p>{stage.to.insight}</p>
                ) : stage.to.desc ? (
                  <p>{stage.to.desc}</p>
                ) : null}

                {Array.isArray(stage.to.next) && stage.to.next.length > 0 ? (
                  <>
                    <h4>Điều kiện cần chuẩn bị</h4>
                    <ul className="ci-bullet-list">
                      {stage.to.next.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                ) : null}

                {stage.to.skills?.length ? (
                  <>
                    <h4>Kỹ năng trọng tâm</h4>
                    <ul className="ci-bullet-list">
                      {stage.to.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        {career.tools?.length ? (
          <section className="ci-result-module is-soft">
            <div className="ci-module-head">
              <div>
                <h2>Công cụ, phần mềm và chứng chỉ nên chuẩn bị</h2>
                <p>
                  Các mục có liên kết có thể dẫn tới khóa học, phần mềm hoặc tài
                  nguyên phù hợp.
                </p>
              </div>
            </div>

            <div className="ci-grid-2">
              {career.tools.map((group) => (
                <article className="ci-info-box" key={group.label}>
                  <b>{group.label}</b>
                  <ul className="ci-bullet-list">
                    {group.items.map((item) => (
                      <li key={`${group.label}-${item.text}`}>
                        {item.url ? (
                          isExternalUrl(item.url) ? (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer sponsored"
                              className="ci-resource-link"
                            >
                              {item.text}
                            </a>
                          ) : (
                            <Link href={item.url} className="ci-resource-link">
                              {item.text}
                            </Link>
                          )
                        ) : (
                          <span>{item.text}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {career.transitions?.length ? (
          <section className="ci-result-module">
            <div className="ci-module-head">
              <div>
                <h2>Hướng chuyển ngang liên quan</h2>
                <p>
                  Khi lộ trình thăng tiến thẳng chưa phù hợp, các nghề liên quan
                  có thể mở rộng phạm vi chuyên môn và cơ hội phát triển.
                </p>
              </div>
            </div>

            <div className="ci-grid-2 ci-transition-grid">
              {career.transitions.map((item) => (
                <Link
                  href={item.url}
                  className="ci-info-box ci-transition-card"
                  key={item.url}
                >
                  <strong>{item.title}</strong>
                  {item.desc ? <p>{item.desc}</p> : null}
                  <span className="ci-transition-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {career.faq?.length ? (
          <section className="ci-result-module is-soft">
            <div className="ci-module-head">
              <div>
                <h2>Câu hỏi thường gặp về lộ trình {career.title}</h2>
              </div>
            </div>

            <div className="ci-grid-2">
              {career.faq.map(([question, answer]) => (
                <article className="ci-info-box" key={question}>
                  <b>{question}</b>
                  <p>{answer}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <section className="ci-result-module ci-cta-module">
          <div className="ci-module-head">
            <div>
              <h2>Tạo kế hoạch theo vị trí hiện tại của bạn</h2>
              <p>
                Chọn vị trí hiện tại và vị trí mục tiêu để xem lộ trình phù hợp
                với chặng nghề nghiệp của riêng bạn.
              </p>
            </div>
          </div>

          <div className="ci-footer-actions">
            <Link href={toolUrl} className="ci-main-btn">
              Mở công cụ kế hoạch thăng tiến
            </Link>
            <Link href={careerProfileUrl} className="ci-link-btn">
              Xem hồ sơ nghề {career.title}
            </Link>
            <Link href={compareUrl} className="ci-link-btn">
              So sánh nghề
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
