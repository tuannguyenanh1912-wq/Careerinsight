"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { evaluateAiCareer } from "@/lib/ai-career/engine";
import type {
  AiCareerField,
  AiCareerProfile,
  CareerLevel,
  WorkType,
} from "@/lib/ai-career/types";

type Props = { fields: AiCareerField[]; profiles: AiCareerProfile[]; initialCareerSlug?: string };
const workOptions: { value: WorkType; label: string }[] = [
  { value: "routine", label: "Việc lặp lại theo quy trình" },
  { value: "analysis", label: "Phân tích dữ liệu / báo cáo" },
  { value: "people", label: "Làm việc với con người" },
  { value: "creative", label: "Sáng tạo / nội dung" },
  { value: "field", label: "Hiện trường / thao tác thực tế" },
];
const levelOptions: { value: CareerLevel; label: string }[] = [
  { value: "student", label: "Sinh viên / mới vào nghề" },
  { value: "junior", label: "Junior / nhân viên" },
  { value: "mid", label: "Mid-level / chuyên viên" },
  { value: "senior", label: "Senior / quản lý nhỏ" },
  { value: "lead", label: "Lead / quản lý" },
];

export default function AiCareerTool({
  fields,
  profiles,
  initialCareerSlug,
}: Props) {
  const initial = fields
    .flatMap((field) => field.careers)
    .find((career) => career.slug === initialCareerSlug);
  const [fieldSlug, setFieldSlug] = useState(initial?.fieldSlug ?? "");
  const [careerSlug, setCareerSlug] = useState(initial?.slug ?? "");
  const [workType, setWorkType] = useState<WorkType | "">("");
  const [level, setLevel] = useState<CareerLevel | "">("");
  const [mainTask, setMainTask] = useState<WorkType | "">("");
  const [submitted, setSubmitted] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const field = fields.find((x) => x.slug === fieldSlug);
  const career = field?.careers.find((x) => x.slug === careerSlug);
  const profile = profiles.find((x) => x.slug === careerSlug);
  const result =
    career && workType && level && mainTask
      ? evaluateAiCareer({
        profile,
        workType,
        level,
        mainTask,
      })
      : null;

  const submit = () => {
    if (!result) return;
    setSubmitted(true);
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const reset = () => { setFieldSlug(""); setCareerSlug(""); setWorkType(""); setLevel(""); setMainTask(""); setSubmitted(false); };

  return <div id="ci-ai-career">
    <section className="ci-tool-hero">
      <div className="ci-page-breadcrumb" aria-label="Breadcrumb">
        <Link
          href="/cong-cu"
          className="ci-page-breadcrumb__badge"
        >
          Công cụ nghề nghiệp
        </Link>

        <span
          className="ci-page-breadcrumb__separator"
          aria-hidden="true"
        >
          •
        </span>

        <span
          className="ci-page-breadcrumb__current"
          aria-current="page"
        >
          AI và nghề nghiệp
        </span>
      </div>
      <h1>AI ảnh hưởng nghề của bạn như thế nào?</h1>
      <p>Chọn nghề, cấp độ và phần việc chính để xem AI có thể hỗ trợ điều gì, giá trị nào vẫn cần con người và bạn nên nâng cấp kỹ năng ra sao.</p>
    </section>

    <section className="ci-tool-panel">
      <div className="ci-section-head"><h2>Đánh giá tác động và cơ hội từ AI</h2><p>Kết quả sử dụng dữ liệu hồ sơ nghề của CareerInsight.vn kết hợp với đặc điểm công việc bạn lựa chọn.</p></div>
      <div className="ci-form-grid">
        <label className="ci-native-field"><span>Lĩnh vực nghề nghiệp</span><select value={fieldSlug} onChange={(e) => { setFieldSlug(e.target.value); setCareerSlug(""); setSubmitted(false); }}><option value="">Chưa chọn lĩnh vực</option>{fields.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}</select></label>
        <label className={`ci-native-field ${!field ? "is-disabled" : ""}`}><span>Nghề nghiệp</span><select disabled={!field} value={careerSlug} onChange={(e) => { setCareerSlug(e.target.value); setSubmitted(false); }}><option value="">Chưa chọn nghề</option>{field?.careers.map((x) => <option key={x.slug} value={x.slug}>{x.title}</option>)}</select></label>
        <label className="ci-native-field"><span>Tính chất công việc chính</span><select value={workType} onChange={(e) => { setWorkType(e.target.value as WorkType); setSubmitted(false); }}><option value="">Chưa chọn</option>{workOptions.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}</select></label>
        <label className="ci-native-field"><span>Cấp độ hiện tại</span><select value={level} onChange={(e) => { setLevel(e.target.value as CareerLevel); setSubmitted(false); }}><option value="">Chưa chọn</option>{levelOptions.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}</select></label>
      </div>
      <div className="ci-ai-box"><h3>Phần việc bạn làm nhiều nhất hiện nay</h3><div className="ci-choice-grid">{workOptions.map((x) => <button key={x.value} type="button" className={mainTask === x.value ? "is-selected" : ""} onClick={() => { setMainTask(x.value); setSubmitted(false); }}>{x.label}</button>)}</div></div>
      <div className="ci-actions"><button type="button" onClick={submit} disabled={!result}>Xem báo cáo AI nghề nghiệp</button><button type="button" className="ci-secondary-btn" onClick={reset}>Làm lại</button></div>
    </section>

    {submitted && result && career ? <div ref={resultRef} className="ci-result">
      <section className="ci-result-hero"><span className="ci-eyebrow">AI Career Intelligence</span><h2>{career.title}</h2><p>{result.summary}</p><div className="ci-score-grid">
        {[["AI Impact Score", result.impactScore, result.impactLabel], ["AI Opportunity", result.opportunityScore, "Cơ hội tăng năng suất"], ["AI Readiness", result.readinessScore, `Độ tin cậy: ${result.confidenceLabel}`]].map(([label, score, text]) => <article className="ci-score-card" key={String(label)}><span>{label}</span><strong>{score}/100</strong><b>{text}</b><div className="ci-meter"><i style={{ width: `${score}%` }} /></div></article>)}
      </div></section>

      <section className="ci-result-module"><h2>Vì sao AI cho điểm này?</h2><div className="ci-grid-2"><article className="ci-info-card"><h3>Cơ sở đánh giá</h3><ul>{result.reasons.map((x) => <li key={x}>{x}</li>)}</ul></article><article className="ci-info-card"><h3>Cách hiểu đúng</h3><p>Điểm cao không có nghĩa nghề sẽ biến mất. Nó cho thấy tiêu chuẩn năng suất, cách làm việc và phạm vi trách nhiệm sẽ thay đổi.</p></article></div></section>

      <section className="ci-result-module"><h2>AI có thể làm gì và con người vẫn phải làm gì?</h2><div className="ci-grid-2"><article className="ci-info-card ci-ai-side"><h3>AI có thể hỗ trợ</h3><ul>{result.aiCanDo.map((x) => <li key={x}>{x}</li>)}</ul></article><article className="ci-info-card ci-human-side"><h3>Giá trị con người vẫn quan trọng</h3><ul>{result.humanValue.map((x) => <li key={x}>{x}</li>)}</ul></article></div></section>

      <section className="ci-result-module"><h2>Timeline tác động</h2><div className="ci-timeline-grid">{result.timeline.map((x) => <article className="ci-timeline-card" key={x.label}><span>{x.label}</span><strong>{x.score}/100</strong><div className="ci-meter"><i style={{ width: `${x.score}%` }} /></div><p>{x.description}</p></article>)}</div></section>

      <section className="ci-result-module"><h2>Kỹ năng và công cụ nên chuẩn bị</h2><div className="ci-grid-2"><article className="ci-info-card"><h3>Kỹ năng ưu tiên</h3><div className="ci-tags">{result.skillsToBuild.map((x) => <span key={x}>{x}</span>)}</div></article><article className="ci-info-card"><h3>Công cụ nên thử</h3><div className="ci-tags">{result.recommendedTools.map((x) => <span key={x}>{x}</span>)}</div></article></div></section>

      <section className="ci-result-module"><h2>Lộ trình thích nghi 180 ngày</h2><div className="ci-roadmap-grid">{result.roadmap.map((x, i) => <article className="ci-action-card" key={x.period}><span className="ci-step-no">{i + 1}</span><small>{x.period}</small><h3>{x.title}</h3><p>{x.description}</p></article>)}</div></section>

      {profile?.transitions.length ? <section className="ci-result-module"><h2>Hướng phát triển hoặc chuyển dịch vai trò</h2><div className="ci-grid-3">{profile.transitions.slice(0, 3).map((x) => <Link className="ci-transition-card" key={x.url} href={x.url}><h3>{x.title}</h3><p>{x.desc}</p><span>Xem nghề →</span></Link>)}</div></section> : null}

      <section className="ci-result-cta"><Link href={career.careerUrl}>Xem hồ sơ nghề {career.title}</Link><Link href={`/cong-cu/ke-hoach-thang-tien?career=${career.slug}`}>Lập kế hoạch thăng tiến</Link><Link href={`/cong-cu/so-sanh-nghe?career=${career.slug}`}>So sánh với nghề khác</Link></section>
    </div> : null}
  </div>;
}