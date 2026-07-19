"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

type CareerItem = {
  slug: string;
  title: string;
  careerUrl: string;
};

type FieldItem = {
  name: string;
  slug: string;
  url: string;
  count: number;
  careers: CareerItem[];
};

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function CompassIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M16 8l-2.5 5.5L8 16l2.5-5.5L16 8z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

function FieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 4h7v7H4z" />
      <path d="M13 4h7v7h-7z" />
      <path d="M4 13h7v7H4z" />
      <path d="M13 13h7v7h-7z" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5h6v2" />
      <path d="M3 12h18" />
    </svg>
  );
}

const popularSlugs = [
  "ke-toan-doanh-nghiep",
  "lap-trinh-phan-mem",
  "digital-marketing",
  "thi-cong-hien-truong",
  "data-analyst",
  "business-analyst",
  "ban-hang-doanh-nghiep-b2b",
  "logistics",
  "tuyen-dung-talent-acquisition",
  "ky-su-dien",
  "dieu-duong",
  "thiet-ke-do-hoa",
];

export default function CareersIndexClient({ fields }: { fields: FieldItem[] }) {
  const [query, setQuery] = useState("");
  const [activeField, setActiveField] = useState("all");
  const shouldScrollRef = useRef(false);

  const totalCareers = fields.reduce(
    (sum, field) => sum + field.careers.length,
    0
  );

  const allCareers = useMemo(
    () =>
      fields.flatMap((field) =>
        field.careers.map((career) => ({
          ...career,
          fieldName: field.name,
          fieldUrl: field.url,
        }))
      ),
    [fields]
  );

  const popularCareers = popularSlugs
    .map((slug) => allCareers.find((career) => career.slug === slug))
    .filter(Boolean);

  const hasFilter = query.trim() || activeField !== "all";

  const filteredFields = fields
    .map((field) => {
      const q = normalizeText(query.trim());

      const careers = field.careers.filter((career) => {
        const fieldOk = activeField === "all" || activeField === field.slug;
        if (!fieldOk) return false;

        if (!q) return true;

        const searchable = normalizeText(
          [career.title, career.slug, field.name].join(" ")
        );

        return searchable.includes(q);
      });

      return { ...field, careers };
    })
    .filter((field) => field.careers.length > 0);

  function handleFieldChange(slug: string) {
    shouldScrollRef.current = true;
    setActiveField(slug);
  }

  useEffect(() => {
    if (!shouldScrollRef.current) return;

    shouldScrollRef.current = false;

    window.requestAnimationFrame(() => {
      const target = document.getElementById("ci-career-results");
      if (!target) return;

      const headerOffset = 90;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    });
  }, [activeField]);

  return (
    <main id="ci-jobs">
      <section className="ci-jobs-hero">
        <div className="ci-jobs-hero-left">
          <h1>Khám phá nghề nghiệp</h1>

          <p>
            Tìm hiểu các nghề theo lĩnh vực, vị trí việc làm, lộ trình thăng
            tiến và hướng chuyển ngang. Đây là thư viện nghề giúp bạn hiểu một
            nghề không chỉ qua tên gọi, mà qua công việc thực tế và con đường
            phát triển về sau.
          </p>

          <div className="ci-hero-actions">
            <Link href="/cong-cu/dinh-huong-nghe-nghiep" className="ci-main-btn">
              <CompassIcon />
              Tìm nghề phù hợp với bạn
            </Link>

            <Link href="/linh-vuc" className="ci-sub-btn">
              <FieldIcon />
              Xem theo lĩnh vực
            </Link>
          </div>
        </div>

        <div className="ci-jobs-hero-right">
          <div className="ci-summary-card">
            <div>
              <span>{fields.length}</span>
              <p>lĩnh vực nghề nghiệp</p>
            </div>
            <div>
              <span>{totalCareers}</span>
              <p>nghề trong thư viện</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ci-jobs-section ci-search-panel">
        <div className="ci-search-box">
          <SearchIcon />
          <input
            type="search"
            placeholder="Nhập tên nghề, vị trí, kỹ năng hoặc lĩnh vực..."
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="ci-filter-row">
          <button
            type="button"
            className={activeField === "all" ? "is-active" : ""}
            onClick={() => handleFieldChange("all")}
          >
            Tất cả
          </button>

          {fields.map((field) => (
            <button
              key={field.slug}
              type="button"
              className={activeField === field.slug ? "is-active" : ""}
              onClick={() => handleFieldChange(field.slug)}
            >
              {field.name}
            </button>
          ))}
        </div>
      </section>

      {!hasFilter && (
        <section className="ci-jobs-section">
          <div className="ci-section-head">
            <h2>Nghề được nhiều người quan tâm</h2>
            <p>
              Một số nghề phổ biến để bạn bắt đầu khám phá nhanh trước khi đi
              sâu vào từng lĩnh vực.
            </p>
          </div>

          <div className="ci-jobs-grid">
            {popularCareers.map((career) =>
              career ? (
                <CareerCard
                  key={career.slug}
                  title={career.title}
                  url={career.careerUrl}
                  fieldName={career.fieldName}
                />
              ) : null
            )}
          </div>
        </section>
      )}

      <section className="ci-jobs-section" id="ci-career-results">
        <div className="ci-section-head">
  <h2>
    {activeField === "all"
      ? "Danh sách nghề của tất cả các lĩnh vực"
      : `Danh sách nghề thuộc lĩnh vực ${
          fields.find((field) => field.slug === activeField)?.name ?? ""
        }`}
  </h2>

  <p>
    {activeField === "all"
      ? "Mở từng lĩnh vực để xem các nghề liên quan. Bạn có thể dùng ô tìm kiếm để lọc nhanh theo tên nghề hoặc lĩnh vực."
      : `Khám phá các nghề thuộc lĩnh vực ${
          fields.find((field) => field.slug === activeField)?.name ?? ""
        }, bao gồm mô tả công việc, kỹ năng cần có, cơ hội việc làm, lộ trình phát triển và tác động của AI đối với từng nghề.`}
  </p>
</div>

        <div className="ci-field-list">
          {filteredFields.length ? (
            filteredFields.map((field, index) => (
              <details
                key={field.slug}
                className="ci-field-group"
                open={hasFilter ? true : index < 3}
              >
                <summary>
                  <span>
                    <FieldIcon />
                    {field.name}
                  </span>
                  <em>{field.careers.length} nghề</em>
                </summary>

                <div className="ci-jobs-grid">
                  {field.careers.map((career) => (
                    <CareerCard
                      key={career.slug}
                      title={career.title}
                      url={career.careerUrl}
                      fieldName={field.name}
                    />
                  ))}
                </div>
              </details>
            ))
          ) : (
            <div className="ci-empty-state">
              <h3>Chưa tìm thấy nghề phù hợp</h3>
              <p>
                Thử nhập từ khóa ngắn hơn, ví dụ: kế toán, AI, xây dựng, sales,
                thiết kế, logistics.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="ci-jobs-section ci-final-cta">
        <h2>Chưa biết nên bắt đầu từ nghề nào?</h2>
        <p>
          Nếu danh sách nghề quá rộng, hãy làm bài định hướng trước.
          CareerInsight sẽ gợi ý những nghề phù hợp để bạn quay lại đọc hồ sơ
          nghề chi tiết hơn.
        </p>

        <Link href="/cong-cu/dinh-huong-nghe-nghiep">
          <CompassIcon />
          Tìm nghề phù hợp với bạn
        </Link>
      </section>
    </main>
  );
}

function CareerCard({
  title,
  url,
  fieldName,
}: {
  title: string;
  url: string;
  fieldName: string;
}) {
  return (
    <Link className="ci-job-card" href={url}>
      <b>
        <span className="ci-card-icon">
          <BriefcaseIcon />
        </span>
        <span>{title}</span>
      </b>

      <p className="ci-job-field">{fieldName}</p>

      <p>
        <strong>Hồ sơ nghề:</strong> công việc chính, kỹ năng cần có, lộ trình
        phát triển và tác động của AI.
      </p>

      <small>Xem nghề →</small>
    </Link>
  );
}