"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import CareerIcon from "@/components/career/CareerIcon";
import type { CareerData } from "@/lib/careers";
import { usePathname } from "next/navigation";

type LinkedText =
  | string
  | {
      text?: string;
      title?: string;
      name?: string;
      url?: string;
    };

function textOf(item: LinkedText) {
  if (typeof item === "string") return item;
  return item?.text || item?.title || item?.name || "";
}

function urlOf(item: LinkedText) {
  if (typeof item === "string") return "";
  return item?.url || "";
}

function LinkedTextView({ item }: { item: LinkedText }) {
  const text = textOf(item);
  const url = urlOf(item);

  if (!url) return <>{text}</>;

  return (
    <Link className="ci-text-link" href={url}>
      {text}
    </Link>
  );
}

function List({ items = [] }: { items?: LinkedText[] }) {
  if (!items.length) return <p>Đang cập nhật.</p>;

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>
          <LinkedTextView item={item} />
        </li>
      ))}
    </ul>
  );
}

function TableRows({ rows = [] }: { rows?: string[][] }) {
  return (
    <>
      {rows.map((row, index) => (
        <tr key={index}>
          {row.map((cell, cellIndex) => (
            <td key={cellIndex}>{cell}</td>
          ))}
        </tr>
      ))}
    </>
  );
}

