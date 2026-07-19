"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  careerDirectionJobs,
  type CareerDirectionJob,
} from "../../data/tool-career-direction-jobs";

type StepNumber = 1 | 2 | 3 | 4;
type GroupKey = "nature" | "environment" | "strength" | "goal";

type Choice = {
  label: string;
  tags: string[];
};

type StepConfig = {
  step: StepNumber;
  title: string;
  description: string;
  group: GroupKey;
  max: number;
  choices: Choice[];
};

type Profile = Record<GroupKey, string[]> & {
  all: string[];
};

const STORAGE_KEY = "ci-career-direction-state";

const emptySelected: Record<GroupKey, string[]> = {
  nature: [],
  environment: [],
  strength: [],
  goal: [],
};

function loadSavedState() {
  if (typeof window === "undefined") {
    return {
      step: 1 as StepNumber,
      selected: emptySelected,
      showResults: false,
    };
  }

  const saved = sessionStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return {
      step: 1 as StepNumber,
      selected: emptySelected,
      showResults: false,
    };
  }

  try {
    const parsed = JSON.parse(saved) as {
      step?: StepNumber;
      selected?: Record<GroupKey, string[]>;
      showResults?: boolean;
    };

    return {
      step: parsed.step || 1,
      selected: {
        nature: parsed.selected?.nature || [],
        environment: parsed.selected?.environment || [],
        strength: parsed.selected?.strength || [],
        goal: parsed.selected?.goal || [],
      },
      showResults: Boolean(parsed.showResults),
    };
  } catch {
    return {
      step: 1 as StepNumber,
      selected: emptySelected,
      showResults: false,
    };
  }
}

const steps: StepConfig[] = [
  {
    step: 1,
    title: "Bạn thích kiểu công việc nào?",
    description: "Chọn tối đa 3 lựa chọn gần với bạn nhất.",
    group: "nature",
    max: 3,
    choices: [
      { label: "Làm với con người", tags: ["people", "communication", "service"] },
      { label: "Làm với dữ liệu và con số", tags: ["data", "logic", "detail"] },
      { label: "Làm với máy móc, thiết bị", tags: ["machine", "technical", "hands-on"] },
      { label: "Làm với ý tưởng và sáng tạo", tags: ["creative", "visual", "content"] },
      { label: "Làm với quy trình, vận hành", tags: ["process", "operation", "coordination"] },
      { label: "Làm ở hiện trường, công trường, nhà máy", tags: ["field", "site", "hands-on"] },
      { label: "Giảng dạy, hướng dẫn, đào tạo", tags: ["teaching", "people", "communication"] },
      { label: "Kinh doanh, tư vấn, phát triển khách hàng", tags: ["business", "sales", "income"] },
    ],
  },
  {
    step: 2,
    title: "Môi trường làm việc nào hợp với bạn hơn?",
    description: "Chọn tối đa 3 lựa chọn.",
    group: "environment",
    max: 3,
    choices: [
      { label: "Văn phòng, quy trình rõ", tags: ["office", "detail", "stable"] },
      { label: "Di chuyển nhiều hoặc làm ngoài hiện trường", tags: ["field", "site", "mobile"] },
      { label: "Nhà máy, xưởng, dây chuyền", tags: ["factory", "technical", "operation"] },
      { label: "Có thể làm online hoặc linh hoạt", tags: ["remote", "digital", "freelance"] },
      { label: "Áp lực cao nhưng cơ hội thu nhập tốt", tags: ["pressure", "fast", "income"] },
      { label: "Ổn định, ít biến động", tags: ["stable", "rules", "public"] },
      { label: "Theo dự án, nhiều thay đổi", tags: ["project", "creative", "teamwork"] },
      { label: "Dịch vụ, tiếp xúc khách hàng nhiều", tags: ["service", "people", "shift"] },
    ],
  },
  {
    step: 3,
    title: "Điểm mạnh hiện tại của bạn là gì?",
    description: "Chọn tối đa 4 lựa chọn.",
    group: "strength",
    max: 4,
    choices: [
      { label: "Tư duy logic", tags: ["logic", "data", "ai"] },
      { label: "Cẩn thận, chi tiết", tags: ["detail", "rules", "stable"] },
      { label: "Giao tiếp và thuyết phục", tags: ["people", "communication", "sales"] },
      { label: "Sáng tạo, thẩm mỹ", tags: ["creative", "visual", "content"] },
      { label: "Kỹ thuật, thực hành", tags: ["technical", "machine", "hands-on"] },
      { label: "Chịu áp lực và xử lý việc nhanh", tags: ["pressure", "operation", "coordination"] },
      { label: "Tổ chức, điều phối, dẫn dắt", tags: ["leadership", "teamwork", "project"] },
      { label: "Thích nghiên cứu, phân tích sâu", tags: ["science", "research", "detail"] },
    ],
  },
  {
    step: 4,
    title: "Bạn ưu tiên điều gì trong vài năm tới?",
    description: "Chọn tối đa 3 lựa chọn.",
    group: "goal",
    max: 3,
    choices: [
      { label: "Ổn định và có lộ trình rõ", tags: ["stable", "rules", "office"] },
      { label: "Thu nhập tăng nhanh", tags: ["income", "sales", "business"] },
      { label: "Tăng trưởng mạnh trong tương lai", tags: ["highgrowth", "digital", "ai"] },
      { label: "Có thể làm tự do hoặc dự án riêng", tags: ["freelance", "creative", "digital"] },
      { label: "Có cơ hội lên quản lý", tags: ["leadership", "project", "business"] },
      { label: "Học nghề thực hành, đi làm sớm", tags: ["hands-on", "technical", "field"] },
      { label: "Công việc có ý nghĩa xã hội", tags: ["care", "people", "stable"] },
      { label: "Làm việc linh hoạt hơn", tags: ["remote", "digital", "office"] },
    ],
  },
];

