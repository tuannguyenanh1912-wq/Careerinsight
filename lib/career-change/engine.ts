import { differenceText, intersectText, uniqueText } from "./normalize";
import type {
  CareerChangeCareer,
  CareerChangeFormState,
  CareerChangePlan,
  RoadmapItem,
  RoadmapPhase,
} from "./types";

const FAMILY_DISTANCE: Record<string, number> = {
  "data-digital": 0.82,
  "business-data": 0.72,
  "business-digital": 0.68,
  "business-people": 0.72,
  "operation-technical": 0.76,
  "creative-digital": 0.7,
  "digital-technical": 0.64,
  "data-operation": 0.7,
  "business-creative": 0.62,
  "people-specialized": 0.52,
};

function familySimilarity(current: CareerChangeCareer, target: CareerChangeCareer): number {
  if (current.family === target.family) return 1;
  const key = [current.family, target.family].sort().join("-");
  if (current.family === "specialized" || target.family === "specialized") return 0.38;
  return FAMILY_DISTANCE[key] ?? 0.5;
}

function item(id: string, title: string, description: string, category: RoadmapItem["category"], estimatedHours: number): RoadmapItem {
  return { id, title, description, category, estimatedHours };
}

function parseStartDate(value: string): Date {
  if (value) {
    const parsed = new Date(`${value}T00:00:00`);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate());
}

function addMonths(date: Date, amount: number): Date {
  const result = new Date(date);
  result.setMonth(result.getMonth() + amount);
  return result;
}

function addDays(date: Date, amount: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" }).format(date);
}

function distribute(items: RoadmapItem[], months: number, startDateValue: string): RoadmapPhase[] {
  const count = Math.max(3, Math.min(months, 12));
  const buckets = Array.from({ length: count }, () => [] as RoadmapItem[]);
  const chunkSize = Math.max(1, Math.ceil(items.length / count));
  items.forEach((roadmapItem, index) => buckets[Math.min(Math.floor(index / chunkSize), count - 1)].push(roadmapItem));
  const startDate = parseStartDate(startDateValue);
  return buckets.map((phaseItems, index) => {
    const fallback = index === count - 1
      ? [item(`maintain-${index}`, "Duy trì nhịp chuẩn bị", "Hoàn thiện phần còn thiếu và tiếp tục xin phản hồi từ người trong nghề.", "profile", 6)]
      : [item(`practice-${index}`, "Luyện tập có đầu ra", "Dành thời gian áp dụng kiến thức vào bài tập hoặc tình huống gần với công việc thật.", "skill", 10)];
    const safeItems = phaseItems.length ? phaseItems : fallback;
    const phaseStart = addMonths(startDate, index);
    const nextPhaseStart = addMonths(startDate, index + 1);
    const phaseEnd = addDays(nextPhaseStart, -1);
    return {
      id: `month-${index + 1}`,
      monthLabel: `Tháng ${index + 1}`,
      dateRangeLabel: `${formatDate(phaseStart)} – ${formatDate(phaseEnd)}`,
      milestoneDateLabel: formatDate(phaseEnd),
      title: index === 0 ? "Xây nền và xác nhận hướng đi" : index === count - 1 ? "Sẵn sàng ứng tuyển" : "Tăng năng lực và tạo bằng chứng",
      focus: safeItems.map((roadmapItem) => roadmapItem.title).slice(0, 2).join(" · "),
      items: safeItems,
    };
  });
}

