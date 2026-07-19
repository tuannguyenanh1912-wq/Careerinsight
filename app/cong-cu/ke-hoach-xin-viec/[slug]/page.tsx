import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import fields from "@/data/fields.json";
import JobPlanTool from "@/components/tools/job-plan/JobPlanTool";
import {
  getAllJobPlans,
  getIndexableJobPlanSlugs,
  getJobPlanBySlug,
} from "@/lib/job-plan/loader";
import {
  buildJobPlanMetadata,
  buildJobPlanSchemas,
  buildJobPlanSeoView,
} from "@/lib/job-plan/seo";
import type { FieldIndexItem, JobPlanData } from "@/types/job-plan";
import "@/styles/job-plan-tool.css";

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return getIndexableJobPlanSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plan = getJobPlanBySlug(slug);
  return plan ? buildJobPlanMetadata(plan) : {};
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default async function StaticJobPlanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plan = getJobPlanBySlug(slug);

  if (!plan || !plan.staticSeo || !plan.seoEngine) notFound();

  const allPlans = getAllJobPlans();
  const view = buildJobPlanSeoView(plan, allPlans);
  const schemas = buildJobPlanSchemas(plan);
  const fieldItems = fields as FieldIndexItem[];

  return (
    <>
      {schemas.map((schema, index) => (
        <JsonLd key={index} data={schema} />
      ))}

      <main>
        <div className="ci-job-plan-static">
          <section className="ci-static-hero">
            <div className="ci-static-breadcrumb">
              <Link href="/cong-cu">Công cụ nghề nghiệp</Link>
              <span>•</span>
              <Link href="/cong-cu/ke-hoach-xin-viec">Kế hoạch xin việc</Link>
              <span>•</span>
              <span>{plan.careerTitle}</span>
            </div>
            <span className="ci-static-eyebrow">{plan.fieldName}</span>
            <h1>Kế hoạch xin việc {plan.careerTitle}</h1>
            <p>{plan.staticSeo.summary}</p>

            <div className="ci-static-facts">
              {view.quickFacts.map((fact) => (
                <article key={fact.key} data-tone={fact.tone}>
                  <span>{fact.label}</span>
                  <b>{fact.value}</b>
                  {fact.rating && (
                    <div className="ci-rating" aria-label={`${fact.rating} trên 5`}>
                      {Array.from({ length: 5 }, (_, index) => (
                        <i key={index} className={index < fact.rating! ? "is-on" : ""} />
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="ci-static-quick-answer">
            <span>Trả lời nhanh</span>
            <h2>Trong 30 giây: xin việc {plan.careerTitle} cần gì?</h2>
            <p>{view.quickAnswer}</p>
          </section>

          <section className="ci-static-intro">
            <h2>Nhà tuyển dụng {plan.careerTitle} đánh giá điều gì?</h2>
            <div className="ci-static-copy-grid">
              <article>
                <h3>Tiêu chí tuyển dụng</h3>
                <p>{plan.staticSeo.hiringFocus}</p>
              </article>
              <article>
                <h3>Thách thức thường gặp</h3>
                <p>{plan.staticSeo.mainChallenge}</p>
              </article>
              <article>
                <h3>Cách chuẩn bị hiệu quả</h3>
                <p>{plan.staticSeo.preparationAdvice}</p>
              </article>
            </div>
          </section>

          <section className="ci-static-fit">
            <div className="ci-fit-card ci-fit-card--yes">
              <h2>Ai phù hợp với nghề {plan.careerTitle}?</h2>
              <ul>{view.fitSignals.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="ci-fit-card ci-fit-card--no">
              <h2>Cần cân nhắc nếu bạn...</h2>
              <ul>{view.avoidSignals.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </section>

          <section className="ci-static-skills">
            <h2>Kỹ năng cốt lõi cần chứng minh</h2>
            <p>
              Nhà tuyển dụng cần thấy các kỹ năng này qua dự án, tình huống hoặc
              kết quả thực tế, không chỉ qua danh sách trong CV.
            </p>
            <div>
              {view.keySkills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </section>

          <section className="ci-static-intro">
            <h2>Bằng chứng, phỏng vấn và lỗi cần tránh</h2>
            <div className="ci-static-grid">
              <EvidenceList items={plan.evidence} />
              <StaticList
                title="Trọng tâm phỏng vấn"
                intro="Đây là các chủ đề nhà tuyển dụng thường dùng để kiểm tra mức độ hiểu nghề và khả năng xử lý tình huống."
                items={plan.interviewFocus}
                tone="purple"
              />
              <StaticList
                title="Lỗi cần tránh"
                intro="Những lỗi dưới đây có thể làm hồ sơ mất điểm dù ứng viên có nền tảng phù hợp."
                items={plan.commonMistakes}
                tone="red"
              />
            </div>
          </section>
        </div>

        <JobPlanTool
          fields={fieldItems}
          initialCareerSlug={plan.careerSlug}
          showHero={false}
        />

        <div className="ci-job-plan-static">
          <section className="ci-static-roadmap">
            <h2>Checklist xin việc {plan.careerTitle}</h2>
            <p>
              Hoàn thành theo điều kiện thay vì chạy theo một mốc thời gian cứng.
              Công cụ phía trên sẽ cá nhân hóa thứ tự ưu tiên theo thông tin bạn cung cấp.
            </p>

            <div className="ci-static-stage-list">
              {plan.stages
                .slice()
                .sort((a, b) => a.order - b.order)
                .map((stage) => (
                  <article key={stage.key} className="ci-static-stage">
                    <div className="ci-static-stage-head">
                      <span>Giai đoạn {stage.order}</span>
                      <small>{stage.estimatedTime}</small>
                    </div>
                    <h3>{stage.title}</h3>
                    <p className="ci-static-stage-goal"><b>Mục tiêu:</b> {stage.goal}</p>

                    <h4>Checklist</h4>
                    <ul>
                      {stage.tasks.map((task) => (
                        <li key={task.key}>
                          <b>{task.title}</b>
                          <span>{task.description}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="ci-static-completion">
                      <b>Điều kiện hoàn thành</b>
                      <ul>
                        {stage.completionCriteria.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>

                    <div className="ci-static-outcome">
                      <b>Kết quả mong đợi</b>
                      <p>{view.expectedResults[stage.key]}</p>
                    </div>
                  </article>
                ))}
            </div>
          </section>

          <section className="ci-static-faq">
            <h2>Câu hỏi thường gặp về xin việc {plan.careerTitle}</h2>
            <div className="ci-static-faq-list">
              {view.faq.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="ci-static-related-careers">
            <h2>Nghề liên quan</h2>
            <div>
              {view.relatedCareers.map((related) => (
                <Link
                  key={related.careerSlug}
                  href={`/cong-cu/ke-hoach-xin-viec/${related.careerSlug}`}
                >
                  <b>{related.careerTitle}</b>
                  <span>{related.fieldName}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="ci-static-links">
            <h2>Công cụ và nội dung liên quan</h2>
            <div>
              <Link href={plan.careerUrl}>Hồ sơ nghề</Link>
              <Link href={plan.fieldUrl}>Lĩnh vực liên quan</Link>
              <Link href="/cong-cu/so-sanh-nghe">So sánh nghề</Link>
              <Link href={`/cong-cu/ke-hoach-thang-tien/${plan.careerSlug}`}>Kế hoạch thăng tiến</Link>
              <Link href="/cong-cu/dinh-huong-nghe-nghiep">Định hướng nghề</Link>
              <Link href="/cong-cu/ke-hoach-chuyen-nghe">Kế hoạch chuyển nghề</Link>
              <Link href="/nghe-nghiep-va-ai">Nghề nghiệp và AI</Link>
            </div>
          </section>

          <section className="ci-static-eeat">
  <div>
    <span>Cơ sở xây dựng nội dung</span>

    <ul>
      <li>Hồ sơ nghề và dữ liệu nghề nghiệp trên CareerInsight.vn</li>
      <li>Các yêu cầu phổ biến trong mô tả tuyển dụng (JD)</li>
      <li>Lộ trình kỹ năng và năng lực theo từng cấp độ nghề</li>
    </ul>
  </div>

  <div>
    <span>Cập nhật gần nhất</span>

    <b>{formatDate(view.reviewedAt)}</b>

    <p>
      Thông tin được xây dựng nhằm hỗ trợ định hướng và chuẩn bị hồ sơ.
      Khi ứng tuyển, bạn nên đối chiếu với mô tả công việc và yêu cầu cụ thể
      của từng doanh nghiệp.
    </p>
  </div>
</section>

          <section className="ci-static-final-cta">
            <h2>Bạn đã sẵn sàng tạo kế hoạch riêng?</h2>
            <p>
              Quay lại công cụ, chọn kinh nghiệm và điểm yếu để nhận thứ tự ưu tiên
              phù hợp với tình trạng hiện tại.
            </p>
            <a href="#ci-job-plan">Tạo kế hoạch xin việc</a>
          </section>
        </div>
      </main>
    </>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

function EvidenceList({
  items,
}: {
  items: Array<{ key: string; title: string; description: string }>;
}) {
  return (
    <article className="ci-static-list ci-static-list--blue">
      <h3>Bằng chứng năng lực</h3>
      <p>Nhà tuyển dụng thường đánh giá ứng viên qua những bằng chứng cụ thể dưới đây.</p>
      <ul>
        {items.map((item) => (
          <li key={item.key}>
            <b>{item.title}</b>
            <span>{item.description}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function StaticList({
  title,
  intro,
  items,
  tone,
}: {
  title: string;
  intro: string;
  items: string[];
  tone: "purple" | "red";
}) {
  return (
    <article className={`ci-static-list ci-static-list--${tone}`}>
      <h3>{title}</h3>
      <p>{intro}</p>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </article>
  );
}
