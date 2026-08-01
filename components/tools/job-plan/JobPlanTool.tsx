"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildPersonalizedJobPlan } from "@/lib/job-plan/engine";
import type {
  FieldIndexItem,
  JobPlanData,
  JobPlanFormState,
  JobPlanTask,
  PersonalizedJobPlan,
} from "@/types/job-plan";

const EXPERIENCE_OPTIONS = [
  ["student", "Sinh viên / chưa có kinh nghiệm"],
  ["fresh", "Mới ra trường / dưới 1 năm"],
  ["junior", "1–3 năm kinh nghiệm"],
  ["mid", "3–5 năm kinh nghiệm"],
  ["senior", "Trên 5 năm kinh nghiệm"],
] as const;

const INITIAL_FORM: JobPlanFormState = {
  fieldSlug: "",
  careerSlug: "",
  experience: "",
  experienceLabel: "",
  target: "",
  targetLabel: "",
  weaknessKeys: [],
  assets: {
    cv: false,
    evidence: false,
    jdResearch: false,
    interviewPractice: false,
  },
};

const ICON_PATHS = {
  chevron: <path d="M6 9l6 6 6-6" />,
  cv: <><path d="M6 2h9l5 5v15H6z" /><path d="M14 2v6h6" /><path d="M9 13h6" /><path d="M9 17h6" /></>,
  experience: <><path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z" /><path d="M9 3v15" /><path d="M15 6v15" /></>,
  skill: <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z" />,
  interview: <><path d="M4 5h16v10H7l-3 3z" /><path d="M8 9h8" /><path d="M8 12h5" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>,
  tool: <><path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.3 2.3-3-3z" /></>,
  language: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a15 15 0 0 1 0 18" /><path d="M12 3a15 15 0 0 0 0 18" /></>,
  check: <path d="M20 6L9 17l-5-5" />,
  alert: <><path d="M12 3l10 18H2z" /><path d="M12 9v5" /><path d="M12 17h.01" /></>,
  print: <><path d="M6 9V2h12v7" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></>,
} as const;

type IconName = keyof typeof ICON_PATHS;

function Icon({ name }: { name: IconName }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{ICON_PATHS[name]}</svg>;
}


function getReadinessLevel(score: number) {
  if (score < 40) return "low";
  if (score < 60) return "medium";
  if (score < 80) return "good";
  return "high";
}

