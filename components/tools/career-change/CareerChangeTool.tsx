"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildCareerChangePlan } from "@/lib/career-change/engine";
import { clearSavedPlan, loadSavedPlan, parsePlanFromUrl, savePlan, updatePlanUrl } from "@/lib/career-change/persistence";
import type { CareerChangeCatalog, CareerChangeFormState } from "@/lib/career-change/types";
import CareerChangeForm from "./CareerChangeForm";
import CareerChangeResult from "./CareerChangeResult";

const today = new Date().toISOString().slice(0, 10);
const INITIAL_FORM: CareerChangeFormState = { currentField: "", currentJob: "", targetField: "", targetJob: "", experience: "", buffer: "", reason: "", weeklyHours: 10, deadlineMonths: 6, startDate: today };

export default function CareerChangeTool({ catalog }: { catalog: CareerChangeCatalog }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [generated, setGenerated] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const allCareers = useMemo(() => catalog.flatMap((field) => field.careers), [catalog]);

  useEffect(() => {
    const slugs = new Set(allCareers.map((career) => career.slug));
    const saved = loadSavedPlan();
    const urlData = parsePlanFromUrl(slugs);
    const merged = { ...INITIAL_FORM, ...(saved?.form ?? {}), ...Object.fromEntries(Object.entries(urlData).filter(([, value]) => value !== undefined && value !== "")) } as CareerChangeFormState;
    const current = allCareers.find((career) => career.slug === merged.currentJob);
    const target = allCareers.find((career) => career.slug === merged.targetJob);
    if (current) merged.currentField = current.fieldSlug;
    if (target) merged.targetField = target.fieldSlug;
   // eslint-disable-next-line react-hooks/set-state-in-effect
setForm(merged);

// eslint-disable-next-line react-hooks/set-state-in-effect
setCompletedIds(saved?.completedIds ?? []);

// eslint-disable-next-line react-hooks/set-state-in-effect
setGenerated(
  Boolean(
    (saved?.generated || (current && target)) &&
      current &&
      target,
  ),
);

// eslint-disable-next-line react-hooks/set-state-in-effect
setHydrated(true);
  }, [allCareers]);

  useEffect(() => {
    if (!hydrated) return;
    updatePlanUrl(form);
    savePlan({ version: 1, form, completedIds, generated, updatedAt: new Date().toISOString() });
  }, [completedIds, form, generated, hydrated]);

  const currentCareer = allCareers.find((career) => career.slug === form.currentJob);
  const targetCareer = allCareers.find((career) => career.slug === form.targetJob);
  const plan = generated && currentCareer && targetCareer ? buildCareerChangePlan(form, currentCareer, targetCareer) : null;

  function updateForm(patch: Partial<CareerChangeFormState>) {
    const changesCareer = Object.prototype.hasOwnProperty.call(patch, "currentJob") || Object.prototype.hasOwnProperty.call(patch, "targetJob");
    setForm((current) => ({ ...current, ...patch }));
    setGenerated(false);
    if (changesCareer) setCompletedIds([]);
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
    window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  function reset() {
    clearSavedPlan();
    setForm(INITIAL_FORM);
    setCompletedIds([]);
    setGenerated(false);
    setError("");
  }

  return (
    <div id="ci-career-change">
      <section className="ci-tool-hero">
        <nav className="ci-breadcrumb" aria-label="Breadcrumb"><Link href="/cong-cu">Công cụ nghề nghiệp</Link><span aria-hidden="true">•</span><span aria-current="page">Kế hoạch chuyển nghề</span></nav>
        <span className="ci-kicker">Từ quyết định đến hành động</span>
        <h1>Kế hoạch chuyển nghề</h1>
        <p>Xây lộ trình theo tháng, xác định kỹ năng cần bổ sung, lập danh sách việc cần làm và theo dõi mức sẵn sàng ứng tuyển. Bạn có thể quay lại tiếp tục kế hoạch bất cứ lúc nào.</p>
      </section>

      <CareerChangeForm catalog={catalog} form={form} error={error} onChange={updateForm} onGenerate={generate} onReset={reset} />
      <div ref={resultRef}>{plan ? <CareerChangeResult plan={plan} completedIds={completedIds} onToggle={(id) => setCompletedIds((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id])} /> : null}</div>
    </div>
  );
}
