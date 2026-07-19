"use client";

import Link from "next/link";
import type { CareerChangePlan } from "@/lib/career-change/types";

type Props = {
  plan: CareerChangePlan;
  completedIds: string[];
  onToggle: (id: string) => void;
};

function InsightList({ items }: { items: string[] }) {
  return (
    <ul className="ci-insight-list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default function CareerChangeResult({ plan, completedIds, onToggle }: Props) {
  const completed = new Set(completedIds);
  const progress = plan.checkpoints.length ? Math.round((completed.size / plan.checkpoints.length) * 100) : 0;
  const ready = progress >= plan.readinessTarget;

  return (
    <section className="ci-result" aria-live="polite">
      <div className="ci-result-hero">
        <div className="ci-result-heading-row">
          <div>
            <span className="ci-kicker">Kế hoạch cá nhân</span>
            <h2>{plan.currentCareer.title} <span aria-hidden="true">→</span> {plan.targetCareer.title}</h2>
          </div>
          <span className={`ci-status-pill ${ready ? "is-ready" : ""}`}>{ready ? "Có thể bắt đầu ứng tuyển" : "Đang trong giai đoạn chuẩn bị"}</span>
        </div>
        <p className="ci-result-lead">{plan.advice}</p>

        <div className="ci-progress-wrap">
          <div className="ci-progress-meta"><b>Tiến độ chuyển nghề</b><strong>{progress}%</strong></div>
          <div className="ci-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><i style={{ width: `${progress}%` }} /></div>
          <small>Mục tiêu sẵn sàng ứng tuyển: {plan.readinessTarget}%</small>
        </div>

        <div className="ci-summary-grid">
          <article><span>Khối lượng ước tính</span><b>{plan.estimatedHours} giờ</b><small>Tổng thời gian học và thực hành</small></article>
          <article><span>Thời gian khả thi</span><b>{plan.feasibleMonths} tháng</b><small>Theo quỹ thời gian hiện tại</small></article>
          <article><span>Đầu việc</span><b>{completed.size}/{plan.checkpoints.length}</b><small>Số việc bạn đã hoàn thành</small></article>
          <article><span>Trạng thái</span><b>{ready ? "Sẵn sàng thử sức" : "Chưa nên vội"}</b><small>Dựa trên tiến độ thực hiện</small></article>
        </div>
      </div>

      <div className="ci-result-module">
        <div className="ci-module-head">
          <span className="ci-module-no">01</span>
          <div><h2>Nền tảng và khoảng trống</h2><p className="ci-section-desc">Những gì bạn có thể mang theo từ nghề cũ và những năng lực cần bổ sung trước khi chuyển.</p></div>
        </div>
        <div className="ci-grid-3 ci-foundation-grid">
          <article className="ci-info-card ci-info-card-good">
            <span className="ci-card-kicker">Lợi thế hiện có</span>
            <h3>Có thể tận dụng</h3>
            <p className="ci-card-desc">Đây là phần giúp bạn không phải bắt đầu lại từ con số 0.</p>
            <InsightList items={plan.reusable} />
          </article>
          <article className="ci-info-card ci-info-card-focus">
            <span className="ci-card-kicker">Ưu tiên học</span>
            <h3>Kỹ năng cần bù</h3>
            <p className="ci-card-desc">Tập trung vào các năng lực ảnh hưởng trực tiếp đến khả năng được tuyển dụng.</p>
            <InsightList items={plan.missingSkills} />
          </article>
          <article className="ci-info-card ci-info-card-tool">
            <span className="ci-card-kicker">Công cụ thực hành</span>
            <h3>Cần làm quen</h3>
            <p className="ci-card-desc">Ưu tiên công cụ xuất hiện thường xuyên trong mô tả công việc mục tiêu.</p>
            <InsightList items={plan.missingTools} />
          </article>
        </div>
      </div>

      <div className="ci-result-module">
        <div className="ci-module-head">
          <span className="ci-module-no">02</span>
          <div><h2>Lộ trình theo tháng</h2><p className="ci-section-desc">Các việc được sắp xếp theo thứ tự từ học nền tảng đến chuẩn bị hồ sơ và ứng tuyển.</p></div>
        </div>
        <div className="ci-roadmap-timeline">
          {plan.roadmap.map((phase, index) => {
            const tasks = Array.from(new Set([
              ...phase.focus.split(" · ").map((item) => item.trim()).filter(Boolean),
              ...phase.items.map((roadmapItem) => roadmapItem.title),
            ]));

            return (
              <article key={phase.id} className="ci-phase-card">
                <div className="ci-phase-marker" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="ci-phase-content">
                  <header className="ci-phase-header">
                    <div>
                      <span className="ci-phase-month">{phase.monthLabel}</span>
                      <h3>{phase.title}</h3>
                    </div>
                    <div className="ci-phase-date">
                      <span>Thời gian thực hiện</span>
                      <strong>{phase.dateRangeLabel}</strong>
                    </div>
                  </header>

                  <div className="ci-phase-body">
                    <span className="ci-phase-label">Việc cần hoàn thành</span>
                    <ul className="ci-phase-task-list">
                      {tasks.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>

                  <footer className="ci-phase-milestone">
                    <span>Mốc hoàn thành</span>
                    <time dateTime={phase.milestoneDateLabel}>{phase.milestoneDateLabel}</time>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="ci-result-module">
        <div className="ci-module-head">
          <span className="ci-module-no">03</span>
          <div><h2>Danh sách việc cần làm</h2><p className="ci-section-desc">Đánh dấu những việc bạn đã hoàn thành để theo dõi tiến độ của mình.</p></div>
        </div>
        <div className="ci-checklist">
          {plan.checkpoints.map((checkpoint, index) => (
            <label key={checkpoint.id} className={completed.has(checkpoint.id) ? "is-done" : ""}>
              <input type="checkbox" checked={completed.has(checkpoint.id)} onChange={() => onToggle(checkpoint.id)} />
              <span className="ci-check-no">{String(index + 1).padStart(2, "0")}</span>
              <span className="ci-check-copy"><b>{checkpoint.title}</b><small>{checkpoint.description}</small></span>
            </label>
          ))}
        </div>
      </div>

      <div className="ci-result-module ci-readiness-module">
        <div className="ci-module-head">
          <span className="ci-module-no">04</span>
          <div><h2>Khi nào nên bắt đầu ứng tuyển?</h2><p className="ci-section-desc">Bạn không cần chờ đến khi hoàn thành 100% kế hoạch.</p></div>
        </div>
        <div className={`ci-readiness ${ready ? "is-ready" : ""}`}>
          <div className="ci-readiness-score"><span><i>Mức</i><i>sẵn sàng</i></span><b>{progress}%</b></div>
          <div><strong>{ready ? "Bạn đã đủ tín hiệu để bắt đầu ứng tuyển có chọn lọc." : `Bạn nên hoàn thành thêm ${Math.max(0, plan.readinessTarget - progress)}% kế hoạch trước khi ứng tuyển rộng.`}</strong><p>Hãy bắt đầu khi đã có kỹ năng cốt lõi, ít nhất hai bằng chứng thực hành và hồ sơ trình bày được giá trị chuyển đổi.</p></div>
        </div>
      </div>

      <div className="ci-result-module">
        <div className="ci-module-head">
          <span className="ci-module-no">05</span>
          <div><h2>Rủi ro cần kiểm soát</h2><p className="ci-section-desc">Các điểm cần lưu ý để tránh kéo dài thời gian chuyển nghề hoặc tạo áp lực tài chính không cần thiết.</p></div>
        </div>
        <ul className="ci-risk-list">{plan.riskNotes.map((note) => <li key={note}>{note}</li>)}</ul>
      </div>

      <div className="ci-result-cta">
        <div><b>Tiếp tục khám phá nghề mục tiêu</b><span>Dùng các công cụ liên quan để kiểm tra thông tin trước khi ứng tuyển.</span></div>
        <nav aria-label="Công cụ liên quan">
          <Link href={plan.targetCareer.url}>Xem hồ sơ nghề mục tiêu</Link>
          <Link href="/cong-cu/so-sanh-nghe">So sánh nghề</Link>
          <Link href="/cong-cu/ke-hoach-thang-tien">Kế hoạch thăng tiến</Link>
        </nav>
      </div>
    </section>
  );
}
