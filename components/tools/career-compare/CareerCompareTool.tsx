"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { CareerCompareItem } from "@/lib/career-compare-data";
import { COMPARE_BASE_PATH, makeCompareUrl } from "@/lib/career-compare-routing";

import CompareResults from "./CompareResults";
import PickerCard from "./PickerCard";
import {
  CAREER_COMPARE_STORAGE_KEY,
  EMPTY_COMPARE_SELECTION,
  QUICK_COMPARE_PAIRS,
} from "./constants";
import { IconCompare, IconSwitch } from "./icons";
import type { CompareSelection } from "./types";

export default function CareerCompareTool({
  careers,
  fields,
  initialLeftSlug,
  initialRightSlug,
  resultFirst = false,
  pickerOnly = false,
  footerSlot,
}: {
  careers: CareerCompareItem[];
  fields: string[];
  initialLeftSlug?: string;
  initialRightSlug?: string;
  resultFirst?: boolean;
  pickerOnly?: boolean;
  footerSlot?: ReactNode;
}) {
  const router = useRouter();
  const resultsRef = useRef<HTMLElement | null>(null);

  const initialSelection = useMemo<CompareSelection>(() => {
    const left = initialLeftSlug
      ? careers.find((career) => career.slug === initialLeftSlug)
      : undefined;
    const right = initialRightSlug
      ? careers.find((career) => career.slug === initialRightSlug)
      : undefined;

    if (!left || !right || left.slug === right.slug) return EMPTY_COMPARE_SELECTION;

    return {
      fieldA: left.field,
      jobA: left.slug,
      fieldB: right.field,
      jobB: right.slug,
      hasResult: true,
    };
  }, [careers, initialLeftSlug, initialRightSlug]);

  const hasInitialPair = Boolean(initialLeftSlug && initialRightSlug);

const [selection, setSelection] =
  useState<CompareSelection>(initialSelection);

const storageHydratedRef = useRef(false);

  const careersBySlug = useMemo(
    () => new Map(careers.map((career) => [career.slug, career])),
    [careers],
  );

  const careersByField = useMemo(() => {
    const map = new Map<string, CareerCompareItem[]>();

    fields.forEach((field) => {
      map.set(
        field,
        careers
          .filter((career) => career.field === field)
          .sort((a, b) => a.title.localeCompare(b.title, "vi")),
      );
    });

    return map;
  }, [careers, fields]);

  const careerA = selection.jobA
    ? careersBySlug.get(selection.jobA)
    : undefined;
  const careerB = selection.jobB
    ? careersBySlug.get(selection.jobB)
    : undefined;

 useEffect(() => {
  // Selection phải đồng bộ khi cặp nghề trên URL thay đổi.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  setSelection(initialSelection);
}, [initialSelection]);

useEffect(() => {
  if (hasInitialPair) {
    storageHydratedRef.current = true;
    return;
  }

  try {
    const saved = sessionStorage.getItem(CAREER_COMPARE_STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved) as Partial<CompareSelection>;

      // sessionStorage chỉ tồn tại trên client nên cần hydrate sau mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelection({
        ...EMPTY_COMPARE_SELECTION,
        ...parsed,
        fieldA: parsed.fieldA || "",
        fieldB: parsed.fieldB || "",
        jobA: parsed.jobA || "",
        jobB: parsed.jobB || "",
        hasResult: false,
      });
    }
  } catch {
    sessionStorage.removeItem(CAREER_COMPARE_STORAGE_KEY);
  } finally {
    storageHydratedRef.current = true;
  }
}, [hasInitialPair]);

