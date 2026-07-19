import type { CareerCompareItem } from "@/lib/career-compare-data";
import type { CareerComparison } from "@/lib/career-compare-types";

export type CompareExperienceContent = {
  reportTitle: string;
  reportSubtitle: string;
  guidanceTitle: string;
  guidanceLead: string;
  decisionBullets: string[];
  finalCtaTitle: string;
  finalCtaText: string;
  printSummary: string;
};

export function buildCompareExperienceContent({
  left,
  right,
  comparison,
}: {
  left: CareerCompareItem;
  right: CareerCompareItem;
  comparison: CareerComparison;
}): CompareExperienceContent {
  const score = comparison.similarity || 0;
  const level = comparison.similarityLevel || similarityLevel(score);
  const sameField = normalize(left.field) === normalize(right.field);
  const seed = stableSeed(`${left.slug}-${right.slug}-${score}`);

  const reportTitleOptions = [
    `Báo cáo so sánh ${left.title} và ${right.title}`,
    `${left.title} vs ${right.title}: nên chọn hướng nào?`,
    `So sánh chuyên sâu: ${left.title} và ${right.title}`,
    `Đặt ${left.title} cạnh ${right.title}: điểm giống, khác và hướng chọn`,
  ];

  const reportSubtitleOptions = [
    `CareerInsight đối chiếu hai nghề theo kỹ năng, lộ trình, môi trường làm việc, tác động AI và các hướng chuyển nghề phù hợp.`,
    `Báo cáo này giúp bạn nhìn nhanh phần giao nhau, phần khác biệt và những đánh đổi thực tế khi chọn giữa hai nghề.`,
    `Không chỉ so tên nghề, hệ thống phân tích cả công việc hằng ngày, năng lực cần rèn và khả năng phát triển dài hạn.`,
    `Dùng báo cáo như một bản đồ định hướng trước khi mở từng hồ sơ nghề để đọc sâu hơn.`,
  ];

  const guidanceLeadOptions = [
    sameField
      ? `Hai nghề cùng thuộc ${left.field}, vì vậy điểm cần đọc kỹ không phải tên lĩnh vực mà là vai trò thực tế, áp lực và cách tạo kết quả.`
      : `Hai nghề nằm ở hai bối cảnh khác nhau, nên quyết định nên dựa nhiều vào môi trường làm việc, kỹ năng phải học và mức đánh đổi dài hạn.`,
    score >= 70
      ? `Mức tương đồng khá cao cho thấy bạn có thể dùng một phần kỹ năng từ nghề này để hiểu hoặc chuyển gần sang nghề kia.`
      : `Mức tương đồng không quá cao, vì vậy hãy xem kỹ phần khác biệt trước khi dùng kết quả để ra quyết định.`,
    `Nếu bạn chỉ còn phân vân giữa hai lựa chọn, hãy ưu tiên nghề khiến bạn sẵn sàng học sâu và chịu được nhịp làm việc trong vài năm tới.`,
    `Điểm số là tín hiệu định hướng; phần đáng đọc nhất là các hàng kỹ năng, AI, môi trường làm việc và hướng chuyển nghề.`,
  ];

  const decisionBullets = unique([
    comparison.commonHighlights?.[0],
    comparison.differenceHighlights?.[0],
    comparison.chooseLeft?.[0]
      ? `Nghiêng về ${left.title} nếu ${lowerFirst(stripPeriod(comparison.chooseLeft[0]))}.`
      : "",
    comparison.chooseRight?.[0]
      ? `Nghiêng về ${right.title} nếu ${lowerFirst(stripPeriod(comparison.chooseRight[0]))}.`
      : "",
    level ? `Mức tương đồng hiện tại: ${score}% · ${level}.` : "",
  ]).filter(Boolean).slice(0, 5);

  const finalCtaOptions = [
    `Vẫn phân vân giữa hai nghề?`,
    `Muốn kiểm tra nghề nào hợp với bạn hơn?`,
    `Chưa chắc nên đi theo hướng nào?`,
    `Cần thêm một bước trước khi quyết định?`,
  ];

  const finalTextOptions = [
    `Hãy làm bài định hướng nghề hoặc mở từng hồ sơ nghề để đọc sâu hơn về công việc hằng ngày, kỹ năng và lộ trình phát triển.`,
    `Bạn có thể tiếp tục so sánh với một nghề khác, hoặc quay về bài định hướng để xem nhóm nghề nào phù hợp hơn với bản thân.`,
    `Nếu hai lựa chọn đều hấp dẫn, hãy đối chiếu thêm với tính cách, sức bền, điều kiện sống và mục tiêu thu nhập dài hạn.`,
    `Kết quả này nên được dùng như điểm khởi đầu cho quyết định, không phải câu trả lời duy nhất thay bạn.`,
  ];

  return {
    reportTitle: reportTitleOptions[seed % reportTitleOptions.length],
    reportSubtitle: reportSubtitleOptions[(seed + 1) % reportSubtitleOptions.length],
    guidanceTitle: "Cách đọc nhanh báo cáo này",
    guidanceLead: guidanceLeadOptions[(seed + 2) % guidanceLeadOptions.length],
    decisionBullets,
    finalCtaTitle: finalCtaOptions[(seed + 3) % finalCtaOptions.length],
    finalCtaText: finalTextOptions[(seed + 1) % finalTextOptions.length],
    printSummary: `${left.title} và ${right.title} giống nhau khoảng ${score}% (${level}). Báo cáo so sánh các nhóm kỹ năng, công cụ, AI, môi trường làm việc, lộ trình thăng tiến và hướng chuyển nghề phù hợp.`,
  };
}

function similarityLevel(score: number) {
  if (score >= 80) return "Rất giống";
  if (score >= 60) return "Có nhiều điểm chung";
  if (score >= 40) return "Giống ở một số mặt";
  if (score >= 20) return "Khác biệt đáng kể";
  return "Gần như khác hoàn toàn";
}

function stableSeed(value: string) {
  return value.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

function normalize(value: string) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function lowerFirst(value: string) {
  if (!value) return value;
  return value.charAt(0).toLowerCase() + value.slice(1);
}

function stripPeriod(value: string) {
  return String(value || "").replace(/[.。]+$/g, "");
}

function unique(items: Array<string | undefined>) {
  const seen = new Set<string>();
  const out: string[] = [];
  items.forEach((item) => {
    const clean = String(item || "").replace(/\s+/g, " ").trim();
    const key = normalize(clean);
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push(clean);
  });
  return out;
}
