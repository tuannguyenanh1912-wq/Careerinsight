"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CareerCompareItem } from "@/lib/career-compare-data";
import type {
  CareerComparison,
  CompareSplit,
} from "@/lib/career-compare-types";
import {
  makeCompareUrl,
  COMPARE_BASE_PATH,
} from "@/lib/career-compare-routing";

type CompareSelection = {
  fieldA: string;
  fieldB: string;
  jobA: string;
  jobB: string;
  hasResult: boolean;
};

const STORAGE_KEY = "ci-career-compare-state-v2";

const EMPTY_SELECTION: CompareSelection = {
  fieldA: "",
  fieldB: "",
  jobA: "",
  jobB: "",
  hasResult: false,
};

const quickPairs = [
  { label: "Kế toán vs Kiểm toán", a: "ke-toan-doanh-nghiep", b: "kiem-toan" },
  { label: "SEO vs Content", a: "seo", b: "content-marketing" },
  { label: "Dev vs Data", a: "lap-trinh-phan-mem", b: "data-analyst" },
  {
    label: "Thi công vs QS",
    a: "thi-cong-hien-truong",
    b: "qs-quan-ly-khoi-luong-chi-phi-xay-dung",
  },
];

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

    if (!left || !right || left.slug === right.slug) return EMPTY_SELECTION;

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
    const saved = sessionStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved) as Partial<CompareSelection>;

      // sessionStorage chỉ tồn tại trên client nên cần hydrate sau mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelection({
        ...EMPTY_SELECTION,
        ...parsed,
        fieldA: parsed.fieldA || "",
        fieldB: parsed.fieldB || "",
        jobA: parsed.jobA || "",
        jobB: parsed.jobB || "",
        hasResult: false,
      });
    }
  } catch {
    sessionStorage.removeItem(STORAGE_KEY);
  } finally {
    storageHydratedRef.current = true;
  }
}, [hasInitialPair]);