export function buildCareerChangePlan(
  form: CareerChangeFormState,
  currentCareer: CareerChangeCareer,
  targetCareer: CareerChangeCareer,
): CareerChangePlan {
  const reusable = uniqueText([
    ...intersectText(currentCareer.skills, targetCareer.skills),
    ...intersectText(currentCareer.tools, targetCareer.tools),
  ]).slice(0, 10);
  const missingSkills = differenceText(targetCareer.skills, currentCareer.skills).slice(0, 6);
  const missingTools = differenceText(targetCareer.tools, currentCareer.tools).slice(0, 5);

  const skillItems = missingSkills.map((skill, index) =>
    item(`skill-${index}`, skill, `Học và thực hành ${skill} qua bài tập gắn với nghề ${targetCareer.title}.`, "skill", 22),
  );
  const toolItems = missingTools.slice(0, 3).map((tool, index) =>
    item(`tool-${index}`, tool, `Làm quen ${tool} và tạo ít nhất một sản phẩm đầu ra có thể trình bày.`, "tool", 16),
  );
  const portfolioItems = [
    item("portfolio-1", "Dự án thực hành số 1", `Giải quyết một bài toán cơ bản của nghề ${targetCareer.title}.`, "portfolio", 28),
    item("portfolio-2", "Dự án thực hành số 2", "Mô phỏng đầu việc thật và ghi rõ vai trò, quy trình, kết quả.", "portfolio", 34),
    item("profile-cv", "Viết lại CV theo nghề mục tiêu", "Chuyển cách mô tả kinh nghiệm cũ sang giá trị có thể chuyển đổi.", "profile", 8),
    item("profile-proof", "Hoàn thiện hồ sơ bằng chứng", "Sắp xếp dự án, case study hoặc sản phẩm thành một hồ sơ dễ xem.", "profile", 10),
    item("apply-mock", "Phỏng vấn thử", "Dùng phản hồi để vá lỗ hổng kiến thức và cách trình bày.", "apply", 6),
    item("apply-start", "Bắt đầu ứng tuyển có chọn lọc", "Ưu tiên vị trí gần với nền tảng cũ và phù hợp mức sẵn sàng.", "apply", 8),
  ];
  const allItems = [...skillItems, ...toolItems, ...portfolioItems];
  const baseHours = allItems.reduce((sum, current) => sum + current.estimatedHours, 0);
  const similarity = familySimilarity(currentCareer, targetCareer);
  const experienceFactor = form.experience === "senior" ? 0.9 : form.experience === "mid" ? 0.95 : form.experience === "student" ? 1.12 : 1;
  const riskFactor = form.buffer === "low" ? 1.12 : form.buffer === "veryhigh" ? 0.92 : 1;
  const estimatedHours = Math.round(baseHours * (1.25 - similarity * 0.25) * experienceFactor * riskFactor);
  const feasibleMonths = Math.max(3, Math.ceil(estimatedHours / Math.max(4, form.weeklyHours) / 4.2));
  const selectedMonths = Math.max(3, form.deadlineMonths);
  const roadmap = distribute(allItems, selectedMonths, form.startDate);
  const readinessTarget = missingSkills.length <= 2 ? 70 : 80;

  const riskNotes = uniqueText([
    form.deadlineMonths < feasibleMonths
      ? `Mốc ${form.deadlineMonths} tháng khá gấp so với khối lượng ước tính khoảng ${feasibleMonths} tháng.`
      : "Mốc thời gian hiện tại có khoảng đệm tương đối hợp lý nếu duy trì đều số giờ học mỗi tuần.",
    form.buffer === "low"
      ? "Không nên nghỉ việc sớm; hãy xây bằng chứng và kiểm tra phản hồi tuyển dụng trước."
      : "Có thể thử dự án nhỏ, học việc hoặc công việc bán thời gian trước khi chuyển hẳn.",
    ...(targetCareer.mistakes.slice(0, 2)),
  ]).slice(0, 4);

  const advice = reusable.length
    ? `Bạn không cần bắt đầu lại từ số 0. Hãy dùng ${reusable.slice(0, 3).join(", ")} làm nền, sau đó tập trung vào bằng chứng thực hành thay vì học dàn trải.`
    : "Khoảng giao trực tiếp còn ít. Hãy giữ công việc hiện tại trong giai đoạn đầu, xây nền tảng và tạo bằng chứng trước khi ứng tuyển.";

  return {
    currentCareer,
    targetCareer,
    reusable: reusable.length ? reusable : ["Kinh nghiệm làm việc", "Kỷ luật", "Khả năng học lại"],
    missingSkills,
    missingTools,
    estimatedHours,
    feasibleMonths,
    readinessTarget,
    roadmap,
    checkpoints: allItems,
    advice,
    riskNotes,
  };
}
