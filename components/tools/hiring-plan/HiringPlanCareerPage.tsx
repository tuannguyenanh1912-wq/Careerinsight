import Link from "next/link";

import HiringPlanTool from "./HiringPlanTool";
import type { StaticHiringCareerData } from "@/lib/hiring-plan/static-loader";
import { uniqueStrings } from "@/lib/hiring-plan/static-loader";
import { buildHiringFaq } from "@/lib/hiring-plan/schema";

export default function HiringPlanCareerPage({ data }: { data: StaticHiringCareerData }) {
  const { profile, careerKnowledge, fieldKnowledge } = data;
  const skills = uniqueStrings([
    ...(careerKnowledge?.keySkills?.map((item) => item.title) ?? []),
    ...(profile.skills?.map((item) => item.name) ?? []),
    ...(fieldKnowledge?.hiringSignals ?? []),
  ]).slice(0, 8);
  const expectations = dedupeSimilar([
    ...(careerKnowledge?.employerExpectations ?? []),
    ...(profile.fit?.success_traits ?? []),
    ...(fieldKnowledge?.hiringSignals ?? []),
  ]).slice(0, 6);
  const redFlags = dedupeSimilar([
    ...(careerKnowledge?.avoidSignals ?? []),
    ...(careerKnowledge?.commonFailures ?? []),
    ...(profile.mistakes ?? []),
    ...(fieldKnowledge?.avoidSignals ?? []),
  ]).slice(0, 7);
  const interview = dedupeSimilar([
    ...(careerKnowledge?.interview?.map((item) => item.question) ?? []),
    ...(fieldKnowledge?.interviewThemes?.map((item) => item.question) ?? []),
  ]).slice(0, 6);
  const onboarding = dedupeSimilar([
    ...(careerKnowledge?.first90DaysFocus ?? []),
    ...(fieldKnowledge?.first90DaysFocus ?? []),
    ...(profile.path?.[0]?.next ?? []),
  ]).slice(0, 6);
  const tools = uniqueStrings(
    profile.tools
      ?.filter((group) => /phần mềm|công cụ/i.test(group.label))
      .flatMap((group) => group.items.map((item) => item.text)) ?? [],
  ).slice(0, 8);
  const faq = buildHiringFaq(data);

  return (
    <main id="ci-hiring-career-page">
      <section className="ci-hiring-seo-hero">
        <div className="ci-breadcrumb" aria-label="Breadcrumb">
          <Link
            href="/cong-cu"
            className="ci-breadcrumb-badge"
          >
            Công cụ nghề nghiệp
          </Link>

          <span
            className="ci-breadcrumb-separator"
            aria-hidden="true"
          >
            •
          </span>

          <span
            className="ci-breadcrumb-current"
            aria-current="page"
          >
            Kế hoạch tuyển dụng
          </span>
        </div>

        <span className="ci-hiring-seo-eyebrow">Kế hoạch tuyển dụng theo nghề</span>
        <h1>Kế hoạch tuyển dụng {profile.title}</h1>
        <p>{profile.lead}</p>

        <div className="ci-hiring-seo-actions">
          <a href="#tao-ke-hoach">Tạo kế hoạch tuyển dụng</a>
          <Link href={`/nghe-nghiep/${profile.slug}`}>Xem hồ sơ nghề</Link>
        </div>

        <div className="ci-hiring-seo-facts">
          <Fact label="Lĩnh vực" value={profile.context.field} />
          <Fact label="Số cấp độ tham khảo" value={`${profile.path?.length ?? 0} cấp độ`} />
          <Fact label="Năng lực chính" value={skills.slice(0, 3).join(" · ")} />
          <Fact label="Chất lượng dữ liệu" value={`${data.seoScore}/100`} />
        </div>
      </section>

      <section className="ci-hiring-seo-section" aria-labelledby="tom-tat-tuyen-dung">
        <div className="ci-hiring-seo-heading">
          <span>Tóm tắt</span>
          <h2 id="tom-tat-tuyen-dung">Nhà tuyển dụng nên tìm gì ở {profile.title}?</h2>
          <p>
            Phần này tổng hợp từ hồ sơ nghề đầy đủ, tri thức nghề theo vị trí và
            tri thức tuyển dụng chung của lĩnh vực.
          </p>
        </div>
        <div className="ci-hiring-seo-grid-3">
          <SeoListCard title="Năng lực nên ưu tiên" items={skills} />
          <SeoListCard title="Dấu hiệu ứng viên phù hợp" items={expectations} />
          <SeoListCard title="Dấu hiệu cần kiểm tra kỹ" items={redFlags} />
        </div>
      </section>

      <section className="ci-hiring-seo-section" aria-labelledby="cap-do-tuyen-dung">
        <div className="ci-hiring-seo-heading">
          <span>Cấp độ</span>
          <h2 id="cap-do-tuyen-dung">Chọn đúng cấp độ tuyển dụng</h2>
          <p>
            Không nên dùng một JD cho mọi cấp độ. Phạm vi công việc, mức tự chủ,
            tiêu chí đánh giá và thu nhập cần thay đổi theo từng nấc nghề nghiệp.
          </p>
        </div>
        <div className="ci-hiring-level-grid">
          {(profile.path ?? []).map((level) => (
            <article key={level.key ?? level.title}>
              <span>{level.income ?? "Thu nhập theo năng lực"}</span>
              <h3>{level.title}</h3>
              <p>{level.desc}</p>
              <ul>
                {(level.skills ?? []).slice(0, 4).map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="tao-ke-hoach" className="ci-hiring-tool-shell" aria-labelledby="cong-cu-lap-ke-hoach">
        <div className="ci-hiring-seo-heading">
          <span>Công cụ tương tác</span>
          <h2 id="cong-cu-lap-ke-hoach">Tạo kế hoạch tuyển dụng {profile.title}</h2>
          <p>
            Nghề và lĩnh vực đã được chọn sẵn. Bạn chỉ cần chọn cấp độ, bối cảnh
            doanh nghiệp, điểm nghẽn hiện tại và dán JD nếu đã có bản nháp.
          </p>
        </div>
        <HiringPlanTool initialFieldSlug={profile.fieldSlug} initialCareerSlug={profile.slug} showHero={false} />
      </section>

      <section className="ci-hiring-seo-section" aria-labelledby="phong-van-onboarding">
        <div className="ci-hiring-seo-heading">
          <span>Đánh giá và hội nhập</span>
          <h2 id="phong-van-onboarding">Phỏng vấn và 90 ngày đầu</h2>
        </div>
        <div className="ci-hiring-seo-grid-2">
          <SeoListCard title="Câu hỏi phỏng vấn nên dùng" items={interview} />
          <SeoListCard title="Trọng tâm 90 ngày đầu" items={onboarding} />
        </div>
        {tools.length > 0 && (
          <div className="ci-hiring-tool-tags" aria-label="Công cụ và phần mềm thường gặp">
            <b>Phần mềm và công cụ thường gặp:</b>
            {tools.map((item) => <span key={item}>{item}</span>)}
          </div>
        )}
      </section>

      <section className="ci-hiring-seo-section" aria-labelledby="faq-tuyen-dung">
        <div className="ci-hiring-seo-heading">
          <span>FAQ</span>
          <h2 id="faq-tuyen-dung">Câu hỏi thường gặp khi tuyển {profile.title}</h2>
        </div>
        <div className="ci-hiring-faq-list">
          {faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ci-hiring-related-links" aria-labelledby="lien-ket-lien-quan">
        <div className="ci-hiring-related-heading">
          <span>Khám phá thêm</span>
          <h2 id="lien-ket-lien-quan">Tiếp tục tìm hiểu về {profile.title}</h2>
          <p>Chọn nội dung phù hợp với việc đánh giá nghề, phát triển đội ngũ hoặc chuẩn bị cho ứng viên.</p>
        </div>
        <div className="ci-hiring-related-actions">
          <Link href={`/nghe-nghiep/${profile.slug}`}>Xem hồ sơ nghề</Link>
          <Link href={profile.context.fieldUrl}>Khám phá lĩnh vực</Link>
          <Link href={`/cong-cu/ke-hoach-thang-tien/${profile.slug}`}>Lập kế hoạch thăng tiến</Link>
          <Link href={`/cong-cu/ke-hoach-xin-viec/${profile.slug}`}>Chuẩn bị kế hoạch xin việc</Link>
        </div>
      </section>
    </main>
  );
}

function dedupeSimilar(items: string[]) {
  const result: string[] = [];

  for (const item of uniqueStrings(items)) {
    const normalized = item
      .toLocaleLowerCase("vi")
      .replace(/[^a-z0-9à-ỹ\s]/gi, " ")
      .replace(/\s+/g, " ")
      .trim();

    const isDuplicate = result.some((existing) => {
      const other = existing
        .toLocaleLowerCase("vi")
        .replace(/[^a-z0-9à-ỹ\s]/gi, " ")
        .replace(/\s+/g, " ")
        .trim();

      return normalized === other || normalized.includes(other) || other.includes(normalized);
    });

    if (!isDuplicate) result.push(item);
  }

  return result;
}

function Fact({ label, value }: { label: string; value: string }) {
  return <div><span>{label}</span><b>{value || "Đang cập nhật"}</b></div>;
}

function SeoListCard({
  title,
  items,
  ordered = false,
}: {
  title: string;
  items: string[];
  ordered?: boolean;
}) {
  const List = ordered ? "ol" : "ul";
  return (
    <article className="ci-hiring-seo-card">
      <h3>{title}</h3>
      <List>{items.map((item) => <li key={item}>{item}</li>)}</List>
    </article>
  );
}
