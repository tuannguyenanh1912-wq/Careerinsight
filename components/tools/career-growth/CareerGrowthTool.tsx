"use client";

import Link from "next/link";

import { useEffect, useRef, useState } from "react";
import { CareerGrowthIcons, Icon } from "./Icons";
import type { CareerData, CareerPathItem, Field, FieldCareer } from "./types";
import { getAdvice, getJobsText, getNextText } from "./utils";

type PickerKey = "field" | "career" | "current" | "target";

type CareerPathItemWithYears = CareerPathItem & {
  years?: string;
};

function getItemYears(item?: CareerPathItem) {
  return typeof (item as CareerPathItemWithYears | undefined)?.years === "string"
    ? (item as CareerPathItemWithYears).years?.trim() || ""
    : "";
}

const pickerTitles: Record<PickerKey, string> = {
  field: "Chọn lĩnh vực",
  career: "Chọn nghề",
  current: "Chọn vị trí hiện tại",
  target: "Chọn vị trí mong muốn",
};

const UNKNOWN_TIME = "Đang cập nhật";

function getStepTime(item?: CareerPathItem) {
  const years = getItemYears(item);
  return years || UNKNOWN_TIME;
}

function parseYearRange(text?: string) {
  const raw = typeof text === "string" ? text.trim() : "";
  if (!raw || raw === UNKNOWN_TIME) return null;

  const numbers = raw.match(/\d+/g)?.map(Number) ?? [];
  if (numbers.length >= 2) return [numbers[0], numbers[1]] as const;
  if (numbers.length === 1) return [numbers[0], numbers[0]] as const;

  return null;
}

function getTotalTime(items: CareerPathItem[]) {
  let min = 0;
  let max = 0;

  for (const item of items) {
    const range = parseYearRange(getItemYears(item));
    if (!range) return UNKNOWN_TIME;
    min += range[0];
    max += range[1];
  }

  if (items.length === 0) return UNKNOWN_TIME;
  return min === max ? `${min} năm` : `${min}–${max} năm`;
}

function formatIncome(value?: string) {
  const raw = typeof value === "string" ? value.trim() : "";
  if (!raw) return "Đang cập nhật";

  const match = raw.match(
    /(?:\d+(?:[.,]\d+)?\s*[–-]\s*)?\d+(?:[.,]\d+)?\+?\s*triệu\/tháng/i
  );

  return match ? match[0].replace(/\s+/g, " ").trim() : raw;
}

