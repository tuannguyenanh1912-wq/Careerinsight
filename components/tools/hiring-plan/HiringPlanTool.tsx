"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { Badge, Icon, type IconName } from "./Icons";
import {
  COMPANY_OPTIONS,
  getHiringProfile,
  HIRING_FIELDS,
  LEVEL_OPTIONS,
} from "@/lib/hiring-plan/loader";
import {
  buildInterviewQuestions,
  buildSourcing,
  buildSuggestedJd,
  calculateHiringDifficulty,
  getPainContent,
  reviewJd,
} from "@/lib/hiring-plan/engine";
import type {
  CompanyContext,
  HiringLevel,
  HiringPain,
  SelectOption,
} from "@/types/hiring-plan";


interface SelectFieldProps<T extends string> {
  label: string;
  icon: IconName;
  placeholder: string;
  value: T | "";
  options: SelectOption<T>[];
  disabled?: boolean;
  onChange: (value: T, label: string) => void;
}

function SelectField<T extends string>({
  label,
  icon,
  placeholder,
  value,
  options,
  disabled = false,
  onChange,
}: SelectFieldProps<T>) {
  const [open, setOpen] = useState(false);
  const selected = options.find((option) => option.value === value);

  return (
    <div className={`ci-custom-field${disabled ? " is-disabled" : ""}${selected ? " is-selected" : ""}${open ? " is-open is-active" : ""}`}>
      <div className="ci-custom-label">
        <span className="ci-label-icon"><Icon name={icon} /></span>
        <span>{label}</span>
      </div>
      <button className="ci-select-trigger" type="button" onClick={() => !disabled && setOpen((current) => !current)} aria-expanded={open}>
        <span className="ci-selected-value">{selected?.label ?? placeholder}</span>
        <Icon name="chevron" />
      </button>
      <div className="ci-select-menu">
        <div className="ci-menu-hint">Hãy chọn {label.toLowerCase()}</div>
        <div className="ci-menu-separator" />
        <div className="ci-options">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`ci-option${option.value === value ? " is-current" : ""}`}
              onClick={() => {
                onChange(option.value, option.label);
                setOpen(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return <div className="ci-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>;
}

const PAINS: Array<{ value: HiringPain; label: string; icon: IconName }> = [
  { value: "jd", label: "Chưa rõ JD", icon: "file" },
  { value: "source", label: "Khó tìm ứng viên", icon: "search" },
  { value: "screen", label: "Khó sàng lọc", icon: "target" },
  { value: "interview", label: "Phỏng vấn chưa hiệu quả", icon: "chat" },
  { value: "offer", label: "Khó chốt ứng viên", icon: "people" },
];

export default function HiringPlanTool({
  initialFieldSlug = "",
  initialCareerSlug = "",
  showHero = true,
}: {
  initialFieldSlug?: string;
  initialCareerSlug?: string;
  showHero?: boolean;
}) {
  const initialField = useMemo(
    () =>
      initialFieldSlug
        ? HIRING_FIELDS.find((item) => item.slug === initialFieldSlug)
        : initialCareerSlug
          ? HIRING_FIELDS.find((item) =>
              item.careers.some((career) => career.slug === initialCareerSlug),
            )
          : undefined,
    [initialCareerSlug, initialFieldSlug],
  );

  const [fieldSlug, setFieldSlug] = useState(initialField?.slug ?? "");
  const [roleSlug, setRoleSlug] = useState(
    initialField && initialCareerSlug ? initialCareerSlug : "",
  );
  const [level, setLevel] = useState<HiringLevel | "">("");
  const [levelLabel, setLevelLabel] = useState("");
  const [company, setCompany] = useState<CompanyContext | "">("");
  const [companyLabel, setCompanyLabel] = useState("");
  const [pain, setPain] = useState<HiringPain | "">("");
  const [jdInput, setJdInput] = useState("");
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!initialField) return;

 // eslint-disable-next-line react-hooks/set-state-in-effect
setFieldSlug(initialField.slug);

 
setRoleSlug(
  initialCareerSlug &&
    initialField.careers.some(
      (career) => career.slug === initialCareerSlug,
    )
    ? initialCareerSlug
    : "",
);

 
setGenerated(false);
  }, [initialCareerSlug, initialField]);

  const field = useMemo(() => HIRING_FIELDS.find((item) => item.slug === fieldSlug), [fieldSlug]);
  const role = useMemo(() => field?.careers.find((item) => item.slug === roleSlug), [field, roleSlug]);
  const profile = useMemo(() => field ? getHiringProfile(field) : null, [field]);

  const fieldOptions = HIRING_FIELDS.map((item) => ({ value: item.slug, label: item.name }));
  const roleOptions = field?.careers.map((item) => ({ value: item.slug, label: item.title })) ?? [];

  const result = useMemo(() => {
    if (!field || !role || !profile || !level || !company || !pain) return null;
    const difficulty = calculateHiringDifficulty(profile, level, company, pain);
    const painContent = getPainContent(pain);
    const jd = jdInput.trim() || buildSuggestedJd(field, role, levelLabel, companyLabel, profile);
    const jdReview = reviewJd(jdInput);
    const interviewQuestions = buildInterviewQuestions(role, profile, level);
    const sourcing = buildSourcing(profile);
    const redFlags = [...(role.knowledge?.mistakes ?? []), ...(profile.redFlags ?? []), "Không giải thích được vai trò cá nhân và kết quả trong công việc trước đây.", "CV dùng nhiều từ khóa nhưng thiếu ví dụ có thể kiểm chứng."].filter((item, index, all) => all.indexOf(item) === index).slice(0, 6);
    const candidateSkills = [...(role.knowledge?.skills ?? []), ...profile.skills].filter((item, index, all) => all.indexOf(item) === index).slice(0, 8);
    return { difficulty, painContent, jd, jdReview, interviewQuestions, sourcing, redFlags, candidateSkills, usedCustomJd: Boolean(jdInput.trim()) };
  }, [field, role, profile, level, company, pain, jdInput, levelLabel, companyLabel]);

  function generate() {
    if (!field || !role || !level || !company || !pain) {
      window.alert("Vui lòng chọn đủ thông tin và khó khăn lớn nhất hiện tại.");
      return;
    }
    setGenerated(true);
    window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  }

  function reset() {
    setFieldSlug("");
    setRoleSlug("");
    setLevel("");
    setLevelLabel("");
    setCompany("");
    setCompanyLabel("");
    setPain("");
    setJdInput("");
    setGenerated(false);
    setCopied(false);
  }

  async function copyJd() {
    if (!result?.jd) return;
    await navigator.clipboard.writeText(result.jd);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <main id="ci-hiring-plan">
      {showHero && <section className="ci-tool-hero">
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
            Kế hoạch tuyển dụng
          </span>
        </div>
        <h1>Kế hoạch tuyển dụng</h1>
        <p>
          Công cụ dành cho chủ doanh nghiệp, quản lý và HR khi cần tuyển một vị trí cụ thể.
          Hệ thống giúp xác định chân dung ứng viên, mức độ khó tuyển, nội dung JD, kênh tìm ứng viên,
          quy trình phỏng vấn và các điểm cần chuẩn bị để giảm rủi ro tuyển sai.
        </p>
      </section>}

      <section className="ci-tool-panel">
        <div className="ci-section-head">
          <h2>Tạo kế hoạch tuyển dụng của bạn</h2>
          <p>Chọn thông tin về vị trí cần tuyển để hệ thống gợi ý kế hoạch tuyển dụng thực tế hơn.</p>
        </div>

        <div className="ci-form-grid">
          <SelectField label="Lĩnh vực tuyển dụng" icon="building" placeholder="Chưa chọn lĩnh vực" value={fieldSlug} options={fieldOptions} onChange={(value) => { setFieldSlug(value); setRoleSlug(""); setGenerated(false); }} />
          <SelectField label="Vị trí cần tuyển" icon="briefcase" placeholder="Chưa chọn vị trí" value={roleSlug} options={roleOptions} disabled={!field} onChange={(value) => { setRoleSlug(value); setGenerated(false); }} />
          <SelectField label="Cấp độ cần tuyển" icon="level" placeholder="Chưa chọn cấp độ" value={level} options={LEVEL_OPTIONS} onChange={(value, label) => { setLevel(value); setLevelLabel(label); setGenerated(false); }} />
          <SelectField label="Bối cảnh doanh nghiệp" icon="company" placeholder="Chưa chọn bối cảnh" value={company} options={COMPANY_OPTIONS} onChange={(value, label) => { setCompany(value); setCompanyLabel(label); setGenerated(false); }} />
        </div>

        <div className="ci-jd-input-box">
          <div className="ci-jd-input-head">
            <div>
              <h3 className="ci-title-with-icon"><Badge icon="file" /><span>JD cho vị trí đang tuyển</span></h3>
              <p>Dán JD hiện có nếu bạn đã có bản nháp. Nếu để trống, hệ thống sẽ tạo một JD tham khảo dựa trên vị trí, cấp độ và bối cảnh doanh nghiệp đã chọn.</p>
            </div>
          </div>
          <textarea className="ci-jd-textarea" rows={7} value={jdInput} onChange={(event) => { setJdInput(event.target.value); setGenerated(false); }} placeholder="Dán JD hiện có tại đây, ví dụ: mô tả công việc, yêu cầu, quyền lợi, thời gian làm việc, địa điểm... Nếu chưa có JD, hãy để trống để hệ thống tạo bản gợi ý." />
        </div>

        <div className="ci-reason-box">
          <h3 className="ci-title-with-icon"><Badge icon="warning" /><span>Khó khăn lớn nhất hiện tại khi tuyển vị trí này</span></h3>
          <div className="ci-choice-grid">
            {PAINS.map((item) => (
              <button key={item.value} type="button" className={pain === item.value ? "is-selected" : ""} onClick={() => { setPain(item.value); setGenerated(false); }}>
                <Icon name={item.icon} /><span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="ci-actions">
          <button id="ciGenerateBtn" type="button" onClick={generate}>Tạo kế hoạch tuyển dụng</button>
          <button type="button" className="ci-secondary-btn" onClick={reset}>Làm lại</button>
        </div>
      </section>

      {generated && result && field && role && profile && (
        <section ref={resultRef} className="ci-result">
          <div className="ci-result-hero">
            <h2>Kế hoạch tuyển dụng: {role.title}</h2>
            <p>Kết quả này giúp bạn xác định mức độ khó tuyển, chân dung ứng viên, nội dung JD, kênh tìm kiếm và quy trình đánh giá phù hợp cho vị trí cần tuyển.</p>
            <div className="ci-path">
              <div className="ci-path-box"><span>Vị trí cần tuyển</span><b>{role.title}</b></div>
              <div className="ci-path-arrow"><Icon name="target" /></div>
              <div className="ci-path-box"><span>Mục tiêu</span><b>Tuyển đúng người, giảm rủi ro tuyển sai</b></div>
            </div>
            <div className="ci-summary-grid">
              <SummaryCard icon="building" label="Lĩnh vực" value={field.name} />
              <SummaryCard icon="level" label="Cấp độ" value={levelLabel} />
              <SummaryCard icon="company" label="Bối cảnh" value={companyLabel} />
              <SummaryCard icon="warning" label="Điểm nghẽn" value={result.painContent[0]} />
            </div>
          </div>

          <ResultModule title="JD tham khảo cho vị trí đang tuyển" intro="Bạn có thể copy nội dung dưới đây để chỉnh sửa và đăng tin tuyển dụng. Nếu đã dán JD ở form, hệ thống sẽ giữ lại nội dung bạn cung cấp.">
            <div className="ci-jd-output">
              <div className="ci-jd-output-head">
                <h3 className="ci-title-with-icon"><Badge icon="file" /><span>{result.usedCustomJd ? "JD bạn đã cung cấp" : "JD gợi ý"}</span></h3>
                <button className="ci-copy-btn" type="button" onClick={copyJd}><Icon name="copy" /><span>{copied ? "Đã copy" : "Copy JD"}</span></button>
              </div>
              <div className="ci-jd-content">{result.jd}</div>
              <div className="ci-jd-note">Nên rà soát lại mức lương, địa điểm làm việc, phúc lợi và yêu cầu pháp lý trước khi đăng tuyển chính thức.</div>
            </div>
          </ResultModule>

          <ResultModule title="Mức độ khó tuyển dụng" intro={result.difficulty.note}>
            <div className="ci-grid-2">
              <div className="ci-difficulty"><span className="ci-metric">Đánh giá tuyển dụng</span><b>{result.difficulty.label}</b><p>Thời gian tìm ứng viên hợp lý: <strong>{result.difficulty.time}</strong></p><div className="ci-meter"><i style={{ width: `${result.difficulty.score}%` }} /></div></div>
              <InfoCard icon="target" title="Vì sao vị trí này khó tuyển?"><ul>{result.difficulty.reasons.map((item) => <li key={item}>{item}</li>)}</ul></InfoCard>
            </div>
          </ResultModule>

          <ResultModule title="Chân dung ứng viên nên tìm" intro="Không nên chỉ mô tả ứng viên bằng số năm kinh nghiệm. Hãy xác định rõ người này phải giải quyết vấn đề gì trong công việc.">
            <div className="ci-grid-3">
              <InfoCard icon="check" title="Năng lực cần có"><p>Các năng lực nền nên dùng để sàng lọc CV và đặt câu hỏi phỏng vấn.</p><Tags items={result.candidateSkills} /></InfoCard>
              <InfoCard icon="people" title="Dấu hiệu phù hợp">Ứng viên từng xử lý công việc tương tự, mô tả rõ cách làm và có ví dụ cụ thể thay vì chỉ liệt kê trách nhiệm.</InfoCard>
              <InfoCard icon="warning" title="Dấu hiệu cần kiểm tra kỹ"><ul>{result.redFlags.map((item) => <li key={item}>{item}</li>)}</ul></InfoCard>
            </div>
          </ResultModule>


          {result.jdReview && (
            <ResultModule title="Đánh giá JD hiện tại" intro="Điểm số giúp nhận diện nhanh các thành phần đang thiếu; đây là kiểm tra cấu trúc, không thay thế rà soát chuyên môn và pháp lý.">
              <div className="ci-grid-3">
                <div className="ci-difficulty"><span className="ci-metric">JD Score</span><b>{result.jdReview.score}/100</b><div className="ci-meter"><i style={{ width: `${result.jdReview.score}%` }} /></div></div>
                <InfoCard icon="check" title="Điểm đã có"><Tags items={result.jdReview.strengths.length ? result.jdReview.strengths : ["Chưa phát hiện cấu phần rõ ràng"]} /></InfoCard>
                <InfoCard icon="warning" title="Nội dung nên bổ sung"><Tags items={result.jdReview.missing} /></InfoCard>
              </div>
              {result.jdReview.recommendations.length > 0 && <div className="ci-recommend-box"><strong>Ưu tiên chỉnh sửa:</strong><ul>{result.jdReview.recommendations.map((item) => <li key={item}>{item}</li>)}</ul></div>}
            </ResultModule>
          )}

          <ResultModule title="Bộ câu hỏi phỏng vấn gợi ý" intro="Dùng cùng một bộ câu hỏi lõi và thang điểm cho mọi ứng viên để giảm đánh giá cảm tính.">
            <div className="ci-question-list">{result.interviewQuestions.map((question, index) => <div className="ci-question-item" key={question}><span>{index + 1}</span><p>{question}</p></div>)}</div>
          </ResultModule>

          <ResultModule title="Kế hoạch tuyển dụng đề xuất" intro="Quy trình nên đủ chặt để giảm tuyển sai, nhưng không nên kéo dài quá mức khiến ứng viên tốt rời khỏi pipeline.">
            <div className="ci-grid-4">
              <PhaseCard number="1" title="Làm rõ nhu cầu" intro="Xác định công việc thật sự cần người mới đảm nhiệm." items={["3–5 nhiệm vụ chính", "Tiêu chí bắt buộc", "Tiêu chí có thể đào tạo"]} />
              <PhaseCard number="2" title="Viết JD và mở nguồn" intro="JD cần rõ việc, rõ kỳ vọng và đúng kênh ứng viên đang xuất hiện." items={["Viết JD theo kết quả đầu ra", "Chọn 3–5 kênh phù hợp", "Chuẩn bị thông điệp tiếp cận"]} />
              <PhaseCard number="3" title="Sàng lọc và phỏng vấn" intro="Đánh giá theo tiêu chí thống nhất, tránh phỏng vấn cảm tính." items={["Checklist lọc CV", "Bài test/case ngắn", "Bộ câu hỏi theo năng lực"]} />
              <PhaseCard number="4" title="Chốt offer và onboarding" intro="Giảm rủi ro rớt offer và giúp người mới bắt nhịp nhanh hơn." items={["Phản hồi nhanh", "Làm rõ lộ trình thử việc", "Chuẩn bị 30 ngày đầu"]} />
            </div>
          </ResultModule>

          <ResultModule title="Kênh tìm ứng viên và cách đánh giá" intro="Vị trí khác nhau cần kênh khác nhau. Không nên dùng cùng một cách tuyển cho mọi nghề.">
            <div className="ci-grid-3">
              <InfoCard icon="search" title="Kênh nên ưu tiên"><p>Phân bổ nguồn lực theo tỷ trọng thay vì đăng đồng loạt trên mọi kênh.</p><div className="ci-source-list">{result.sourcing.map((item) => <div className="ci-source-row" key={item.name}><span>{item.name}</span><b>{item.weight}%</b><small>{item.note}</small></div>)}</div></InfoCard>
              <InfoCard icon="list" title="Bài kiểm tra phù hợp"><p>Dùng bài test ngắn hoặc case thực tế để xác minh năng lực.</p><Tags items={profile.tests} /></InfoCard>
              <InfoCard icon="growth" title="Điểm cần cải thiện ngay">{result.painContent[1]}</InfoCard>
            </div>
          </ResultModule>

          <div className="ci-result-cta">
            <Link href={role.careerUrl}>Xem hồ sơ nghề {role.title}</Link>
            <Link href={field.url}>Xem lĩnh vực liên quan</Link>
            <Link href="/cong-cu/so-sanh-nghe">So sánh với nghề khác</Link>
          </div>
        </section>
      )}
    </main>
  );
}

function ResultModule({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return <div className="ci-result-module"><h2>{title}</h2><p>{intro}</p>{children}</div>;
}

function SummaryCard({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return <div className="ci-summary-card"><div className="ci-card-head"><Badge icon={icon} /><span>{label}</span></div><b>{value}</b></div>;
}

function InfoCard({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return <div className="ci-info-card"><div className="ci-card-head"><Badge icon={icon} /><h3>{title}</h3></div>{typeof children === "string" ? <p>{children}</p> : children}</div>;
}

function PhaseCard({ number, title, intro, items }: { number: string; title: string; intro: string; items: string[] }) {
  return (
    <div className="ci-phase-card">
      <div className="ci-card-head ci-phase-head">
        <span className="ci-phase-no">{number}</span>
      </div>
      <h3>{title}</h3>
      <p>{intro}</p>
      <ul className="ci-phase-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