export default function JobPlanTool({
  fields,
  initialCareerSlug = "",
  showHero = true,
}: {
  fields: FieldIndexItem[];
  initialCareerSlug?: string;
  showHero?: boolean;
}) {
  const initialField = useMemo(
    () =>
      initialCareerSlug
        ? fields.find((field) =>
            field.careers.some((career) => career.slug === initialCareerSlug),
          )
        : undefined,
    [fields, initialCareerSlug],
  );

  const [form, setForm] = useState<JobPlanFormState>(() => ({
    ...INITIAL_FORM,
    fieldSlug: initialField?.slug ?? "",
    careerSlug: initialCareerSlug && initialField ? initialCareerSlug : "",
  }));
  const [source, setSource] = useState<JobPlanData | null>(null);
  const [result, setResult] = useState<PersonalizedJobPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [formError, setFormError] = useState("");
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const resultRef = useRef<HTMLElement>(null);

  const selectedField = useMemo(
    () => fields.find((field) => field.slug === form.fieldSlug),
    [fields, form.fieldSlug],
  );

  const selectedCareer = selectedField?.careers.find(
    (career) => career.slug === form.careerSlug,
  );

 /* eslint-disable react-hooks/set-state-in-effect -- Effect này quản lý vòng đời tải dữ liệu nghề khi careerSlug thay đổi. */
useEffect(() => {
  if (!form.careerSlug) {
    return;
  }

  const controller = new AbortController();

  setLoading(true);
  setLoadError("");
  setResult(null);

  fetch(`/api/job-plan/${form.careerSlug}`, {
    signal: controller.signal,
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error("Không tải được dữ liệu nghề.");
      }

      return response.json() as Promise<JobPlanData>;
    })
    .then((data) => {
      setSource(data);

      setForm((current) => ({
        ...current,
        target: "",
        targetLabel: "",
        weaknessKeys: [],
      }));

      const saved = window.localStorage.getItem(
        `ci-job-plan-progress:${data.careerSlug}`,
      );

      setCompleted(saved ? JSON.parse(saved) : {});
    })
    .catch((error: unknown) => {
      if ((error as Error).name !== "AbortError") {
        setLoadError(
          "Chưa thể tải dữ liệu kế hoạch của nghề này. Vui lòng thử lại.",
        );
      }
    })
    .finally(() => {
      setLoading(false);
    });

  return () => controller.abort();
}, [form.careerSlug]);
/* eslint-enable react-hooks/set-state-in-effect */

  function toggleWeakness(key: string) {
    setForm((current) => {
      const exists = current.weaknessKeys.includes(key);
      if (exists) {
        return {
          ...current,
          weaknessKeys: current.weaknessKeys.filter((item) => item !== key),
        };
      }
      if (current.weaknessKeys.length >= 2) {
        setFormError("Bạn có thể chọn tối đa 2 điểm yếu cần ưu tiên.");
        return current;
      }
      setFormError("");
      return { ...current, weaknessKeys: [...current.weaknessKeys, key] };
    });
  }

  function generate() {
    if (
      !source ||
      !form.fieldSlug ||
      !form.careerSlug ||
      !form.experience ||
      !form.target ||
      form.weaknessKeys.length === 0
    ) {
      setFormError("Vui lòng chọn đủ lĩnh vực, nghề, kinh nghiệm, vị trí mục tiêu và ít nhất 1 điểm yếu.");
      return;
    }

    setFormError("");
    const personalized = buildPersonalizedJobPlan(source, form);
    setResult(personalized);
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function reset() {
    setForm(INITIAL_FORM);
    setSource(null);
    setResult(null);
    setLoadError("");
    setFormError("");
    setCompleted({});
  }

  function toggleTask(key: string) {
    if (!source) return;
    setCompleted((current) => {
      const next = { ...current, [key]: !current[key] };
      window.localStorage.setItem(
        `ci-job-plan-progress:${source.careerSlug}`,
        JSON.stringify(next),
      );
      return next;
    });
  }

  const completedCount = result
    ? result.stages.flatMap((stage) => stage.tasks).filter((task) => completed[task.key]).length
    : 0;
  const totalTasks = result
    ? result.stages.reduce((sum, stage) => sum + stage.tasks.length, 0)
    : 0;

  return (
    <div id="ci-job-plan">
      {showHero && (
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
              Kế hoạch xin việc
            </span>
          </div>
          <h1>Kế hoạch xin việc</h1>
          <p>
            Xác định mức sẵn sàng, điểm nghẽn cần ưu tiên và nhận lộ trình chuẩn bị
            theo đúng nghề, kinh nghiệm và vị trí bạn muốn ứng tuyển.
          </p>
        </section>
      )}

      <section className="ci-tool-panel">
        <div className="ci-section-head">
          <h2>Tạo kế hoạch xin việc của bạn</h2>
          <p>
            Điền thông tin dưới đây để tạo kế hoạch xin việc phù hợp với nghề, 
            kinh nghiệm hiện tại và mục tiêu ứng tuyển của bạn.
          </p>
        </div>

        <div className="ci-form-grid">
          <SelectField
            label="Lĩnh vực nghề nghiệp"
            placeholder="Chưa chọn lĩnh vực"
            value={form.fieldSlug}
            options={fields.map((field) => ({ value: field.slug, label: field.name }))}
 onChange={(value) => {
  setForm({
    ...INITIAL_FORM,
    fieldSlug: value,
  });

  setFormError("");
}}
          />

          <SelectField
            label="Nghề nghiệp"
            placeholder="Chưa chọn nghề"
            value={form.careerSlug}
            disabled={!selectedField}
            options={(selectedField?.careers ?? []).map((career) => ({
              value: career.slug,
              label: career.title,
            }))}
            onChange={(value) => {
              setForm((current) => ({ ...current, careerSlug: value }));
              setFormError("");
            }}
          />

          <SelectField
            label="Kinh nghiệm hiện tại"
            placeholder="Chưa chọn kinh nghiệm"
            value={form.experience}
            options={EXPERIENCE_OPTIONS.map(([value, label]) => ({ value, label }))}
            onChange={(value, label) =>
              setForm((current) => ({
                ...current,
                experience: value as JobPlanFormState["experience"],
                experienceLabel: label,
              }))
            }
          />

          <SelectField
            label="Vị trí muốn ứng tuyển"
            placeholder={loading ? "Đang tải dữ liệu nghề..." : "Chưa chọn vị trí mục tiêu"}
            value={form.target}
            disabled={!source || loading}
            options={(source?.targetLevels ?? []).map((item) => ({
              value: item.key,
              label: item.label,
            }))}
            onChange={(value, label) =>
              setForm((current) => ({
                ...current,
                target: value as JobPlanFormState["target"],
                targetLabel: label,
              }))
            }
          />
        </div>

        {loadError && <div className="ci-inline-error" role="alert" aria-live="polite">{loadError}</div>}

        <div className="ci-assets-box">
          <h3>Bạn đã chuẩn bị những gì?</h3>
          <p>Thông tin này giúp ước tính mức sẵn sàng thực tế hơn.</p>
          <div className="ci-assets-grid">
            {[
              ["cv", "Đã có CV tương đối hoàn chỉnh"],
              ["evidence", "Đã có dự án, portfolio hoặc bằng chứng năng lực"],
              ["jdResearch", "Đã đọc và so sánh nhiều JD"],
              ["interviewPractice", "Đã luyện phỏng vấn"],
            ].map(([key, label]) => (
              <label key={key} className={form.assets[key as keyof typeof form.assets] ? "is-selected" : ""}>
                <input
                  type="checkbox"
                  checked={form.assets[key as keyof typeof form.assets]}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      assets: { ...current.assets, [key]: event.target.checked },
                    }))
                  }
                />
                <span className="ci-checkbox"><Icon name="check" /></span>
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className={`ci-weakness-box${!source ? " is-disabled" : ""}`}>
          <h3>Điểm yếu cần ưu tiên</h3>
          <p>Chọn 1–2 vấn đề lớn nhất. Danh sách này thay đổi theo từng nghề.</p>
          <div className="ci-choice-grid">
            {(source?.weaknesses ?? []).map((item) => (
              <button
                key={item.key}
                type="button"
                className={form.weaknessKeys.includes(item.key) ? "is-selected" : ""}
                onClick={() => toggleWeakness(item.key)}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {formError && <div className="ci-inline-error" role="alert" aria-live="polite">{formError}</div>}

        <div className="ci-actions">
          <button
            type="button"
            className="ci-primary-btn"
            onClick={generate}
            disabled={loading}
          >
            {loading ? "Đang tải dữ liệu..." : "Tạo kế hoạch xin việc"}
          </button>
          <button type="button" className="ci-secondary-btn" onClick={reset}>
            Làm lại
          </button>
        </div>
      </section>

      {source && result && selectedCareer && (
        <section ref={resultRef} className="ci-result">
          <div className="ci-result-hero">
            <div className="ci-result-heading">
              <div>
                <span className="ci-eyebrow">Lộ trình cá nhân hóa</span>
                <h2>Kế hoạch xin việc: {source.careerTitle}</h2>
                <p>
                  Kế hoạch này ưu tiên các điểm nghẽn bạn đã chọn. Thời gian chỉ
                  mang tính tham khảo; hãy chuyển giai đoạn khi đạt điều kiện hoàn thành.
                </p>
              </div>
            </div>

            <div className="ci-summary-grid">
              <SummaryCard label="Lĩnh vực" value={source.fieldName} icon="experience" />
              <SummaryCard label="Nghề mục tiêu" value={source.careerTitle} icon="cv" />
              <SummaryCard label="Kinh nghiệm" value={form.experienceLabel} icon="skill" />
              <SummaryCard label="Vị trí ứng tuyển" value={form.targetLabel} icon="search" />
            </div>
          </div>

          <div className="ci-result-module">
            <h2>Mức sẵn sàng hiện tại</h2>
            <p>
              Đây là chỉ số định hướng dựa trên kinh nghiệm, cấp độ mục tiêu,
              những gì bạn đã chuẩn bị và điểm yếu tự đánh giá.
            </p>
            <div className="ci-job-readiness-layout">
  <div
    className="ci-job-readiness-card"
    data-level={getReadinessLevel(result.readiness.score)}
  >
                <span>Mức sẵn sàng</span>
                <b>{result.readiness.label}</b>
                <strong>{result.readiness.score}/100</strong>
                <div className="ci-meter">
                  <i style={{ width: `${result.readiness.score}%` }} />
                </div>
                <p>{result.readiness.summary}</p>
              </div>
              <div className="ci-job-immediate-actions">
                <span className="ci-eyebrow">3 việc nên làm trước</span>
                {result.immediateActions.map((task, index) => (
                  <div key={task.key}>
                    <em>{index + 1}</em>
                    <div><b>{task.title}</b><p>{task.description}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ci-result-module">
            <div className="ci-module-head">
              <div>
                <h2>Lộ trình chuẩn bị và ứng tuyển</h2>
                <p>
                  Tiến độ được lưu trên trình duyệt này. Bạn có thể quay lại và
                  tiếp tục đánh dấu các việc đã hoàn thành.
                </p>
              </div>
              <div className="ci-progress-pill">
                {completedCount}/{totalTasks} việc hoàn thành
              </div>
            </div>

            <div className="ci-stage-list">
              {result.stages.map((stage) => (
                <article className="ci-stage-card" key={stage.key}>
                  <div className="ci-stage-head">
                    <div>
                      <span className="ci-stage-number">Giai đoạn {stage.order}</span>
                      <h3>{stage.title}</h3>
                    </div>
                    <span className="ci-time-pill">{stage.estimatedTime}</span>
                  </div>
                  <div className="ci-stage-goal">
                    <b>Mục tiêu</b>
                    <p>{stage.goal}</p>
                  </div>

                  <div className="ci-task-list">
                    {stage.tasks.map((task) => (
                      <TaskItem
                        key={task.key}
                        task={task}
                        checked={Boolean(completed[task.key])}
                        onToggle={() => toggleTask(task.key)}
                      />
                    ))}
                  </div>

                  <div className="ci-completion-box">
                    <b>Điều kiện hoàn thành</b>
                    <ul>
                      {stage.completionCriteria.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="ci-result-module">
            <h2>Bằng chứng năng lực nên chuẩn bị</h2>
            <p>Không cần có mọi thứ; hãy chọn bằng chứng phù hợp với cấp độ ứng tuyển.</p>
            <div className="ci-three-grid">
              {source.evidence.map((item) => (
                <InfoCard key={item.key} icon="check" title={item.title}>
                  {item.description}
                </InfoCard>
              ))}
            </div>
          </div>

          <div className="ci-result-module">
            <h2>Phỏng vấn, kênh ứng tuyển và lỗi cần tránh</h2>
            <div className="ci-three-grid">
              <ListCard icon="interview" title="Nội dung phỏng vấn cần luyện" items={source.interviewFocus} />
              <ListCard icon="search" title="Kênh tìm việc nên thử" items={source.applicationChannels} />
              <ListCard icon="alert" title="Lỗi thường gặp" items={source.commonMistakes} />
            </div>
          </div>

          <div className="ci-download-plan">
            <span className="ci-eyebrow">Lưu kế hoạch</span>
            <h2>Tải kế hoạch xin việc dưới dạng PDF</h2>
            <p>
              Lưu kế hoạch để theo dõi tiến độ hoặc in ra khi cần. Trong hộp thoại
              in, hãy chọn <b>Lưu dưới dạng PDF</b> hoặc <b>Save as PDF</b>.
            </p>
            <button
              type="button"
              className="ci-download-pdf-btn"
              onClick={() => window.print()}
            >
              <Icon name="print" />
              Tải kế hoạch PDF
            </button>
          </div>

          <div className="ci-result-cta">
            <Link href={source.careerUrl}>Xem hồ sơ nghề {source.careerTitle}</Link>
            <Link href={source.fieldUrl}>Xem lĩnh vực liên quan</Link>
            <Link href="/cong-cu/so-sanh-nghe">So sánh nghề</Link>
          </div>
        </section>
      )}
    </div>
  );
}

function SelectField({
  label,
  placeholder,
  value,
  options,
  disabled,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  disabled?: boolean;
  onChange: (value: string, label: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    function close(event: MouseEvent) {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div
      ref={ref}
      className={[
        "ci-custom-field",
        disabled ? "is-disabled" : "",
        open ? "is-open is-active" : "",
        value ? "is-selected" : "",
      ].filter(Boolean).join(" ")}
    >
      <div className="ci-custom-label">{label}</div>
      <button
        type="button"
        className="ci-select-trigger"
        onClick={() => !disabled && setOpen((current) => !current)}
      >
        <span className="ci-selected-value">{selected?.label ?? placeholder}</span>
        <Icon name="chevron" />
      </button>
      <div className="ci-select-menu">
        <div className="ci-menu-hint">{label}</div>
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

function SummaryCard({ label, value, icon }: { label: string; value: string; icon: IconName }) {
  return (
    <div className="ci-summary-card">
      <div className="ci-card-head">
        <span className="ci-icon-badge"><Icon name={icon} /></span>
        <span>{label}</span>
      </div>
      <b>{value}</b>
    </div>
  );
}

function TaskItem({
  task,
  checked,
  onToggle,
}: {
  task: JobPlanTask & { priorityReason?: string };
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={`ci-task-item${checked ? " is-complete" : ""}`}>
      <button type="button" className="ci-task-check" onClick={onToggle} aria-label={checked ? "Bỏ đánh dấu" : "Đánh dấu hoàn thành"}>
        {checked && <Icon name="check" />}
      </button>
      <div>
        <div className="ci-task-title">
          <b>{task.title}</b>
          {task.priorityReason && <span>Ưu tiên</span>}
          {!task.required && <span className="is-optional">Khuyến khích</span>}
        </div>
        <p>{task.description}</p>
        {task.resourceUrl && (
          <Link href={task.resourceUrl}>{task.resourceLabel ?? "Tìm hiểu thêm"}</Link>
        )}
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: IconName;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="ci-info-card">
      <div className="ci-card-head">
        <span className="ci-icon-badge"><Icon name={icon} /></span>
        <b>{title}</b>
      </div>
      <p>{children}</p>
    </div>
  );
}

function ListCard({ icon, title, items }: { icon: IconName; title: string; items: string[] }) {
  return (
    <div className="ci-info-card">
      <div className="ci-card-head">
        <span className="ci-icon-badge"><Icon name={icon} /></span>
        <b>{title}</b>
      </div>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}
