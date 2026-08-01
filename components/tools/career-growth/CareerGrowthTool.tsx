"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { CareerGrowthIcons, Icon } from "./Icons";
import GrowthResult from "./GrowthResult";
import Picker from "./Picker";
import type { CareerData, Field, FieldCareer } from "./types";
import type { PickerKey } from "./internal";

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
            Kế hoạch thăng tiến
          </span>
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
            career={careerData}
            currentIndex={currentIndex}
            targetIndex={targetIndex}
          />
        )}
    </div>
  );
}