function normalizeList(items?: string[] | string) {
  const normalized = Array.isArray(items) ? items : items ? [items] : [];
  return normalized.map((item) => String(item).trim()).filter(Boolean);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function pdfList(items?: string[] | string) {
  const normalized = normalizeList(items);
  if (normalized.length === 0) return "<p>Đang cập nhật.</p>";
  return `<ul>${normalized.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function downloadGrowthPdf(_payload?: unknown) {
  const printable = document.getElementById("resultPanel");

  if (!printable) {
    alert("Vui lòng tạo kế hoạch thăng tiến trước khi tải PDF.");
    return;
  }

  const printWindow = window.open("", "_blank", "width=1100,height=800");

  if (!printWindow) {
    alert("Trình duyệt đang chặn cửa sổ in. Vui lòng cho phép popup để tải PDF.");
    return;
  }

  const html = `
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <title>Kế hoạch thăng tiến nghề nghiệp</title>
  <style>
    @page {
      size: A4;
      margin: 18mm 14mm 20mm;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      font-family: Arial, sans-serif;
      color: #111827;
      line-height: 1.55;
      background: #fff;
    }

    .pdf-page {
      max-width: 780px;
      margin: 0 auto;
    }

    .pdf-header {
      border-bottom: 2px solid #cf3f74;
      padding-bottom: 14px;
      margin-bottom: 22px;
    }

    .pdf-brand {
      color: #9f2958;
      font-weight: 800;
      font-size: 18px;
      margin-bottom: 8px;
    }

    h1 {
      font-size: 30px;
      line-height: 1.2;
      margin: 0;
    }

    h2 {
      font-size: 22px;
      margin: 24px 0 10px;
      page-break-after: avoid;
    }

    h3 {
      font-size: 18px;
      margin: 18px 0 8px;
      page-break-after: avoid;
    }

    p {
      margin: 0 0 10px;
    }

    ul {
      margin: 8px 0 14px;
      padding-left: 22px;
    }

    li {
      margin: 5px 0;
    }

    .ci-form-actions,
    .ci-footer-actions,
    .ci-context-row,
    button,
    .ci-main-btn,
    .ci-sub-btn,
    .ci-link-btn {
      display: none !important;
    }

    .ci-result-wrap,
    .ci-result-hero,
    .ci-result-module,
    .ci-info-box,
    .ci-phase-card,
    .ci-metric-card {
      border: 1px solid #ead8e2;
      border-radius: 14px;
      padding: 16px;
      margin: 14px 0;
      background: #fff;
      box-shadow: none !important;
      page-break-inside: avoid;
    }

    .ci-result-wrap {
      border: none;
      padding: 0;
      margin: 0;
    }

    .ci-grid-2,
    .ci-grid-3,
    .ci-metric-row,
    .ci-phase-grid,
    .ci-next-card-v7 {
      display: block !important;
    }

    .ci-ladder-arc svg,
    .ci-ladder-track-v7,
    .ci-ladder-vertical:before {
      display: none !important;
    }

    .ci-ladder-card-v7,
    .ci-ladder-v-card {
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 12px;
      margin: 8px 0;
      page-break-inside: avoid;
    }

    .ci-ladder-role,
    .ci-kicker,
    .ci-chip,
    .ci-phase-label {
      font-size: 12px;
      font-weight: 700;
      color: #9f2958;
    }

    .ci-ladder-income,
    .ci-big-number {
      color: #047857 !important;
      font-weight: 800;
    }

    .pdf-footer {
      position: fixed;
      bottom: 8mm;
      left: 14mm;
      right: 14mm;
      border-top: 1px solid #e5e7eb;
      padding-top: 6px;
      font-size: 11px;
      color: #6b7280;
      display: flex;
      justify-content: space-between;
    }

    .pdf-footer:after {
      content: "Trang " counter(page);
    }
  </style>
</head>
<body>
  <div class="pdf-page">
    <div class="pdf-header">
      <div class="pdf-brand">CareerInsight.vn</div>
      <h1>Kế hoạch thăng tiến nghề nghiệp</h1>
    </div>

    ${printable.outerHTML}
  </div>

  <div class="pdf-footer">
    <span>CareerInsight.vn</span>
  </div>

  <script>
    window.onload = function () {
      setTimeout(function () {
        window.focus();
        window.print();
      }, 500);
    };
  </script>
</body>
</html>
`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}


export default function CareerGrowthTool({ fields }: { fields: Field[] }) {
  const [fieldIndex, setFieldIndex] = useState<number | null>(null);
  const [careerIndex, setCareerIndex] = useState<number | null>(null);
  const [careerData, setCareerData] = useState<CareerData | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [targetIndex, setTargetIndex] = useState<number | null>(null);
  const [openPicker, setOpenPicker] = useState<PickerKey | null>(null);
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  const resultRef = useRef<HTMLElement | null>(null);

  const selectedField = fieldIndex !== null ? fields[fieldIndex] : null;
  const selectedCareer =
    selectedField && careerIndex !== null ? selectedField.careers[careerIndex] : null;

  const canGenerate =
    Boolean(careerData) &&
    currentIndex !== null &&
    targetIndex !== null &&
    targetIndex > currentIndex;

  useEffect(() => {
    function closeDropdown(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (!target.closest(".ci-picker")) setOpenPicker(null);
    }

    document.addEventListener("click", closeDropdown);
    return () => document.removeEventListener("click", closeDropdown);
  }, []);

  async function loadCareer(career: FieldCareer) {
    setLoading(true);
    setLoadError("");
    setCareerData(null);
    setCurrentIndex(null);
    setTargetIndex(null);
    setGenerated(false);

    try {
      const response = await fetch(`/api/career-growth/${career.slug}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Không tìm thấy dữ liệu nghề.");
      }

      if (!Array.isArray(data.path) || data.path.length === 0) {
        throw new Error("Dữ liệu nghề chưa có lộ trình thăng tiến hợp lệ.");
      }

      setCareerData(data as CareerData);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Không tìm thấy dữ liệu nghề.");
    } finally {
      setLoading(false);
    }
  }

  function resetPlan() {
    setFieldIndex(null);
    setCareerIndex(null);
    setCareerData(null);
    setCurrentIndex(null);
    setTargetIndex(null);
    setOpenPicker(null);
    setGenerated(false);
    setLoadError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function generatePlan() {
    if (!canGenerate) return;
    setGenerated(true);
    setOpenPicker(null);

    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <div id="ci-growth-tool">
      <CareerGrowthIcons />

      <section className="ci-tool-hero">
       <div className="ci-context-row">
  <Link href="/cong-cu" className="ci-context-pill">
    Công cụ nghề nghiệp
  </Link>

  <span aria-hidden="true">•</span>

  <Link
    href="/cong-cu/ke-hoach-thang-tien"
    className="ci-context-text"
  >
    Công cụ kế hoạch thăng tiến
  </Link>
</div>
        <h1>Kế hoạch thăng tiến nghề nghiệp</h1>
        <p>
          Đây không phải công cụ dự đoán ngày bạn được thăng chức. Đây là bản đồ sự
          nghiệp giúp bạn hiểu cần đi qua những nấc nào, mất bao lâu và phải chứng
          minh điều gì để tiến gần hơn đến vị trí mong muốn.
        </p>
      </section>

      <section className="ci-tool-section ci-planner-card">
        <div className="ci-section-head">
          <h2>Tạo kế hoạch thăng tiến của bạn</h2>
          <p>
            Hãy chọn theo thứ tự. Mỗi trường đã chọn sẽ hiển thị rõ giá trị để bạn
            dễ kiểm tra trước khi tạo kế hoạch.
          </p>
        </div>

        <div className="ci-select-grid">
          <Picker
            type="field"
            icon="ci-icon-grid"
            title="Lĩnh vực nghề nghiệp"
            subtitle="Chọn nhóm lĩnh vực trước"
            placeholder="Chọn lĩnh vực"
            selectedText={selectedField?.name}
            openPicker={openPicker}
            setOpenPicker={setOpenPicker}
          >
            {fields.map((field, index) => (
              <button
                key={field.slug}
                type="button"
                className="ci-option"
                onClick={() => {
                  setFieldIndex(index);
                  setCareerIndex(null);
                  setCareerData(null);
                  setCurrentIndex(null);
                  setTargetIndex(null);
                  setGenerated(false);
                  setLoadError("");
                  setOpenPicker(null);
                }}
              >
                {field.name}
              </button>
            ))}
          </Picker>

          <Picker
            type="career"
            icon="ci-icon-briefcase"
            title="Nghề nghiệp"
            subtitle="Danh sách nghề theo lĩnh vực"
            placeholder="Chọn nghề"
            selectedText={selectedCareer?.title}
            disabled={!selectedField}
            openPicker={openPicker}
            setOpenPicker={setOpenPicker}
          >
            {selectedField?.careers.map((career, index) => (
              <button
                key={career.slug}
                type="button"
                className="ci-option"
                onClick={() => {
                  setCareerIndex(index);
                  setOpenPicker(null);
                  loadCareer(career);
                }}
              >
                {career.title}
              </button>
            ))}
          </Picker>

          <Picker
            type="current"
            icon="ci-icon-user"
            title="Vị trí hiện tại"
            subtitle="Nấc bạn đang đứng trong nghề"
            placeholder="Chọn vị trí hiện tại"
            selectedText={
              careerData && currentIndex !== null
                ? careerData.path[currentIndex]?.title
                : undefined
            }
            disabled={!careerData}
            openPicker={openPicker}
            setOpenPicker={setOpenPicker}
          >
            {careerData?.path.map((item, index) => (
              <button
                key={item.key}
                type="button"
                className="ci-option"
                onClick={() => {
                  setCurrentIndex(index);
                  setTargetIndex(null);
                  setGenerated(false);
                  setOpenPicker(null);
                }}
              >
                {item.title}
              </button>
            ))}
          </Picker>

          <Picker
            type="target"
            icon="ci-icon-target"
            title="Vị trí mong muốn thăng tiến"
            subtitle="Vị trí mục tiêu trong lộ trình"
            placeholder="Chọn vị trí mong muốn"
            selectedText={
              careerData && targetIndex !== null
                ? careerData.path[targetIndex]?.title
                : undefined
            }
            disabled={!careerData || currentIndex === null}
            openPicker={openPicker}
            setOpenPicker={setOpenPicker}
          >
            {careerData?.path.map((item, index) => (
              <button
                key={item.key}
                type="button"
                className="ci-option"
                disabled={currentIndex === null || index <= currentIndex}
                onClick={() => {
                  if (currentIndex !== null && index > currentIndex) {
                    setTargetIndex(index);
                    setGenerated(false);
                    setOpenPicker(null);
                  }
                }}
              >
                {item.title}
              </button>
            ))}
          </Picker>
        </div>

        {loading && <p className="ci-error-note">Đang tải dữ liệu nghề...</p>}
        {loadError && <p className="ci-error-note">{loadError}</p>}

        <div className="ci-form-actions">
          <button
            type="button"
            id="generatePlan"
            className="ci-main-btn"
            disabled={!canGenerate}
            onClick={generatePlan}
          >
            <Icon id="ci-icon-road" />
            Tạo kế hoạch thăng tiến
          </button>
          <button type="button" id="resetPlan" className="ci-sub-btn" onClick={resetPlan}>
            Làm lại
          </button>
        </div>
      </section>

      {generated &&
        canGenerate &&
        selectedField &&
        selectedCareer &&
        careerData &&
        currentIndex !== null &&
        targetIndex !== null && (
          <GrowthResult
            refEl={resultRef}
            field={selectedField}
            fieldCareer={selectedCareer}
            career={careerData}
            currentIndex={currentIndex}
            targetIndex={targetIndex}
          />
        )}
    </div>
  );
}

