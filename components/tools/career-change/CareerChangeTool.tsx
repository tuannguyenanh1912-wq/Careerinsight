"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildCareerChangePlan } from "@/lib/career-change/engine";
import { clearPlanUrl, parsePlanFromUrl, updatePlanUrl } from "@/lib/career-change/persistence";
import type { CareerChangeCatalog, CareerChangeFormState } from "@/lib/career-change/types";
import CareerChangeForm from "./CareerChangeForm";
import CareerChangeResult from "./CareerChangeResult";

const today = new Date().toISOString().slice(0, 10);
const INITIAL_FORM: CareerChangeFormState = { currentField: "", currentJob: "", targetField: "", targetJob: "", experience: "", buffer: "", reason: "", weeklyHours: 10, deadlineMonths: 6, startDate: today };

export default function CareerChangeTool({ catalog }: { catalog: CareerChangeCatalog }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const allCareers = useMemo(() => catalog.flatMap((field) => field.careers), [catalog]);

  useEffect(() => {
    const slugs = new Set(allCareers.map((career) => career.slug));
    const urlData = parsePlanFromUrl(slugs);

    const merged = {
      ...INITIAL_FORM,
      ...Object.fromEntries(
        Object.entries(urlData).filter(
          ([, value]) => value !== undefined && value !== "",
        ),
      ),
    } as CareerChangeFormState;

    const current = allCareers.find(
      (career) => career.slug === merged.currentJob,
    );
    const target = allCareers.find(
      (career) => career.slug === merged.targetJob,
    );

    if (current) merged.currentField = current.fieldSlug;
    if (target) merged.targetField = target.fieldSlug;

    const hasSharedPlan = Boolean(
      current &&
        target &&
        merged.experience &&
        merged.buffer &&
        merged.reason,
    );

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm(merged);
    setCompletedIds([]);
    setGenerated(hasSharedPlan);
  }, [allCareers]);

  const currentCareer = allCareers.find((career) => career.slug === form.currentJob);
  const targetCareer = allCareers.find((career) => career.slug === form.targetJob);
  const plan = generated && currentCareer && targetCareer ? buildCareerChangePlan(form, currentCareer, targetCareer) : null;

  function updateForm(patch: Partial<CareerChangeFormState>) {
    const changesCareer =
      Object.prototype.hasOwnProperty.call(patch, "currentJob") ||
      Object.prototype.hasOwnProperty.call(patch, "targetJob");

    setForm((current) => ({ ...current, ...patch }));

    if (generated) {
      clearPlanUrl();
    }

    setGenerated(false);

    if (changesCareer) {
      setCompletedIds([]);
    }

    setError("");
  }

  function generate() {
    if (!form.currentJob || !form.targetJob || !form.experience || !form.buffer || !form.reason) {
      setError("Vui lòng chọn nghề hiện tại, nghề mục tiêu, kinh nghiệm, khả năng chuyển tiếp và lý do chuyển nghề.");
      return;
    }
    if (form.currentJob === form.targetJob) {
      setError("Nghề hiện tại và nghề mục tiêu cần khác nhau.");
      return;
    }
    setGenerated(true);
    setError("");
    updatePlanUrl(form);

    window.setTimeout(
      () =>
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      50,
    );
  }

  function reset() {
    clearPlanUrl();
    setForm(INITIAL_FORM);
    setCompletedIds([]);
    setGenerated(false);
    setError("");
  }

  return (
    <div id="ci-career-change">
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
            Kế hoạch chuyển nghề
          </span>
        </div>
        <h1>Kế hoạch chuyển nghề</h1>
        <p>Xây lộ trình theo tháng, xác định kỹ năng cần bổ sung, lập danh sách việc cần làm và theo dõi mức sẵn sàng ứng tuyển. Bạn có thể quay lại tiếp tục kế hoạch bất cứ lúc nào.</p>
      </section>

      <CareerChangeForm catalog={catalog} form={form} error={error} onChange={updateForm} onGenerate={generate} onReset={reset} />
      <div ref={resultRef}>{plan ? <CareerChangeResult plan={plan} completedIds={completedIds} onToggle={(id) => setCompletedIds((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id])} /> : null}</div>
    </div>
  );
}