useEffect(() => {
  if (!storageHydratedRef.current || hasInitialPair) return;

  sessionStorage.setItem(
    CAREER_COMPARE_STORAGE_KEY,
    JSON.stringify(selection),
  );
}, [hasInitialPair, selection]);

  function updateSelection(partial: Partial<CompareSelection>) {
    setSelection((current) => ({ ...current, ...partial }));
  }

  function handleFieldChange(side: "A" | "B", value: string) {
    if (side === "A") {
      updateSelection({ fieldA: value, jobA: "", hasResult: false });
      return;
    }

    updateSelection({ fieldB: value, jobB: "", hasResult: false });
  }

  function handleJobChange(side: "A" | "B", value: string) {
    updateSelection(
      side === "A"
        ? { jobA: value, hasResult: false }
        : { jobB: value, hasResult: false },
    );
  }

  function handleQuickPair(a: string, b: string) {
    const first = careersBySlug.get(a);
    const second = careersBySlug.get(b);
    if (!first || !second) return;

    const nextSelection = {
      fieldA: first.field,
      jobA: first.slug,
      fieldB: second.field,
      jobB: second.slug,
      hasResult: false,
    };

    setSelection(nextSelection);
    sessionStorage.setItem(CAREER_COMPARE_STORAGE_KEY, JSON.stringify(nextSelection));
    router.push(makeCompareUrl(first.slug, second.slug));
  }

  function handleCompare() {
    if (!selection.jobA || !selection.jobB) {
      alert("Bạn hãy chọn đủ 2 nghề để so sánh.");
      return;
    }

    if (selection.jobA === selection.jobB) {
      alert("Bạn hãy chọn 2 nghề khác nhau để so sánh.");
      return;
    }

    const nextSelection = { ...selection, hasResult: false };
    setSelection(nextSelection);
    sessionStorage.setItem(CAREER_COMPARE_STORAGE_KEY, JSON.stringify(nextSelection));
    router.push(makeCompareUrl(selection.jobA, selection.jobB));
  }

  function handleReset() {
    sessionStorage.removeItem(CAREER_COMPARE_STORAGE_KEY);
    setSelection(EMPTY_COMPARE_SELECTION);
    router.push(COMPARE_BASE_PATH, { scroll: false });
  }

  function handleSwap() {
    setSelection((current) => {
      const next = {
        fieldA: current.fieldB,
        jobA: current.jobB,
        fieldB: current.fieldA,
        jobB: current.jobA,
        hasResult: current.hasResult,
      };

      sessionStorage.setItem(
        CAREER_COMPARE_STORAGE_KEY,
        JSON.stringify({ ...next, hasResult: false }),
      );

      return { ...next, hasResult: false };
    });
  }

  if (pickerOnly) {
    return (
      <main
        id="ci-compare-tool-picker"
        className="ci-compare-result-page ci-compare-picker-only-page"
      >
        <section className="ci-compare-board ci-compare-board-compact ci-compare-board-after-related">
          <div className="ci-board-head">
            <h2>So sánh cặp nghề khác</h2>
            <p>Chọn lại hai nghề nếu bạn muốn xem một báo cáo so sánh khác.</p>
          </div>

          <div className="ci-picker-grid">
            <PickerCard
              label="Nghề 1"
              fieldValue={selection.fieldA}
              jobValue={selection.jobA}
              fields={fields}
              jobs={
                selection.fieldA
                  ? careersByField.get(selection.fieldA) || []
                  : []
              }
              onFieldChange={(value) => handleFieldChange("A", value)}
              onJobChange={(value) => handleJobChange("A", value)}
            />

            <div className="ci-swap-wrap">
              <button
                type="button"
                onClick={handleSwap}
                aria-label="Đổi vị trí 2 nghề"
              >
                <IconSwitch />
              </button>
            </div>

            <PickerCard
              label="Nghề 2"
              fieldValue={selection.fieldB}
              jobValue={selection.jobB}
              fields={fields}
              jobs={
                selection.fieldB
                  ? careersByField.get(selection.fieldB) || []
                  : []
              }
              onFieldChange={(value) => handleFieldChange("B", value)}
              onJobChange={(value) => handleJobChange("B", value)}
            />
          </div>

          <div className="ci-actions">
            <button
              className="ci-main-btn"
              type="button"
              onClick={handleCompare}
            >
              <IconCompare />
              So sánh ngay
            </button>

            <button className="ci-sub-btn" type="button" onClick={handleReset}>
              Làm lại
            </button>
          </div>
        </section>
      </main>
    );
  }

  const canRenderResult =
    resultFirst && careerA && careerB && careerA.slug !== careerB.slug;

  if (resultFirst) {
    return (
      <main id="ci-compare-tool" className="ci-compare-result-page">
        {canRenderResult && careerA && careerB ? (
          <CompareResults
            a={careerA}
            b={careerB}
            careers={careers}
            resultsRef={resultsRef}
            footerSlot={footerSlot}
          />
        ) : null}
      </main>
    );
  }

  return (
    <main id="ci-compare-tool">
      <section className="ci-tool-hero">
        <div className="ci-hero-copy">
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
              So sánh nghề
            </span>
          </div>

          <h1>So sánh nghề</h1>

          <p>
            Chọn hai nghề để đặt cạnh nhau và xem khác biệt về lĩnh vực, vị trí
            việc làm, kỹ năng, lộ trình thăng tiến, tác động của AI và các hướng
            chuyển ngang. Công cụ này phù hợp khi bạn đang phân vân giữa hai lựa
            chọn nghề nghiệp.
          </p>
        </div>

        <div className="ci-hero-panel">
          <div className="ci-panel-stat">
            <span>{careers.length}</span>
            <p>nghề trong dữ liệu</p>
          </div>

          <div className="ci-panel-stat">
            <span>{fields.length}</span>
            <p>lĩnh vực nghề nghiệp</p>
          </div>
        </div>
      </section>

      <section className="ci-compare-board">
        <div className="ci-board-head">
          <h2>
            {resultFirst
              ? "Đổi cặp nghề để so sánh lại"
              : "Chọn 2 nghề để so sánh"}
          </h2>
          <p>
            Bắt đầu từ lĩnh vực bạn quan tâm, sau đó chọn nghề cụ thể để so
            sánh.
          </p>
        </div>

        <div className="ci-picker-grid">
          <PickerCard
            label="Nghề 1"
            fieldValue={selection.fieldA}
            jobValue={selection.jobA}
            fields={fields}
            jobs={
              selection.fieldA ? careersByField.get(selection.fieldA) || [] : []
            }
            onFieldChange={(value) => handleFieldChange("A", value)}
            onJobChange={(value) => handleJobChange("A", value)}
          />

          <div className="ci-swap-wrap">
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Đổi vị trí 2 nghề"
            >
              <IconSwitch />
            </button>
          </div>

          <PickerCard
            label="Nghề 2"
            fieldValue={selection.fieldB}
            jobValue={selection.jobB}
            fields={fields}
            jobs={
              selection.fieldB ? careersByField.get(selection.fieldB) || [] : []
            }
            onFieldChange={(value) => handleFieldChange("B", value)}
            onJobChange={(value) => handleJobChange("B", value)}
          />
        </div>

        <div className="ci-actions">
          <button className="ci-main-btn" type="button" onClick={handleCompare}>
            <IconCompare />
            So sánh ngay
          </button>

          <button className="ci-sub-btn" type="button" onClick={handleReset}>
            Làm lại
          </button>
        </div>

        <div className="ci-quick-pairs" aria-label="Gợi ý so sánh nhanh">
          <span>Gợi ý nhanh:</span>
          {QUICK_COMPARE_PAIRS.map((pair) => (
            <button
              key={pair.label}
              type="button"
              onClick={() => handleQuickPair(pair.a, pair.b)}
            >
              {pair.label}
            </button>
          ))}
        </div>
      </section>

      <section className="ci-popular-section">
        <div className="ci-section-head">
          <h2>Một số nghề thường được so sánh</h2>
          <p>Chọn nhanh một nghề để đưa vào ô so sánh.</p>
        </div>

        <div className="ci-popular-grid">
          {QUICK_COMPARE_PAIRS.map((pair) => {
            const first = careersBySlug.get(pair.a);
            const second = careersBySlug.get(pair.b);

            if (!first || !second) return null;

            return (
              <button
                key={pair.label}
                type="button"
                className="ci-popular-card ci-popular-pair"
                onClick={() => handleQuickPair(pair.a, pair.b)}
              >
                <b>{pair.label}</b>
                <small>
                  Khác chính:{" "}
                  {first.field === second.field
                    ? "kỹ năng, áp lực, lộ trình"
                    : "lĩnh vực, kỹ năng, môi trường"}
                </small>
                <span>So sánh →</span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