useEffect(() => {
  if (!storageHydratedRef.current || hasInitialPair) return;

  sessionStorage.setItem(
    STORAGE_KEY,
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
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextSelection));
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
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextSelection));
    router.push(makeCompareUrl(selection.jobA, selection.jobB));
  }

  function handleReset() {
    sessionStorage.removeItem(STORAGE_KEY);
    setSelection(EMPTY_SELECTION);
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
        STORAGE_KEY,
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
          <div className="ci-context-row">
            <Link href="/cong-cu" className="ci-context-pill">
              Công cụ nghề nghiệp
            </Link>
            <span>•</span>
            <Link href="/cong-cu/so-sanh-nghe" className="ci-context-text">
              Công cụ so sánh nghề
            </Link>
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
          {quickPairs.map((pair) => (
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
          {quickPairs.map((pair) => {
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

function CompareResults({
  a,
  b,
  careers,
  resultsRef,
  footerSlot,
}: {
  a: CareerCompareItem;
  b: CareerCompareItem;
  careers: CareerCompareItem[];
  resultsRef: RefObject<HTMLElement | null>;
  footerSlot?: ReactNode;
}) {
  const [comparison, setComparison] = useState<CareerComparison | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const careerLinkMap = useMemo(() => buildCareerLinkMap(careers), [careers]);

  useEffect(() => {
    let cancelled = false;

    async function loadComparison() {
      setIsLoading(true);
      setErrorMessage("");
      setComparison(null);

      try {
        const params = new URLSearchParams({ left: a.slug, right: b.slug });
        const response = await fetch(
          `/api/career-compare?${params.toString()}`,
        );
        if (!response.ok) throw new Error("Không tải được kết quả so sánh.");

        const data = (await response.json()) as CareerComparison;
        if (!cancelled) setComparison(data);
      } catch {
        if (!cancelled) {
          setErrorMessage(
            "Chưa tải được kết luận so sánh. Hãy thử chọn lại hai nghề.",
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadComparison();

    return () => {
      cancelled = true;
    };
  }, [a.slug, b.slug]);

  return (
    <section ref={resultsRef} className="ci-results">
      <div className="ci-result-head ci-result-head-battle">
        <span className="ci-kicker">Báo cáo so sánh nghề</span>
        <h1>
          <span>{a.title}</span>
          <em>VS</em>
          <span>{b.title}</span>
        </h1>
        <p>
          Hai nghề được đặt cạnh nhau theo cùng một bộ tiêu chí để bạn dễ nhìn
          ra điểm giống, điểm khác và hướng phù hợp hơn với mục tiêu cá nhân.
        </p>
      </div>

      <div className="ci-result-grid">
        <CareerCard career={a} />
        <CareerCard career={b} />
      </div>

      {isLoading && (
        <div className="ci-loading-card">
          Đang tính mức tương đồng nghề nghiệp...
        </div>
      )}

      {errorMessage && <div className="ci-error-card">{errorMessage}</div>}

      {comparison && (
        <>
          <DecisionSummary a={a} b={b} comparison={comparison} />
          <CompareTable
            a={a}
            b={b}
            comparison={comparison}
            careerLinkMap={careerLinkMap}
          />
        </>
      )}

      {footerSlot ? <div className="ci-report-footer">{footerSlot}</div> : null}
    </section>
  );
}

function PickerCard({
  label,
  fieldValue,
  jobValue,
  fields,
  jobs,
  onFieldChange,
  onJobChange,
}: {
  label: string;
  fieldValue: string;
  jobValue: string;
  fields: string[];
  jobs: CareerCompareItem[];
  onFieldChange: (value: string) => void;
  onJobChange: (value: string) => void;
}) {
  return (
    <div className="ci-picker-card">
      <div className="ci-picker-title">
        <span className="ci-card-icon">
          <IconBriefcase />
        </span>
        <b>{label}</b>
      </div>

      <label>
        <span>Lĩnh vực</span>
        <select
          value={fieldValue}
          onChange={(event) => onFieldChange(event.target.value)}
        >
          <option value="">Chọn lĩnh vực</option>
          {fields.map((field) => (
            <option key={field} value={field}>
              {field}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>Nghề</span>
        <select
          value={jobValue}
          disabled={!fieldValue}
          onChange={(event) => onJobChange(event.target.value)}
        >
          <option value="">Chọn nghề</option>
          {jobs.map((job) => (
            <option key={job.slug} value={job.slug}>
              {job.title}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

function CareerCard({ career }: { career: CareerCompareItem }) {
  return (
    <article className="ci-career-card">
      <h3>
        <span className="ci-card-icon">
          <IconBriefcase />
        </span>
        <span>{career.title}</span>
      </h3>

      <Link className="ci-field-chip" href={career.fieldUrl}>
        {career.field}
      </Link>

      <p>{career.lead}</p>
      <p>
        <strong>Vị trí thường gặp:</strong> {career.positions}
      </p>

      <TagRow tags={career.tags.length ? career.tags : [career.field]} />

      <div className="ci-card-actions">
        <Link href={career.url}>Xem hồ sơ nghề</Link>
        <Link href={career.fieldUrl}>Xem lĩnh vực</Link>
      </div>
    </article>
  );
}

function DecisionSummary({
  a,
  b,
  comparison,
}: {
  a: CareerCompareItem;
  b: CareerCompareItem;
  comparison: CareerComparison;
}) {
  return (
    <section className="ci-decision-summary" aria-label="Kết luận nhanh">
      <div className="ci-decision-intro">
        <div>
          <span className="ci-kicker">CareerInsight khuyến nghị</span>
          <h3>Nên chọn nghề nào?</h3>
        </div>

        <div
          className="ci-similarity-badge"
          aria-label={`Mức giống nhau ${comparison.similarity}%`}
        >
          <b>{comparison.similarity}%</b>
          <span>mức giống nhau</span>
          <small>Độ tin cậy: {comparison.confidence}</small>
        </div>
      </div>

      <p className="ci-decision-lead">{comparison.advice}</p>

      <MetricShowdown
        metrics={comparison.metrics}
        leftTitle={a.title}
        rightTitle={b.title}
      />

      <div className="ci-decision-columns">
        <div className="ci-insight-panel is-common">
          <b>Điểm giống nhau</b>
          <BulletList items={comparison.commonHighlights} />
        </div>

        <div className="ci-insight-panel is-different">
          <b>Khác biệt lớn</b>
          <BulletList items={comparison.differenceHighlights} />
        </div>
      </div>

      <div className="ci-choice-columns">
        <div>
          <b>Nghiêng về {a.title} nếu</b>
          <BulletList items={comparison.chooseLeft} />
        </div>
        <div>
          <b>Nghiêng về {b.title} nếu</b>
          <BulletList items={comparison.chooseRight} />
        </div>
      </div>
    </section>
  );
}

function MetricShowdown({
  metrics,
  leftTitle,
  rightTitle,
}: {
  metrics: CareerComparison["metrics"];
  leftTitle: string;
  rightTitle: string;
}) {
  const visible = metrics
    .filter((metric) => metric.leftScore !== null || metric.rightScore !== null)
    .slice(0, 4);

  if (!visible.length) return null;

  return (
    <div className="ci-metric-showdown" aria-label="So sánh chỉ số nhanh">
      {visible.map((metric) => {
        return (
          <div className="ci-metric-showdown-row" key={metric.label}>
            <b>{metric.label}</b>

            <div className="ci-metric-bar-pair">
              <span title={leftTitle}>{leftTitle}</span>
              <ProgressBar score={metric.leftScore} />
              <em>{metric.leftValue}</em>
            </div>

            <div className="ci-metric-bar-pair">
              <span title={rightTitle}>{rightTitle}</span>
              <ProgressBar score={metric.rightScore} />
              <em>{metric.rightValue}</em>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function CompareTable({
  a,
  b,
  comparison,
  careerLinkMap,
}: {
  a: CareerCompareItem;
  b: CareerCompareItem;
  comparison: CareerComparison;
  careerLinkMap: Map<string, string>;
}) {

 const rows: [string, ReactNode, ReactNode][] = [
  [
    "Lĩnh vực",
    <Link key="field-left" href={a.fieldUrl}>
      {a.field}
    </Link>,
    <Link key="field-right" href={b.fieldUrl}>
      {b.field}
    </Link>,
  ],
  ["Tổng quan", a.lead, b.lead],
  [
    "Các chỉ số so sánh",
    <MetricCompareGrid
      key="metrics-left"
      metrics={comparison.metrics}
      side="left"
    />,
    <MetricCompareGrid
      key="metrics-right"
      metrics={comparison.metrics}
      side="right"
    />,
  ],
  ["Các vị trí việc làm", a.positions, b.positions],
  [
    "Lộ trình thăng tiến",
    <SplitChipGroup
      key="roadmap-left"
      split={comparison.roadmap}
      side="left"
      fallback={pathParts(a.path)}
    />,
    <SplitChipGroup
      key="roadmap-right"
      split={comparison.roadmap}
      side="right"
      fallback={pathParts(b.path)}
    />,
  ],
  [
    "Kỹ năng quan trọng",
    <SplitChipGroup
      key="skills-left"
      split={comparison.skills}
      side="left"
      fallback={a.skills}
    />,
    <SplitChipGroup
      key="skills-right"
      split={comparison.skills}
      side="right"
      fallback={b.skills}
    />,
  ],
  [
    "Công cụ / chứng chỉ",
    <SplitChipGroup
      key="tools-left"
      split={comparison.tools}
      side="left"
      fallback={a.tools}
      compact
    />,
    <SplitChipGroup
      key="tools-right"
      split={comparison.tools}
      side="right"
      fallback={b.tools}
      compact
    />,
  ],
  [
    "AI sẽ thay đổi nghề này như thế nào?",
    <AiCompareList
      key="ai-left"
      items={a.ai}
      common={comparison.ai.common}
    />,
    <AiCompareList
      key="ai-right"
      items={b.ai}
      common={comparison.ai.common}
    />,
  ],
  [
    "Triển vọng 2026–2030",
    <PairList
      key="forecast-left"
      items={comparison.forecast.left}
    />,
    <PairList
      key="forecast-right"
      items={comparison.forecast.right}
    />,
  ],
  [
    "Hướng chuyển nghề phù hợp",
    <SplitChipGroup
      key="transitions-left"
      split={comparison.transitions}
      side="left"
      fallback={transitionParts(a.transitions)}
      linkMap={careerLinkMap}
    />,
    <SplitChipGroup
      key="transitions-right"
      split={comparison.transitions}
      side="right"
      fallback={transitionParts(b.transitions)}
      linkMap={careerLinkMap}
    />,
  ],
  [
    "Môi trường làm việc",
    <EnvironmentGroups
      key="environment-left"
      groups={comparison.environment.left}
      common={comparison.environment.common}
    />,
    <EnvironmentGroups
      key="environment-right"
      groups={comparison.environment.right}
      common={comparison.environment.common}
    />,
  ],
]; 

  return (
    <div className="ci-compare-table-wrap">
      <table className="ci-detail-table">
        <thead>
          <tr>
            <th>Nghề</th>
            <th>{a.title}</th>
            <th>{b.title}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, first, second]) => (
            <tr key={label}>
              <td>{label}</td>
              <td>{first}</td>
              <td>{second}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MetricCompareGrid({
  metrics,
  side,
}: {
  metrics: CareerComparison["metrics"];
  side: "left" | "right";
}) {
  if (!metrics.length)
    return <span className="ci-muted-value">Đang cập nhật</span>;

  return (
    <div className="ci-metric-grid">
      {metrics.map((metric: CareerComparison["metrics"][number]) => {
        const value = side === "left" ? metric.leftValue : metric.rightValue;
        const score = side === "left" ? metric.leftScore : metric.rightScore;
        const isWinner = metric.winner === side || metric.winner === "equal";

        return (
          <div
            className={`ci-metric${isWinner ? " is-strong" : ""}`}
            key={metric.label}
          >
            <small>{metric.label}</small>
            <b>{value || "Đang cập nhật"}</b>
            <ProgressBar score={score} />
          </div>
        );
      })}
    </div>
  );
}

function ProgressBar({ score }: { score: number | null }) {
  if (score === null)
    return <i className="ci-progress-mini is-empty" aria-hidden="true" />;

  return (
    <span className="ci-progress-mini" aria-label={`Điểm ${score}/10`}>
      <i style={{ width: `${Math.round(score * 10)}%` }} />
    </span>
  );
}

function SplitChipGroup({
  split,
  side,
  fallback,
  compact = false,
  linkMap,
}: {
  split: CompareSplit;
  side: "left" | "right";
  fallback: string[];
  compact?: boolean;
  linkMap?: Map<string, string>;
}) {
  const sideItems = side === "left" ? split.leftOnly : split.rightOnly;

  if (!split.common.length && !sideItems.length) {
    return (
      <ChipList items={fallback} limit={compact ? 7 : 10} linkMap={linkMap} />
    );
  }

  return (
    <div className="ci-split-list">
      {split.common.length ? (
        <div>
          <b>Điểm chung</b>
          <ChipList
            items={split.common}
            variant="common"
            limit={compact ? 5 : 8}
            linkMap={linkMap}
          />
        </div>
      ) : null}

      {sideItems.length ? (
        <div>
          <b>Điểm khác biệt</b>
          <ChipList
            items={sideItems}
            variant="unique"
            limit={compact ? 7 : 10}
            linkMap={linkMap}
          />
        </div>
      ) : null}
    </div>
  );
}

function ChipList({
  items,
  variant,
  limit = 10,
  linkMap,
}: {
  items: string[];
  variant?: "common" | "unique";
  limit?: number;
  linkMap?: Map<string, string>;
}) {
  const filtered = items.map((item) => item.trim()).filter(Boolean);
  if (!filtered.length)
    return <span className="ci-muted-value">Đang cập nhật</span>;

  const visible = filtered.slice(0, limit);
  const hidden = Math.max(0, filtered.length - visible.length);

  return (
    <div className={`ci-path${variant ? ` is-${variant}` : ""}`}>
      {visible.map((item) => {
        const href = linkMap?.get(normalizeForView(item));

        return href ? (
          <Link
            key={item}
            href={href}
            className="ci-linked-chip"
            title={`Xem hồ sơ nghề ${item}`}
            prefetch
          >
            {item}
            <small aria-hidden="true">↗</small>
          </Link>
        ) : (
          <span key={item}>{item}</span>
        );
      })}
      {hidden ? <span>+{hidden}</span> : null}
    </div>
  );
}

function AiCompareList({
  items,
  common,
}: {
  items: [string, string, string][];
  common: string[];
}) {
  if (!items.length)
    return <span className="ci-muted-value">Đang cập nhật</span>;

  const commonKeys = new Set(common.map(normalizeForView));

  return (
    <ul className="ci-mini-list ci-ai-list">
      {items.slice(0, 5).map(([task, level, desc]) => {
        const isCommon = commonKeys.has(normalizeForView(task));

        return (
          <li key={`${task}-${level}`} className={isCommon ? "is-common" : ""}>
            <strong>{task || "Tác động AI"}</strong>
            {isCommon ? <em>Điểm chung</em> : null}
            {level ? ` — ${level}` : null}
            {desc ? (
              <>
                <br />
                <span>{desc}</span>
              </>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

function EnvironmentGroups({
  groups,
  common,
}: {
  groups: Record<string, string[]>;
  common: string[];
}) {
  const commonKeys = new Set(common.map(normalizeForView));
  const entries = Object.entries(groups).filter(([, items]) => items.length);

  if (!entries.length)
    return <span className="ci-muted-value">Đang cập nhật</span>;

  return (
    <div className="ci-env-groups">
      {entries.map(([title, items]) => (
        <section className="ci-env-card" key={title}>
          <b>{title}</b>
          <ul>
            {items.slice(0, 4).map((item) => {
              const isCommon = commonKeys.has(
                normalizeForView(`${title}: ${item}`),
              );

              return (
                <li className={isCommon ? "is-common-env" : ""} key={item}>
                  {item}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  if (!items.length) return null;

  return (
    <ul className="ci-bullet-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function TagRow({ tags }: { tags: string[] }) {
  if (!tags.length) return null;

  return (
    <div className="ci-tag-row">
      {tags.slice(0, 6).map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  );
}

function PairList({ items }: { items: [string, string][] }) {
  if (!items.length)
    return <span className="ci-muted-value">Đang cập nhật</span>;

  return (
    <ul className="ci-mini-list">
      {items.slice(0, 4).map(([title, desc]) => (
        <li key={`${title}-${desc}`}>
          <strong>{title}</strong>
          {desc ? (
            <>
              <br />
              <span>{desc}</span>
            </>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function buildCareerLinkMap(careers: CareerCompareItem[]) {
  const map = new Map<string, string>();

  careers.forEach((career) => {
    const variants = [
      career.title,
      career.title.replace(/\s*\([^)]*\)\s*/g, " ").trim(),
      career.slug.replace(/-/g, " "),
    ];

    variants.forEach((variant) => {
      const key = normalizeForView(variant);
      if (key && !map.has(key)) map.set(key, career.url);
    });
  });

  return map;
}

function pathParts(path: string) {
  return String(path || "")
    .split("→")
    .map((item) => item.trim())
    .filter(Boolean);
}

function transitionParts(transitions: string) {
  return String(transitions || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeForView(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function IconCompare() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 4H4v6" />
      <path d="M14 20h6v-6" />
      <path d="M20 4l-7 7" />
      <path d="M4 20l7-7" />
    </svg>
  );
}

function IconBriefcase() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5h6v2" />
      <path d="M3 12h18" />
    </svg>
  );
}

function IconSwitch() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 7h11l-3-3" />
      <path d="M17 17H6l3 3" />
      <path d="M18 7l-3 3" />
      <path d="M6 17l3-3" />
    </svg>
  );
}