export default function CareerPageClient({ career }: { career: CareerData }) {
  const [activeRoleKey, setActiveRoleKey] = useState<string | undefined>(
    career.path?.[0]?.key
  );
  const [activeJobKey, setActiveJobKey] = useState<string | null>(null);

  const activeRole = useMemo(() => {
    return (
      career.path?.find((item) => item.key === activeRoleKey) ||
      career.path?.[0]
    );
  }, [career.path, activeRoleKey]);

  const activeJob = useMemo(() => {
    return career.jobs?.find((item) => item.key === activeJobKey);
  }, [career.jobs, activeJobKey]);

  const pathname = usePathname();

useEffect(() => {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}, [pathname]);

  useEffect(() => {
    document.body.style.overflow = activeJob ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeJob]);

  return (
    <main id="ci-career-template">
      <section className="ci-hero">
          {career.context ? (
            <div className="ci-context-row">
              {career.context.fieldUrl ? (
                <Link className="ci-context-pill" href={career.context.fieldUrl}>
                  {career.context.field}
                </Link>
              ) : (
                <span className="ci-context-pill">{career.context.field}</span>
              )}

              <span className="ci-context-separator">•</span>

              <span className="ci-context-text" aria-current="page">
                {career.title}
              </span>
            </div>
          ) : (
          <div className="ci-kicker">
            {career.kicker || "Cẩm nang nghề nghiệp Việt Nam"}
          </div>
        )}

        <h1 className="ci-title">{career.title || career.postTitle}</h1>
        <p className="ci-lead">{career.lead}</p>

        <div className="ci-grid">
          {(career.metrics || []).map((metric) => (
            <div className="ci-card" key={metric.label}>
              <CareerIcon id={metric.icon || "ci-icon-profile"} />
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="ci-section ci-layout">
        <div className="ci-panel ci-panel-soft">
          <div className="ci-path-intro">
            <h2 className="ci-section-title">
              <CareerIcon id="ci-icon-career-blocks" />
              Lộ trình thăng tiến nghề {career.title}
            </h2>
            <p>
              Bấm vào từng vị trí để xem công việc chính, thu nhập, kỹ năng cần
              có và điều kiện để lên cấp tiếp theo.
            </p>
            <Link
              className="ci-main-plan-btn"
              href={career.planUrl || "/cong-cu/ke-hoach-thang-tien/"}
            >
              Tạo kế hoạch thăng tiến cá nhân
            </Link>
          </div>

          <div className="ci-path-wrap">
            <div className="ci-path">
              {(career.path || []).map((item, index) => (
                <div className="ci-path-step" key={item.key}>
                  {index > 0 && <div className="ci-arrow">→</div>}
                  <button
                    className={`ci-node ${
                      activeRole?.key === item.key ? "active" : ""
                    }`}
                    type="button"
                    onClick={() => setActiveRoleKey(item.key)}
                  >
                    <b>{item.title}</b>
                    <small>{item.income}</small>
                  </button>
                </div>
              ))}
            </div>

            <div id="ci-role-detail" className="ci-detail">
              {activeRole ? (
                <>
                  <h3>{activeRole.title}</h3>
                  <p>
                    <b>Thu nhập tham khảo:</b> {activeRole.income}
                  </p>
                  <p>{activeRole.desc}</p>

                  <div className="ci-detail-grid">
                    <div className="ci-mini">
                      <h4>Công việc chính</h4>
                      <List items={activeRole.tasks} />
                    </div>

                    <div className="ci-mini">
                      <h4>Kỹ năng cần có để phát triển</h4>
                      <List items={activeRole.skills} />
                    </div>

                    <div className="ci-mini">
                      <h4>Muốn lên cấp tiếp theo cần gì?</h4>
                      <List items={activeRole.next} />
                    </div>

                    <div className="ci-mini">
                      <h4>Nhận định nhanh</h4>
                      <p className="ci-insight-text">{activeRole.insight}</p>
                    </div>

                    {activeRole.fdi ? (
                      <div className="ci-mini">
                        <h4>Khi làm trong công ty FDI</h4>
                        <List
                          items={[
                            activeRole.fdi.salary
                              ? `Mức lương: ${activeRole.fdi.salary}`
                              : "",
                            activeRole.fdi.english
                              ? `Ngoại ngữ: ${activeRole.fdi.english}`
                              : "",
                            activeRole.fdi.skills
                              ? `Kỹ năng: ${activeRole.fdi.skills}`
                              : "",
                            activeRole.fdi.discipline
                              ? `Kỷ luật: ${activeRole.fdi.discipline}`
                              : "",
                          ].filter(Boolean)}
                        />
                      </div>
                    ) : null}
                  </div>
                </>
              ) : (
                <p>Chưa có dữ liệu lộ trình.</p>
              )}
            </div>
          </div>
        </div>

        <aside className="ci-side">
          <div className="ci-panel">
            <h2 className="ci-section-title">
              <CareerIcon id="ci-icon-user" />
              Nghề này hợp với ai?
            </h2>

            <div className="ci-badges">
              {(career.fit?.chips || []).map((chip) => (
                <span className={`ci-badge ${chip[1] || ""}`} key={chip[0]}>
                  {chip[0]}
                </span>
              ))}
            </div>

            <div className="ci-fit-score">
              {(career.fit?.scores || []).map((score) => (
                <div className="ci-fit-row" key={score[0]}>
                  <b>{score[0]}</b>
                  <span>{score[1]}</span>
                </div>
              ))}
            </div>

            {career.fit?.success_traits ? (
              <div className="ci-note">
                <h4>Muốn phát triển xa:</h4>
                <List items={career.fit.success_traits} />
              </div>
            ) : career.fit?.note ? (
              <div className="ci-note">{career.fit.note}</div>
            ) : null}
          </div>

          <div className="ci-panel ci-side-profile">
            <h2 className="ci-section-title">
              <CareerIcon id="ci-icon-profile" />
              Hồ sơ nghề nghiệp
            </h2>

            <div className="ci-profile-list">
              {(career.profile || []).map((item) => (
                <div className="ci-profile-item" key={item[0]}>
                  <b>{item[0]}</b>
                  <span>{item[1]}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="ci-section">
        <h2 className="ci-section-title">
          <CareerIcon id="ci-icon-briefcase" />
          Các vị trí việc làm trong nghề {career.title}
        </h2>
        <p>
          Nghề này gồm nhiều vị trí khác nhau. Mỗi vị trí có nhiệm vụ, trách
          nhiệm, mức áp lực, kỹ năng và hướng thăng tiến riêng. Bấm vào từng vị
          trí để xem hồ sơ chi tiết.
        </p>

        <div className="ci-job-grid">
          {(career.jobs || []).map((job) => (
            <button
              className="ci-job"
              type="button"
              key={job.key}
              onClick={() => setActiveJobKey(job.key)}
            >
              <h3>{job.title}</h3>
              <p>{job.short}</p>
              <small>Xem hồ sơ vị trí →</small>
            </button>
          ))}
        </div>
      </section>

      <section className="ci-section ci-two">
        <div className="ci-panel">
          <h2 className="ci-section-title">
            <CareerIcon id="ci-icon-skill" />
            Kỹ năng quan trọng
          </h2>

          {(career.skills || []).map((skill, index) => {
            const label = Array.isArray(skill)
              ? skill[0]
              : textOf(skill as LinkedText);
            const width = Array.isArray(skill)
              ? skill[1] || "0%"
              : skill.percent || skill.level || "0%";

            return (
              <div key={index}>
                <p>
                  <b>{label}</b>
                </p>
                <div className="ci-progress">
                  <span style={{ width }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="ci-panel">
          <h2 className="ci-section-title">
            <CareerIcon id="ci-icon-profile" />
            Công cụ & chứng chỉ
          </h2>

          <table className="ci-table">
            <tbody>
              <tr>
                <th>Nhóm</th>
                <th>Nội dung</th>
              </tr>

              {(career.tools || []).map((row, index) => {
                if (Array.isArray(row)) {
                  return (
                    <tr key={index}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                    </tr>
                  );
                }

                return (
                  <tr key={row.label || index}>
                    <td>{row.label}</td>
                    <td>
                      <div className="ci-chip-wrap">
                        {(row.items || []).map((item, itemIndex) => (
                          <span key={itemIndex}>
                            <LinkedTextView item={item} />
                            {itemIndex < (row.items?.length ?? 0) - 1 ? ", " : ""}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="ci-section ci-layout">
        <div className="ci-panel">
          <h2 className="ci-section-title">
            <CareerIcon id="ci-icon-ai" />
            AI ảnh hưởng thế nào?
          </h2>

          <table className="ci-table">
            <tbody>
              <tr>
                <th>Công việc</th>
                <th>Mức độ AI thay thế</th>
                <th>Nhận định</th>
              </tr>
              <TableRows rows={career.ai} />
            </tbody>
          </table>

          {career.ai_future?.survival ? (
            <div className="ci-ai-survival">
              <h3>Muốn vẫn có giá trị trong thời AI</h3>
              <List items={career.ai_future.survival} />
            </div>
          ) : null}
        </div>

        <div className="ci-panel">
          <h2 className="ci-section-title">
            <CareerIcon id="ci-icon-link" />
            Hướng chuyển nghề phù hợp
          </h2>

          <p>
            Người làm nghề này có thể mở rộng sang các hướng gần về kỹ năng,
            kiến thức và kinh nghiệm.
          </p>

          <div className="ci-link-grid">
            {(career.transitions || []).map((item, index) => {
              if (Array.isArray(item)) {
                return (
                  <Link
                    className="ci-link-card ci-transition-card"
                    href={item[1] || "#"}
                    key={`${item[0]}-${index}`}
                  >
                    <b>{item[0]}</b>
                    <span>{item[2]}</span>
                    <small>Xem nghề →</small>
                  </Link>
                );
              }

              return (
                <Link
                  className="ci-link-card ci-transition-card"
                  href={item.url || "#"}
                  key={item.url || item.title}
                >
                  <b>{item.title}</b>
                  <span>{item.desc}</span>
                  <small>Xem nghề →</small>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ci-section ci-panel">
        <h2 className="ci-section-title">
          <CareerIcon id="ci-icon-future" />
          Dự báo nghề đến năm 2030–2035
        </h2>

        <div className="ci-forecast">
          {(career.forecast || []).map((item) => (
            <div className="ci-forecast-card" key={item[0]}>
              <h3>{item[0]}</h3>
              <p>{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ci-section">
        <h2 className="ci-section-title">
          <CareerIcon id="ci-icon-market" />
          Bản đồ thị trường lao động
        </h2>

        <table className="ci-table">
          <tbody>
            <tr>
              <th>Khu vực</th>
              <th>Nhu cầu</th>
              <th>Lý do</th>
            </tr>
            <TableRows rows={career.market} />
          </tbody>
        </table>
      </section>

      {career.career_life?.length ? (
        <section className="ci-section ci-panel">
          <h2 className="ci-section-title">
            <CareerIcon id="ci-icon-warning" />
            Cuộc sống thật sự của nghề này
          </h2>

          <div className="ci-detail-grid">
            {career.career_life.map((section) => (
              <div className="ci-mini" key={section.title}>
                <h4>{section.title}</h4>
                <List items={section.items} />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="ci-section ci-panel">
        <h2 className="ci-section-title">
          <CareerIcon id="ci-icon-warning" />
          Sai lầm phổ biến
        </h2>
        <List items={career.mistakes} />
      </section>

      <section className="ci-section ci-panel ci-faq">
        <h2 className="ci-section-title">
          <CareerIcon id="ci-icon-profile" />
          Câu hỏi thường gặp
        </h2>

        {(career.faq || []).map((item) => (
          <details key={item[0]}>
            <summary>{item[0]}</summary>
            <p>{item[1]}</p>
          </details>
        ))}
      </section>

      {career.schools?.length ? (
        <section className="ci-section ci-panel">
          <h2 className="ci-section-title">
            <CareerIcon id="ci-icon-profile" />
            Trường đào tạo phù hợp
          </h2>

          <div className="ci-link-grid">
            {career.schools.map((school) => (
              <div className="ci-link-card" key={school.name}>
                {school.url ? (
                  <a href={school.url} target="_blank" rel="noopener noreferrer">
                    <b>{school.name}</b>
                  </a>
                ) : (
                  <b>{school.name}</b>
                )}
                <span>{school.strength}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="ci-section ci-cta">
        <h2>Tóm tắt nghề {career.title}</h2>
        <p>{career.conclusion}</p>
        <Link href={career.planUrl || "/cong-cu/ke-hoach-thang-tien/"}>
          Tạo kế hoạch thăng tiến của bạn
        </Link>
      </section>

      {activeJob ? (
        <>
          <div
            id="ci-position-overlay"
            className="active"
            onClick={() => setActiveJobKey(null)}
          />

          <aside id="ci-position-drawer" className="active" aria-hidden="false">
            <div className="ci-drawer-head">
              <h2>{activeJob.title}</h2>
              <p>{activeJob.subtitle || "Hồ sơ vị trí việc làm"}</p>
              <button
                className="ci-close"
                type="button"
                onClick={() => setActiveJobKey(null)}
                aria-label="Đóng"
              >
                ×
              </button>
            </div>

            <div className="ci-drawer-body">
              <div className="ci-drawer-block">
                <h3>Vai trò trong doanh nghiệp</h3>
                <p>{activeJob.role}</p>
              </div>

              <div className="ci-drawer-block">
                <h3>Trách nhiệm</h3>
                <List items={activeJob.responsibilities} />
              </div>

              <div className="ci-drawer-block">
                <h3>Nhiệm vụ</h3>
                <List items={activeJob.tasks} />
              </div>

              <div className="ci-drawer-block">
                <h3>Yêu cầu kỹ năng</h3>
                <List items={activeJob.skills} />
              </div>

              <div className="ci-drawer-block">
                <h3>Yêu cầu bằng cấp</h3>
                <List items={activeJob.degree} />
              </div>

              <div className="ci-drawer-block">
                <h3>Một ngày làm việc của vị trí {activeJob.title}</h3>
                <List items={activeJob.day} />
              </div>

              <div className="ci-drawer-block">
                <h3>Muốn phát triển tiếp cần gì?</h3>
                <p>{activeJob.next}</p>
              </div>
            </div>

            <div className="ci-drawer-actions">
              <Link href={career.planUrl || "/cong-cu/ke-hoach-thang-tien/"}>
                Tạo kế hoạch thăng tiến
              </Link>
              <Link href={career.compareUrl || "/cong-cu/so-sanh-nghe/"}>
                So sánh nghề
              </Link>
            </div>
          </aside>
        </>
      ) : null}
    </main>
  );
}