function Picker({
  type,
  icon,
  title,
  subtitle,
  placeholder,
  selectedText,
  disabled,
  openPicker,
  setOpenPicker,
  children,
}: {
  type: PickerKey;
  icon: string;
  title: string;
  subtitle: string;
  placeholder: string;
  selectedText?: string;
  disabled?: boolean;
  openPicker: PickerKey | null;
  setOpenPicker: (value: PickerKey | null) => void;
  children: React.ReactNode;
}) {
  const isOpen = openPicker === type;
  const isSelected = Boolean(selectedText);

  return (
    <div
      className={[
        "ci-picker",
        isOpen ? "is-open" : "",
        isSelected ? "is-selected" : "",
        disabled ? "is-disabled" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-picker={type}
    >
      <div className="ci-picker-top">
        <span className="ci-picker-icon">
          <Icon id={icon} />
        </span>
        <div>
          <b>{title}</b>
          <p>{subtitle}</p>
        </div>
        <em className="ci-status">{isSelected ? "Đã chọn" : "Chưa chọn"}</em>
      </div>

      <button
        type="button"
        className="ci-select-trigger"
        disabled={disabled}
        onClick={(event) => {
          event.stopPropagation();
          if (disabled) return;
          setOpenPicker(isOpen ? null : type);
        }}
      >
        <span>{selectedText || placeholder}</span>
        <Icon id="ci-icon-chevron" />
      </button>

      <div className="ci-dropdown" id={`dropdown-${type}`}>
        <div className="ci-dropdown-title">{pickerTitles[type]}</div>
        <div className="ci-separator" />
        <div className="ci-options">{children}</div>
      </div>
    </div>
  );
}

function GrowthResult({
  refEl,
  field,
  fieldCareer,
  career,
  currentIndex,
  targetIndex,
}: {
  refEl: React.RefObject<HTMLElement | null>;
  field: Field;
  fieldCareer: FieldCareer;
  career: CareerData;
  currentIndex: number;
  targetIndex: number;
}) {
  const path = career.path.slice(currentIndex, targetIndex + 1);
  const current = path[0];
  const target = path[path.length - 1];

  if (!current || !target) return null;

  const next = path[1] || target;
  const directPath = path.length <= 2;
  const showPathGuide = path.length > 2;
  const arcPathD = path.length === 3
    ? "M165 92 C330 26, 670 26, 835 92"
    : "M60 92 C260 8, 740 8, 940 92";
  const totalText = getTotalTime(path.slice(1));
  const compactTrail = path.map((item) => item.title).join(" → ");
  const isLongLadder = path.length >= 5;
  const previewFrom = directPath ? current : next;
  const previewTitle = directPath
    ? `Từ ${current.title} đến ${target.title}`
    : `Từ ${next.title} đến ${target.title}`;
  const previewYears = directPath ? getStepTime(target) : getTotalTime(path.slice(2));
  const advice = getAdvice(career, next, target);
  const nextText = getNextText(current, next, target, directPath);
  const jobsText = getJobsText(career);

  function handleDownloadPdf() {
    downloadGrowthPdf({
      fieldName: career.context?.field || field.name,
      careerTitle: career.title,
      current,
      target,
      path,
      totalText,
      next,
      advice,
      jobsText,
      transitions: career.transitions,
    });
  }

  return (
    <section id="resultPanel" ref={refEl} className="ci-result-wrap">
      <section className="ci-result-hero ci-result-hero-v7">
        <div className="ci-result-top">
          <div>
            <span className="ci-kicker">Bản đồ thăng tiến thực tế</span>
            <h2>
              Kế hoạch thăng tiến: {current.title} → {target.title}
            </h2>
            <p>{career.lead || "Đang cập nhật phần giới thiệu nghề."}</p>
            <p className="ci-result-note">
              Lưu ý: thời gian thực tế có thể thay đổi theo năng lực cá nhân, quy mô tổ chức,
              cơ hội nội bộ, tình hình thị trường và độ phức tạp của từng ngành.
            </p>
          </div>
        </div>

        <div className="ci-metric-row ci-metric-row-v7">
          <div className="ci-metric-card">
            <span>Lĩnh vực</span>
            <b>{career.context?.field || field.name}</b>
          </div>
          <div className="ci-metric-card">
            <span>Nghề nghiệp</span>
            <b>{career.title}</b>
          </div>
          <div className="ci-metric-card">
            <span>Thu nhập mục tiêu</span>
            <b>{formatIncome(target.income)}</b>
          </div>
        </div>

        <div
          className={`ci-ladder-panel ci-ladder-panel-v7 ${
            isLongLadder ? "is-long" : "is-short"
          }`}
        >
          {showPathGuide && (
            <div className="ci-ladder-arc" aria-hidden="true">
              <svg viewBox="0 0 1000 120" preserveAspectRatio="none">
                <path d={arcPathD} />
              </svg>
              <div className="ci-arc-label">
                <strong>{totalText}</strong>
                <span>
                  từ {current.title} đến {target.title}
                </span>
              </div>
            </div>
          )}

          {isLongLadder && (
            <div className="ci-ladder-total-v">
              <div>
                <span>Tổng thời gian ước tính</span>
                <strong>{totalText}</strong>
              </div>
              <small>
                Thời gian thường gặp để đi từ vị trí hiện tại đến vị trí mục tiêu, tính theo các nấc trung gian trong lộ trình.
              </small>
            </div>
          )}

          <div className="ci-ladder-track-v7">
            {path.map((item, index) => (
              <LadderHorizontalItem
                key={item.key}
                item={item}
                index={index}
                length={path.length}
                pathNextItem={path[index + 1]}
              />
            ))}
          </div>

          <div className="ci-ladder-vertical">
            {path.map((item, index) => (
              <LadderVerticalItem
                key={item.key}
                item={item}
                index={index}
                length={path.length}
                pathNextItem={path[index + 1]}
              />
            ))}
          </div>

          {showPathGuide && (
            <div className="ci-ladder-caption">Lộ trình tổng quan: {compactTrail}</div>
          )}
        </div>
      </section>

      <section className={`ci-result-module ci-module-next-v7 ${!directPath ? "is-soft" : ""}`}>
        <div className="ci-module-head">
          <div>
            <h2>
              Chặng ưu tiên: {current.title} → {next.title}
            </h2>
            <p>{nextText}</p>
          </div>
        </div>

        <div className="ci-next-card-v7">
          <div>
            <span>Chặng gần nhất</span>
            <strong>
              {current.title} → {next.title}
            </strong>
          </div>
          <div>
            <span>Thời gian thường gặp</span>
            <strong>{getStepTime(next)}</strong>
          </div>
          <div>
            <span>Thu nhập nấc kế tiếp</span>
            <strong>{formatIncome(next.income)}</strong>
          </div>
        </div>

        <div className="ci-chip-group">
          <span className="ci-chip is-dark">Tập trung nấc kế tiếp</span>
          <span className="ci-chip">Không nhảy cóc</span>
          <span className="ci-chip">Cần bằng chứng kết quả</span>
          <span className="ci-chip">Thời gian tính bằng năm</span>
        </div>
      </section>

      <section className="ci-result-module is-soft">
        <div className="ci-module-head">
          <div>
            <h2>Hành trang thăng tiến lên {next.title}</h2>
            <p>
              Đây là bộ tiêu chuẩn năng lực cần hoàn thiện để chứng minh bạn đã
              sẵn sàng nhận phạm vi trách nhiệm cao hơn ở chặng kế tiếp.
            </p>
          </div>
        </div>

        <div className="ci-grid-2">
          <InfoBox
            icon="ci-icon-briefcase"
            title="Kinh nghiệm tích lũy & phạm vi trách nhiệm"
            items={advice.experience}
          />
          <InfoBox
            icon="ci-icon-skill"
            title="Kỹ năng bổ sung & tư duy làm việc"
            items={advice.skills}
          />
          <InfoBox
            icon="ci-icon-file"
            title="Chứng chỉ nghề nghiệp & công cụ công nghệ"
            items={advice.tools}
          />
          <InfoBox
            icon="ci-icon-check"
            title="Điều kiện xét lên cấp"
            items={Array.isArray(next.next) ? next.next : next.next ? [next.next] : ["Đang cập nhật điều kiện chi tiết cho nấc này."]}
          />
        </div>
      </section>

      <section className="ci-result-module">
        <div className="ci-module-head">
          <div>
            <h2>{previewTitle}: bức tranh toàn cảnh đến vị trí mục tiêu</h2>
            <p>{target.insight || target.desc || "Đang cập nhật mô tả chi tiết cho vị trí mục tiêu."}</p>
          </div>
          <div className="ci-time-badge ci-small-badge">
            <span>{previewYears}</span>
            <small>thời gian thường gặp</small>
          </div>
        </div>

        <div className="ci-grid-3">
          <div className="ci-info-box">
            <b>Chuyên môn</b>
            <List items={previewFrom.skills} empty="Đang cập nhật kỹ năng chi tiết cho nấc này." />
          </div>
          <div className="ci-info-box">
            <b>Nhiệm vụ</b>
            <List items={target.tasks} empty="Đang cập nhật nhiệm vụ chi tiết cho vị trí mục tiêu." />
          </div>
          <div className="ci-info-box">
            <b>Điều kiện kế tiếp</b>
            <List items={target.next} empty="Đang cập nhật điều kiện chi tiết cho vị trí mục tiêu." />
          </div>
        </div>
      </section>

      <section className="ci-result-module is-soft">
        <div className="ci-module-head">
          <div>
            <h2>Các giai đoạn phát triển nghề nghiệp</h2>
            <p>
              Mỗi giai đoạn là một chặng tích lũy năng lực thực tế, thường được
              tính bằng năm và có thể nhanh hoặc chậm tùy môi trường làm việc.
            </p>
          </div>
        </div>

        <div className="ci-phase-grid">
          {path.slice(0, -1).map((item, index) => {
            const to = path[index + 1];
            const phaseName =
              index === 0
                ? "Giai đoạn gần nhất"
                : index === path.length - 2
                  ? "Giai đoạn về đích"
                  : `Giai đoạn ${index + 1}`;

            return (
              <div className="ci-phase-card" key={`${item.key}-${to.key}`}>
                <div className="ci-phase-label">{phaseName}</div>
                <h3>
                  {item.title} → {to.title}
                </h3>
                <b>{getStepTime(to)}</b>
                <p>{to.insight || to.desc || "Đang cập nhật mô tả chi tiết cho giai đoạn này."}</p>
                <List items={to.next} empty="Đang cập nhật điều kiện chi tiết cho giai đoạn này." />
              </div>
            );
          })}
        </div>
      </section>

      <section className="ci-result-module">
        <div className="ci-module-head">
          <div>
            <h2>Khi lên {target.title}, bạn nhận được gì?</h2>
            <p>{target.desc || target.insight || "Đang cập nhật mô tả chi tiết cho vị trí mục tiêu."}</p>
          </div>
        </div>

        <div className="ci-grid-2">
          <div className="ci-info-box ci-income-box">
            <b>
              <Icon id="ci-icon-money" />
              Thu nhập tham khảo
            </b>
            <p className="ci-big-number">{formatIncome(target.income)}</p>
            <p>Mức tham khảo có thể thay đổi theo khu vực, quy mô doanh nghiệp, năng lực và chu kỳ thị trường.</p>
          </div>
          <InfoBox icon="ci-icon-user" title="Quyền hạn và trách nhiệm mới" items={advice.authority} />
          <InfoBox icon="ci-icon-check" title="Lợi ích nghề nghiệp" items={advice.benefits} />
          <InfoBox icon="ci-icon-target" title="Rào cản thường gặp" items={advice.barriers} className="ci-warning-box" />
        </div>
      </section>

      <section className="ci-result-module">
        <div className="ci-module-head">
          <div>
            <h2>Thông tin ngành và hướng chuyển ngang liên quan</h2>
            <p>
              Nếu lộ trình thăng tiến thẳng gặp rào cản do cơ cấu tổ chức, bạn
              có thể cân nhắc các hướng dịch chuyển ngang có cùng nền tảng chuyên môn
              để mở rộng cơ hội.
            </p>
          </div>
        </div>

        <div className="ci-grid-2">
          <div className="ci-info-box">
            <b>
              <Icon id="ci-icon-grid" />
              Thông tin ngành đang xem
            </b>
            <List
              items={[
                `Lĩnh vực: ${career.context?.field || field.name}`,
                `Nghề: ${career.title}`,
                `Vị trí việc làm thường gặp: ${jobsText}`,
              ]}
              empty="Đang cập nhật thông tin ngành."
            />
          </div>

          <div className="ci-info-box">
            <b>
              <Icon id="ci-icon-compare" />
              Hướng chuyển ngang liên quan
            </b>
            {career.transitions?.length ? (
              <div className="ci-related">
                {career.transitions.map((item) => (
                  <a href={item.url} key={item.url}>
                    {item.title}
                  </a>
                ))}
              </div>
            ) : (
              <p className="ci-empty-note">Đang cập nhật hướng chuyển ngang liên quan.</p>
            )}
          </div>
        </div>

        <div className="ci-footer-actions">
          <button type="button" className="ci-main-btn" onClick={handleDownloadPdf}>
            <Icon id="ci-icon-file" />
            Tải kế hoạch định dạng PDF
          </button>
        </div>
      </section>
    </section>
  );
}

function LadderHorizontalItem({
  item,
  pathNextItem,
  index,
  length,
}: {
  item: CareerPathItem;
  pathNextItem?: CareerPathItem;
  index: number;
  length: number;
}) {
  const role =
    index === 0
      ? "VỊ TRÍ HIỆN TẠI"
      : index === length - 1
        ? "VỊ TRÍ MỤC TIÊU"
        : "VỊ TRÍ TRUNG GIAN";

  return (
    <>
      <div
        className={`ci-ladder-card-v7 ${index === 0 ? "is-current" : ""} ${
          index === length - 1 ? "is-target" : ""
        }`}
      >
        <span className="ci-ladder-role">{role}</span>
        <strong>{item.title}</strong>
        <span className="ci-ladder-income">{formatIncome(item.income)}</span>
      </div>
      {index < length - 1 && (
        <div className="ci-ladder-segment">
          <span>{getStepTime(pathNextItem)}</span>
          <i />
        </div>
      )}
    </>
  );
}

function LadderVerticalItem({
  item,
  pathNextItem,
  index,
  length,
}: {
  item: CareerPathItem;
  pathNextItem?: CareerPathItem;
  index: number;
  length: number;
}) {
  const role =
    index === 0
      ? "VỊ TRÍ HIỆN TẠI"
      : index === length - 1
        ? "VỊ TRÍ MỤC TIÊU"
        : "VỊ TRÍ TRUNG GIAN";

  return (
    <>
      <div
        className={`ci-ladder-v-row ${index === 0 ? "is-current" : ""} ${
          index === length - 1 ? "is-target" : ""
        }`}
      >
        <span className="ci-ladder-v-dot" aria-hidden="true" />
        <div className="ci-ladder-v-card">
          <span className="ci-ladder-role">{role}</span>
          <strong>{item.title}</strong>
          <span className="ci-ladder-income">{formatIncome(item.income)}</span>
        </div>
      </div>

      {index < length - 1 && (
        <div className="ci-ladder-v-segment">
          <span className="ci-ladder-v-arrow" aria-hidden="true" />
          <span className="ci-ladder-v-years">{getStepTime(pathNextItem)}</span>
        </div>
      )}
    </>
  );
}

function InfoBox({
  icon,
  title,
  items,
  className,
}: {
  icon?: string;
  title: string;
  items?: string[];
  className?: string;
}) {
  return (
    <div className={`ci-info-box ${className || ""}`}>
      <b>
        {icon && <Icon id={icon} />}
        {title}
      </b>
      <List items={items} empty="Đang cập nhật nội dung chi tiết cho mục này." />
    </div>
  );
}

function List({
  items,
  empty,
}: {
  items?: string[] | string;
  empty: string;
}) {
  const normalized = normalizeList(items);

  if (normalized.length === 0) {
    return <p className="ci-empty-note">{empty}</p>;
  }

  const prefixCounts = new Map<string, number>();
  const parsed = normalized.map((item) => {
    const match = item.match(/^([^:：]{2,36})[:：]\s*(.+)$/);
    const prefix = match?.[1]?.trim();
    const rest = match?.[2]?.trim();

    if (prefix && rest) {
      prefixCounts.set(prefix, (prefixCounts.get(prefix) || 0) + 1);
      return { original: item, prefix, rest };
    }

    return { original: item };
  });

  const grouped = new Map<string, string[]>();
  const loose: string[] = [];

  for (const item of parsed) {
    if (item.prefix && item.rest && (prefixCounts.get(item.prefix) || 0) > 1) {
      const values = grouped.get(item.prefix) || [];
      values.push(item.rest);
      grouped.set(item.prefix, values);
    } else {
      loose.push(item.original);
    }
  }

  return (
    <ul className="ci-bullet-list">
      {loose.map((item) => (
        <li key={item}>{item}</li>
      ))}
      {Array.from(grouped.entries()).map(([prefix, values]) => (
        <li key={prefix} className="ci-grouped-list-item">
          <strong>{prefix}</strong>
          <ul>
            {Array.from(new Set(values)).map((value) => (
              <li key={value}>{value}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
