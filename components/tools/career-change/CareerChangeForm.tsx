"use client";

import { BUFFER_OPTIONS, DEADLINE_OPTIONS, EXPERIENCE_OPTIONS, REASON_OPTIONS } from "@/lib/career-change/constants";
import type { CareerChangeCatalog, CareerChangeFormState } from "@/lib/career-change/types";
import CareerChangeSelect from "./CareerChangeSelect";

type Props = {
  catalog: CareerChangeCatalog;
  form: CareerChangeFormState;
  error: string;
  onChange: (patch: Partial<CareerChangeFormState>) => void;
  onGenerate: () => void;
  onReset: () => void;
};

export default function CareerChangeForm({ catalog, form, error, onChange, onGenerate, onReset }: Props) {
  const currentField = catalog.find((field) => field.slug === form.currentField);
  const targetField = catalog.find((field) => field.slug === form.targetField);
  const fieldOptions = catalog.map((field) => ({ value: field.slug, label: field.name }));
  return (
    <section className="ci-tool-panel" aria-labelledby="career-change-form-title">
      <div className="ci-section-head">
        <h2 id="career-change-form-title">Xây lộ trình chuyển nghề của bạn</h2>
        <p>Công cụ giúp bạn xác định rõ cần học gì, thực hành gì, mất bao lâu và khi nào nên bắt đầu ứng tuyển.</p>
      </div>

      <div className="ci-switch-layout">
        <div className="ci-switch-side">
          <div className="ci-side-head"><span>01</span><div><b>Bạn đang ở đâu?</b><p>Chọn nền tảng hiện tại để xác định phần có thể tận dụng.</p></div></div>
          <div className="ci-side-fields">
            <CareerChangeSelect label="Lĩnh vực hiện tại" value={form.currentField} placeholder="Chọn lĩnh vực hiện tại" options={fieldOptions} onChange={(value) => onChange({ currentField: value, currentJob: "" })} />
            <CareerChangeSelect label="Nghề hiện tại" value={form.currentJob} placeholder="Chọn nghề hiện tại" disabled={!currentField} options={(currentField?.careers ?? []).map((career) => ({ value: career.slug, label: career.title }))} onChange={(value) => onChange({ currentJob: value })} />
            <CareerChangeSelect label="Kinh nghiệm hiện tại" value={form.experience} placeholder="Chọn mức kinh nghiệm" options={EXPERIENCE_OPTIONS} onChange={(value) => onChange({ experience: value as CareerChangeFormState["experience"] })} />
          </div>
        </div>

        <div className="ci-switch-arrow" aria-hidden="true">→</div>

        <div className="ci-switch-side ci-target-side">
          <div className="ci-side-head"><span>02</span><div><b>Bạn muốn đi đâu?</b><p>Chọn nghề mục tiêu và nhịp chuyển đổi phù hợp với hoàn cảnh.</p></div></div>
          <div className="ci-side-fields">
            <CareerChangeSelect label="Lĩnh vực mục tiêu" value={form.targetField} placeholder="Chọn lĩnh vực mục tiêu" options={fieldOptions} onChange={(value) => onChange({ targetField: value, targetJob: "" })} />
            <CareerChangeSelect label="Nghề mục tiêu" value={form.targetJob} placeholder="Chọn nghề mục tiêu" disabled={!targetField} options={(targetField?.careers ?? []).map((career) => ({ value: career.slug, label: career.title }))} onChange={(value) => onChange({ targetJob: value })} />
            <CareerChangeSelect label="Mục tiêu hoàn thành" value={form.deadlineMonths} placeholder="Chọn thời hạn" options={DEADLINE_OPTIONS} onChange={(value) => onChange({ deadlineMonths: Number(value) as CareerChangeFormState["deadlineMonths"] })} />
          </div>
        </div>
      </div>

      <div className="ci-support-grid">
        <label className="ci-field">
          <span>Thời gian có thể dành mỗi tuần</span>
          <div className="ci-hours-input"><input type="range" min="2" max="40" step="1" value={form.weeklyHours} onChange={(event) => onChange({ weeklyHours: Number(event.target.value) })} /><b>{form.weeklyHours} giờ/tuần</b></div>
        </label>
        <CareerChangeSelect label="Khả năng chịu giai đoạn chuyển tiếp" value={form.buffer} placeholder="Chọn mức chịu chuyển tiếp" options={BUFFER_OPTIONS} onChange={(value) => onChange({ buffer: value as CareerChangeFormState["buffer"] })} />
        <label className="ci-field"><span>Ngày bắt đầu</span><input type="date" value={form.startDate} onChange={(event) => onChange({ startDate: event.target.value })} /></label>
      </div>

      <div className="ci-reason-box">
        <h3>Lý do chính khiến bạn muốn chuyển nghề</h3>
        <div className="ci-choice-grid">
          {REASON_OPTIONS.map((reason) => <button key={reason.value} type="button" className={form.reason === reason.value ? "is-selected" : ""} onClick={() => onChange({ reason: reason.value })}>{reason.label}</button>)}
        </div>
      </div>

      {error ? <p className="ci-form-error" role="alert">{error}</p> : null}
      <div className="ci-actions">
        <button type="button" className="ci-primary-btn" onClick={onGenerate}>Tạo lộ trình chuyển nghề</button>
        <button type="button" className="ci-secondary-btn" onClick={onReset}>Làm lại</button>
      </div>
    </section>
  );
}
