"use client";

import Link from "next/link";
import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

import type { CareerCompareItem } from "@/lib/career-compare-data";
import type { CareerComparison, CompareSplit } from "@/lib/career-compare-types";

import { IconBriefcase } from "./icons";
import {
  buildCareerLinkMap,
  normalizeForView,
  pathParts,
  transitionParts,
} from "./utils";

export default function CompareResults({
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
