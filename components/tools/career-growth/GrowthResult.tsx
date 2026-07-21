import Link from "next/link";
import type { RefObject } from "react";

import { Icon } from "./Icons";
import { downloadGrowthPdf } from "./pdf";
import type { CareerData, CareerPathItem, Field } from "./types";
import { getAdvice, getJobsText, getNextText } from "./utils";
import { formatIncome, getStepTime, getTotalTime, normalizeList } from "./internal";

export default function GrowthResult({
  refEl,
  field,
  career,
  currentIndex,
  targetIndex,
}: {
  refEl: RefObject<HTMLElement | null>;
  field: Field;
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
    downloadGrowthPdf();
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
                  <Link href={item.url} key={item.url}>
                    {item.title}
                  </Link>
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