function unique(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

function overlapScore(jobTags: Set<string>, tags: string[], weight: number) {
  return unique(tags).reduce((score, tag) => score + (jobTags.has(tag) ? weight : 0), 0);
}

function softSignalScore(job: CareerDirectionJob, profile: Profile) {
  const text = `${job.title} ${job.roles} ${job.field}`.toLowerCase();
  let score = 0;
  const all = unique(profile.all);

  if (all.includes("data") && /(data|dữ liệu|phân tích|analyst|bi|tài chính|kế toán|kiểm toán|định phí|thẩm định)/i.test(text)) score += 9;
  if (all.includes("logic") && /(lập trình|kỹ sư|phân tích|kiểm thử|qaqc|devops|cloud|an ninh mạng|tự động hóa|plc|bán dẫn|vi mạch)/i.test(text)) score += 8;
  if (all.includes("people") && /(nhân sự|sales|bán hàng|khách hàng|giáo viên|đào tạo|tư vấn|điều dưỡng|dịch vụ|hướng dẫn|mc)/i.test(text)) score += 8;
  if (all.includes("creative") && /(thiết kế|content|sáng tạo|media|truyền thông|kiến trúc|nội thất|motion|3d|illustration|game art|stylist|makeup)/i.test(text)) score += 9;
  if (all.includes("technical") && /(kỹ sư|kỹ thuật|cơ khí|điện|điện tử|bảo trì|vận hành|cnc|hàn|máy|tự động hóa|robot|nhúng|hvac)/i.test(text)) score += 9;
  if (all.includes("field") && /(hiện trường|công trường|nhà máy|xưởng|kho|vận hành|kỹ thuật viên|thợ|giám sát|đo đạc|nông nghiệp|thủy sản)/i.test(text)) score += 9;
  if (all.includes("business") && /(sales|kinh doanh|business|phát triển thị trường|account|môi giới|thương mại|bất động sản|khách hàng)/i.test(text)) score += 8;
  if (all.includes("stable") && /(kế toán|kiểm toán|ngân hàng|nhà nước|hành chính|giáo viên|y tế|dược|qaqc|compliance|c&b)/i.test(text)) score += 6;
  if (all.includes("freelance") && /(thiết kế|content|copy|seo|creator|nhiếp ảnh|quay dựng|makeup|nail|barber|stylist|dịch thuật)/i.test(text)) score += 7;
  if (all.includes("leadership") && /(quản lý|trưởng|giám đốc|lead|manager|điều phối|chỉ huy|giám sát|sản xuất)/i.test(text)) score += 5;
  if ((all.includes("science") || all.includes("research")) && /(nghiên cứu|r&d|khoa học|sinh học|hóa học|vật liệu|nano|xét nghiệm|dinh dưỡng|y tế công cộng)/i.test(text)) score += 9;

  return score;
}

function scoreJob(job: CareerDirectionJob, profile: Profile) {
  const jobTags = new Set(job.tags || []);
  let score = 0;

  score += overlapScore(jobTags, profile.nature, 18);
  score += overlapScore(jobTags, profile.environment, 15);
  score += overlapScore(jobTags, profile.strength, 13);
  score += overlapScore(jobTags, profile.goal, 11);
  score += softSignalScore(job, profile);

  const all = unique(profile.all);
  const matched = unique(all.filter((tag) => jobTags.has(tag))).length;
  const missed = Math.max(0, all.length - matched);

  score -= missed * 2.5;
  return Math.max(0, Math.round(score));
}

function shortPath(path: string) {
  return (path || "").split("→").slice(0, 3).join(" → ");
}

function percentFromRank(job: CareerDirectionJob & { score: number }, index: number, topScore: number) {
  if (topScore <= 0) return Math.max(48, 68 - index * 3);

  const ratio = job.score / topScore;
  const pct =
    index === 0
      ? Math.round(84 + Math.min(8, topScore / 18))
      : Math.round(45 + ratio * 43 - index * 3.2);

  return Math.max(42, Math.min(94, pct));
}

function CompassIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M16 8l-2.5 5.5L8 16l2.5-5.5L16 8z" />
    </svg>
  );
}

function LibraryIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-3-6.7" />
      <path d="M21 3v6h-6" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M13 5l7 7-7 7" />
    </svg>
  );
}

export default function CareerDirectionTool() {
  const initialState = loadSavedState();

  const [step, setStep] = useState<StepNumber>(initialState.step);
  const [selected, setSelected] = useState<Record<GroupKey, string[]>>(
    initialState.selected
  );
  const [showResults, setShowResults] = useState(initialState.showResults);

  useEffect(() => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        step,
        selected,
        showResults,
      })
    );
  }, [step, selected, showResults]);

  const activeStep = steps.find((item) => item.step === step) || steps[0];
  const activeSelected = selected[activeStep.group];

  const profile = useMemo<Profile>(() => {
    const all = Object.values(selected).flat();
    return { ...selected, all };
  }, [selected]);

  const rankedJobs = useMemo(() => {
    let ranked = careerDirectionJobs
      .map((job) => ({ ...job, score: scoreJob(job, profile) }))
      .filter((job) => job.score > 0);

    if (!ranked.length) {
      ranked = careerDirectionJobs.map((job, index) => ({
        ...job,
        score: Math.max(1, 12 - (index % 8)),
      }));
    }

    return ranked
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, "vi"))
      .slice(0, 9);
  }, [profile]);

  const topScore = rankedJobs[0]?.score || 0;

  function toggleChoice(group: GroupKey, choice: Choice, max: number) {
    setSelected((current) => {
      const currentGroup = current[group];
      const key = choice.label;
      const exists = currentGroup.includes(key);

      if (!exists && currentGroup.length >= max) return current;

      return {
        ...current,
        [group]: exists
          ? currentGroup.filter((item) => item !== key)
          : [...currentGroup, key],
      };
    });
  }

  function getGroupTags(group: GroupKey) {
    const config = steps.find((item) => item.group === group);
    if (!config) return [];
    return selected[group].flatMap((label) => {
      const choice = config.choices.find((item) => item.label === label);
      return choice?.tags || [];
    });
  }

  const selectedTagProfile = useMemo<Profile>(() => {
    const nature = getGroupTags("nature");
    const environment = getGroupTags("environment");
    const strength = getGroupTags("strength");
    const goal = getGroupTags("goal");
    return { nature, environment, strength, goal, all: [...nature, ...environment, ...strength, ...goal] };
  }, [selected]);

  const scoredJobs = useMemo(() => {
    let ranked = careerDirectionJobs
      .map((job) => ({ ...job, score: scoreJob(job, selectedTagProfile) }))
      .filter((job) => job.score > 0);

    if (!ranked.length) {
      ranked = careerDirectionJobs.map((job, index) => ({ ...job, score: Math.max(1, 12 - (index % 8)) }));
    }

    return ranked
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, "vi"))
      .slice(0, 9);
  }, [selectedTagProfile]);

  const scoredTopScore = scoredJobs[0]?.score || 0;

  function handleNext() {
    if (step < 4) setStep((step + 1) as StepNumber);
  }

  function handlePrev() {
    if (step > 1) setStep((step - 1) as StepNumber);
  }

  function handleShowResults() {
    setShowResults(true);
    setTimeout(() => {
      document.getElementById("ci-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }

  function handleRestart() {
    setSelected(emptySelected);
    setStep(1);
    setShowResults(false);
    sessionStorage.removeItem(STORAGE_KEY);

    setTimeout(() => {
      document.getElementById("ci-quiz")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 0);
  }

  return (
    <main id="ci-career-tool">
      <section className="ci-tool-hero">
        <div>
          <div className="ci-context-row">
            <Link href="/cong-cu" className="ci-context-pill">Công cụ nghề nghiệp</Link>
            <span>•</span>
            <Link href="/cong-cu/dinh-huong-nghe-nghiep" className="ci-context-text">
              Định hướng nghề nghiệp
            </Link>
          </div>

          <h1>Tìm nghề phù hợp với bạn</h1>
          <p>
            Trả lời một số câu hỏi về cách bạn muốn làm việc, môi trường phù hợp,
            năng lực nổi bật và mục tiêu nghề nghiệp. CareerInsight sẽ gợi ý các
            nghề nên khám phá trước trong thư viện nghề.
          </p>

          <div className="ci-hero-actions">
            <a href="#ci-quiz" className="ci-main-btn">
              <CompassIcon />
              Bắt đầu định hướng
            </a>
            <Link href="/nghe-nghiep" className="ci-sub-btn">
              <LibraryIcon />
              Xem thư viện nghề
            </Link>
          </div>
        </div>

        <div className="ci-tool-note">
          <div>
            <b>Gợi ý thực tế, không phải bài test tính cách</b>
            <p>
              Kết quả chỉ là điểm khởi đầu để bạn đọc sâu hơn về nghề, lộ trình
              thăng tiến và các hướng chuyển ngang.
            </p>
          </div>
        </div>
      </section>

      <section id="ci-quiz" className="ci-tool-box">
        <div className="ci-progress-wrap">
          <div className="ci-progress-text">
            <span>Bước {step}/4</span>
            <span>{activeSelected.length} lựa chọn</span>
          </div>
          <div className="ci-progress">
            <i style={{ width: `${(step / 4) * 100}%` }} />
          </div>
        </div>

        {steps.map((item) => (
          <div
            key={item.step}
            className={`ci-step-panel${item.step === step ? " is-active" : ""}`}
          >
            <h2>{item.title}</h2>
            <p>{item.description}</p>

            <div className="ci-choice-grid">
              {item.choices.map((choice) => {
                const isSelected = selected[item.group].includes(choice.label);
                return (
                  <button
                    key={choice.label}
                    type="button"
                    className={isSelected ? "is-selected" : ""}
                    onClick={() => toggleChoice(item.group, choice, item.max)}
                  >
                    {choice.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="ci-tool-actions">
          <button
            type="button"
            className="ci-secondary-action"
            disabled={step === 1}
            onClick={handlePrev}
          >
            Quay lại
          </button>

          {step < 4 ? (
            <button type="button" className="ci-primary-action" onClick={handleNext}>
              Tiếp tục
            </button>
          ) : (
            <button type="button" className="ci-primary-action" onClick={handleShowResults}>
              Xem kết quả
            </button>
          )}
        </div>
      </section>

      {showResults && (
        <section className="ci-result-section" id="ci-results">
          <div className="ci-section-head">
            <h2>Nghề nên khám phá trước</h2>
            <p>
              Kết quả được tính từ các lựa chọn của bạn và dữ liệu nghề nghiệp
              trong thư viện CareerInsight. Hãy xem đây là gợi ý ban đầu, không
              phải kết luận cuối cùng.
            </p>
          </div>

          <div className="ci-result-grid">
            {scoredJobs.map((job, index) => {
              const percent = percentFromRank(job, index, scoredTopScore);
              return (
                <Link className="ci-job-card" href={job.url} key={job.url}>
                  <div className="ci-job-top">
                    <b>{job.title}</b>
                    <span className="ci-match">{percent}% phù hợp</span>
                  </div>

                  <div className="ci-scorebar" aria-hidden="true">
                    <i style={{ width: `${percent}%` }} />
                  </div>

                  <div className="ci-job-meta">
                    <span>{job.field}</span>
                  </div>

                  <p><strong>Vị trí thường gặp:</strong> {job.roles}</p>
                  <p><strong>Lộ trình gần:</strong> {shortPath(job.path)}</p>
                  <small>Xem hồ sơ nghề →</small>
                </Link>
              );
            })}
          </div>

          <div className="ci-result-next">
            <h3>Bước tiếp theo</h3>
            <div className="ci-next-grid">
              <Link href="/cong-cu/so-sanh-nghe"><ArrowIcon />So sánh 2 nghề bạn đang phân vân</Link>
              <Link href="/linh-vuc"><ArrowIcon />Khám phá lĩnh vực liên quan</Link>
              <Link href="/nghe-nghiep"><ArrowIcon />Mở thư viện nghề đầy đủ</Link>
            </div>
            <button type="button" className="ci-reset-btn" onClick={handleRestart}>
              <RefreshIcon />
              Làm lại từ đầu
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
