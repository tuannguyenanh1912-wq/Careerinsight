import type {
  CareerCompareItem,
  CompareAiItem,
  CompareMetric,
  ComparePair,
} from "@/lib/career-compare-data";

export type CompareSplit = {
  common: string[];
  leftOnly: string[];
  rightOnly: string[];
};

export type MetricComparison = {
  label: string;
  leftValue: string;
  rightValue: string;
  leftScore: number | null;
  rightScore: number | null;
  winner: "left" | "right" | "equal" | "unknown";
};

export type CareerComparison = {
  similarity: number;
  commonHighlights: string[];
  differenceHighlights: string[];
  chooseLeft: string[];
  chooseRight: string[];
  advice: string;
  metrics: MetricComparison[];
  tags: CompareSplit;
  roadmap: CompareSplit;
  skills: CompareSplit;
  tools: CompareSplit;
  transitions: CompareSplit;
  ai: CompareSplit;
  forecast: {
    left: ComparePair[];
    right: ComparePair[];
  };
  environment: {
    common: string[];
    left: Record<string, string[]>;
    right: Record<string, string[]>;
  };
};

type MetricDefinition = {
  key: "stability" | "income" | "pressure" | "ai";
  label: string;
  aliases: string[];
  higherIsBetter: boolean;
};

const METRIC_DEFINITIONS: MetricDefinition[] = [
  {
    key: "stability",
    label: "Độ ổn định",
    aliases: ["độ ổn định", "ổn định", "stability"],
    higherIsBetter: true,
  },
  {
    key: "income",
    label: "Thu nhập dài hạn",
    aliases: ["thu nhập dài hạn", "thu nhập", "lương", "income", "salary"],
    higherIsBetter: true,
  },
  {
    key: "pressure",
    label: "Áp lực công việc",
    aliases: ["áp lực công việc", "áp lực", "căng thẳng", "pressure", "stress"],
    higherIsBetter: false,
  },
  {
    key: "ai",
    label: "AI ảnh hưởng",
    aliases: ["ai ảnh hưởng", "ai", "tác động ai", "ai impact"],
    higherIsBetter: false,
  },
];

const ENV_GROUPS = [
  "Áp lực công việc",
  "Thời gian cho gia đình",
  "Ảnh hưởng sức khỏe",
  "Sự thật ít người nói",
  "Môi trường làm việc",
];

export function buildCareerComparison(
  a: CareerCompareItem,
  b: CareerCompareItem,
): CareerComparison {
  const tags = splitItems(a.tags, b.tags);
  const roadmap = splitItems(pathParts(a.path), pathParts(b.path));
  const skills = splitItems(a.skills, b.skills);
  const tools = splitItems(a.tools, b.tools);
  const transitions = splitItems(
    transitionParts(a.transitions),
    transitionParts(b.transitions),
  );
  const ai = splitItems(aiTasks(a.ai), aiTasks(b.ai));
  const environment = compareEnvironment(a.careerLife, b.careerLife);
  const metrics = compareMetrics(a.metrics, b.metrics);

  const similarity = calculateSimilarity(a, b, metrics, {
    tags,
    roadmap,
    skills,
    tools,
    transitions,
    ai,
    environmentCommon: environment.common,
  });

  const commonHighlights = buildCommonHighlights(a, b, {
    tags,
    skills,
    tools,
    transitions,
    ai,
    roadmap,
    environmentCommon: environment.common,
  });

  const differenceHighlights = buildDifferenceHighlights(a, b, metrics, {
    skills,
    tools,
    transitions,
    ai,
  });

  const { chooseLeft, chooseRight } = buildChoiceReasons(a, b, metrics, {
    skills,
    tools,
  });

  return {
    similarity,
    commonHighlights,
    differenceHighlights,
    chooseLeft,
    chooseRight,
    advice: buildAdvice(
      a,
      b,
      similarity,
      commonHighlights,
      differenceHighlights,
      chooseLeft,
      chooseRight,
    ),
    metrics,
    tags,
    roadmap,
    skills,
    tools,
    transitions,
    ai,
    forecast: {
      left: a.forecast,
      right: b.forecast,
    },
    environment,
  };
}

function compareMetrics(
  left: CompareMetric[],
  right: CompareMetric[],
): MetricComparison[] {
  return METRIC_DEFINITIONS.map((definition) => {
    const leftValue = findMetricValue(left, definition);
    const rightValue = findMetricValue(right, definition);
    const leftScore = metricScore(leftValue);
    const rightScore = metricScore(rightValue);

    let winner: MetricComparison["winner"] = "unknown";
    if (leftScore !== null && rightScore !== null) {
      const delta = leftScore - rightScore;
      if (Math.abs(delta) < 0.25) {
        winner = "equal";
      } else {
        const leftWins = definition.higherIsBetter ? delta > 0 : delta < 0;
        winner = leftWins ? "left" : "right";
      }
    }

    return {
      label: definition.label,
      leftValue: leftValue || "Đang cập nhật",
      rightValue: rightValue || "Đang cập nhật",
      leftScore,
      rightScore,
      winner,
    };
  });
}

function findMetricValue(
  metrics: CompareMetric[],
  definition: MetricDefinition,
): string {
  const found = (metrics || []).find(([label]) => {
    const key = normalizeKey(label);
    return definition.aliases.some((alias) => {
      const aliasKey = normalizeKey(alias);
      return key === aliasKey || key.includes(aliasKey) || aliasKey.includes(key);
    });
  });

  return cleanText(found?.[1] || "");
}

export function metricScore(value: string): number | null {
  const raw = String(value || "").trim();
  if (!raw || /đang cập nhật|xem hồ sơ|chưa có/i.test(raw)) return null;

  const fraction = raw.match(/(\d+(?:[,.]\d+)?)\s*\/\s*10/);
  if (fraction) return clampScore(Number(fraction[1].replace(",", ".")));

  const percent = raw.match(/(\d+(?:[,.]\d+)?)\s*%/);
  if (percent) return clampScore(Number(percent[1].replace(",", ".")) / 10);

  const normalized = normalizeKey(raw);
  if (normalized.includes("rat cao")) return 9;
  if (normalized.includes("cao")) return 8;
  if (normalized.includes("trung binh cao")) return 6.5;
  if (normalized.includes("trung binh")) return 5;
  if (normalized.includes("thap trung binh")) return 3.5;
  if (normalized.includes("thap")) return 2;

  return null;
}

function calculateSimilarity(
  a: CareerCompareItem,
  b: CareerCompareItem,
  metrics: MetricComparison[],
  data: Pick<
    CareerComparison,
    "tags" | "roadmap" | "skills" | "tools" | "transitions" | "ai"
  > & { environmentCommon: string[] },
): number {
  const parts: { score: number; weight: number }[] = [];

  parts.push({
    score: normalizeKey(a.field) && normalizeKey(a.field) === normalizeKey(b.field) ? 1 : 0,
    weight: 16,
  });
  parts.push({ score: splitRatio(data.skills), weight: 18 });
  parts.push({ score: splitRatio(data.tools), weight: 12 });
  parts.push({ score: splitRatio(data.transitions), weight: 12 });
  parts.push({ score: splitRatio(data.ai), weight: 12 });
  parts.push({ score: splitRatio(data.roadmap), weight: 10 });
  parts.push({ score: splitRatio(data.tags), weight: 10 });

  const environmentRatio = data.environmentCommon.length
    ? Math.min(1, data.environmentCommon.length / 6)
    : 0;
  parts.push({ score: environmentRatio, weight: 5 });

  const metricSimilarity = metricSimilarityScore(metrics);
  if (metricSimilarity !== null) {
    parts.push({ score: metricSimilarity, weight: 5 });
  }

  const totalWeight = parts.reduce((sum, item) => sum + item.weight, 0);
  if (!totalWeight) return 0;

  const score = parts.reduce((sum, item) => sum + item.score * item.weight, 0);
  return Math.round((score / totalWeight) * 100);
}

function metricSimilarityScore(metrics: MetricComparison[]): number | null {
  const usable = metrics.filter(
    (metric) => metric.leftScore !== null && metric.rightScore !== null,
  );

  if (!usable.length) return null;

  const sum = usable.reduce((total, metric) => {
    const delta = Math.abs((metric.leftScore || 0) - (metric.rightScore || 0));
    return total + Math.max(0, 1 - delta / 10);
  }, 0);

  return sum / usable.length;
}

function splitRatio(split: CompareSplit): number {
  const total = split.common.length + split.leftOnly.length + split.rightOnly.length;
  if (!total) return 0;
  return split.common.length / total;
}

function buildCommonHighlights(
  a: CareerCompareItem,
  b: CareerCompareItem,
  data: Pick<
    CareerComparison,
    "tags" | "skills" | "tools" | "transitions" | "ai" | "roadmap"
  > & { environmentCommon: string[] },
): string[] {
  const out: string[] = [];

  if (normalizeKey(a.field) === normalizeKey(b.field)) {
    out.push(`Cùng thuộc lĩnh vực ${a.field}.`);
  }
  if (data.skills.common.length)
    out.push(`Cùng cần ${listText(data.skills.common.slice(0, 4))}.`);
  if (data.tools.common.length)
    out.push(`Cùng có thể dùng ${listText(data.tools.common.slice(0, 4))}.`);
  if (data.roadmap.common.length)
    out.push(
      `Có điểm giống trong lộ trình như ${listText(data.roadmap.common.slice(0, 4))}.`,
    );
  if (data.transitions.common.length)
    out.push(
      `Có hướng chuyển ngang giao nhau: ${listText(data.transitions.common.slice(0, 4))}.`,
    );
  if (data.ai.common.length)
    out.push(
      `Đều có phần việc được AI hỗ trợ như ${listText(data.ai.common.slice(0, 3))}.`,
    );
  if (data.environmentCommon.length)
    out.push(
      `Có điểm giống về môi trường làm việc: ${listText(data.environmentCommon.slice(0, 2))}.`,
    );
  if (data.tags.common.length)
    out.push(`Cùng có đặc điểm: ${listText(data.tags.common.slice(0, 4))}.`);

  if (!out.length) {
    out.push(
      "Hai nghề có ít điểm chung trực tiếp trong dữ liệu hiện tại, nên cần đọc kỹ công việc hằng ngày và môi trường làm việc.",
    );
  }

  return out.slice(0, 7);
}

function buildDifferenceHighlights(
  a: CareerCompareItem,
  b: CareerCompareItem,
  metrics: MetricComparison[],
  data: Pick<CareerComparison, "skills" | "tools" | "transitions" | "ai">,
): string[] {
  const out: string[] = [];

  metrics.forEach((metric) => {
    if (metric.winner === "unknown" || metric.winner === "equal") return;

    const winnerTitle = metric.winner === "left" ? a.title : b.title;
    const loserTitle = metric.winner === "left" ? b.title : a.title;

    if (normalizeKey(metric.label).includes("ap luc")) {
      out.push(`${winnerTitle} có áp lực công việc thấp hơn ${loserTitle}.`);
      return;
    }
    if (normalizeKey(metric.label).includes("ai")) {
      out.push(`${winnerTitle} có mức tác động AI thấp hơn ${loserTitle}.`);
      return;
    }
    out.push(`${winnerTitle} nhỉnh hơn về ${metric.label.toLowerCase()}.`);
  });

  if (data.skills.leftOnly.length || data.skills.rightOnly.length) {
    out.push(
      `Kỹ năng riêng khác nhau: ${a.title} nghiêng về ${listText(data.skills.leftOnly.slice(0, 3)) || "nhóm kỹ năng riêng"}; ${b.title} nghiêng về ${listText(data.skills.rightOnly.slice(0, 3)) || "nhóm kỹ năng riêng"}.`,
    );
  }
  if (data.tools.leftOnly.length || data.tools.rightOnly.length) {
    out.push("Công cụ/chứng chỉ cần học có khác biệt, nên xem kỹ hàng Công cụ / chứng chỉ trong bảng.");
  }
  if (data.ai.leftOnly.length || data.ai.rightOnly.length) {
    out.push("Phần việc chịu tác động AI khác nhau, nên đọc kỹ hàng AI trong bảng so sánh.");
  }
  if (data.transitions.leftOnly.length || data.transitions.rightOnly.length) {
    out.push("Hướng chuyển ngang sau này không hoàn toàn giống nhau.");
  }

  if (!out.length) {
    out.push("Khác biệt lớn nhất nằm ở công việc hằng ngày, môi trường làm việc và cách phát triển kỹ năng về sau.");
  }

  return uniqueByKey(out).slice(0, 7);
}

function buildChoiceReasons(
  a: CareerCompareItem,
  b: CareerCompareItem,
  metrics: MetricComparison[],
  data: Pick<CareerComparison, "skills" | "tools">,
) {
  const chooseLeft: string[] = [];
  const chooseRight: string[] = [];

  metrics.forEach((metric) => {
    if (metric.winner === "unknown" || metric.winner === "equal") return;
    const leftWins = metric.winner === "left";
    const reason = metricReason(metric.label);
    if (!reason) return;
    if (leftWins) chooseLeft.push(reason);
    else chooseRight.push(reason);
  });

  if (data.skills.leftOnly.length)
    chooseLeft.push(
      `Bạn muốn phát triển nhóm kỹ năng như ${listText(data.skills.leftOnly.slice(0, 3))}.`,
    );
  if (data.skills.rightOnly.length)
    chooseRight.push(
      `Bạn muốn phát triển nhóm kỹ năng như ${listText(data.skills.rightOnly.slice(0, 3))}.`,
    );
  if (data.tools.leftOnly.length)
    chooseLeft.push(
      `Bạn sẵn sàng dùng các công cụ/chứng chỉ như ${listText(data.tools.leftOnly.slice(0, 3))}.`,
    );
  if (data.tools.rightOnly.length)
    chooseRight.push(
      `Bạn sẵn sàng dùng các công cụ/chứng chỉ như ${listText(data.tools.rightOnly.slice(0, 3))}.`,
    );

  if (!chooseLeft.length)
    chooseLeft.push(
      `Bạn thấy công việc hằng ngày của ${a.title} phù hợp hơn với tính cách và điều kiện sống của mình.`,
    );
  if (!chooseRight.length)
    chooseRight.push(
      `Bạn thấy công việc hằng ngày của ${b.title} phù hợp hơn với tính cách và điều kiện sống của mình.`,
    );

  return {
    chooseLeft: uniqueByKey(chooseLeft).slice(0, 4),
    chooseRight: uniqueByKey(chooseRight).slice(0, 4),
  };
}

function metricReason(label: string): string {
  const key = normalizeKey(label);
  if (key.includes("thu nhap")) return "Bạn ưu tiên dư địa thu nhập dài hạn cao hơn.";
  if (key.includes("on dinh")) return "Bạn muốn lựa chọn có độ ổn định nhỉnh hơn.";
  if (key.includes("ap luc")) return "Bạn muốn áp lực công việc thấp hơn.";
  if (key.includes("ai")) return "Bạn muốn nghề có mức tác động AI thấp hơn.";
  return "";
}

function buildAdvice(
  a: CareerCompareItem,
  b: CareerCompareItem,
  similarity: number,
  common: string[],
  differences: string[],
  chooseLeft: string[],
  chooseRight: string[],
): string {
  const opening = `Hai nghề này có khoảng ${similarity}% điểm tương đồng dựa trên kỹ năng, công cụ, lộ trình, AI, môi trường và chỉ số nghề nghiệp trong dữ liệu hiện tại.`;
  const commonText = common.length
    ? `Điểm giống dễ thấy: ${common[0]}`
    : "Hai nghề cần được so sánh bằng công việc thực tế thay vì chỉ nhìn tên nghề.";
  const diffText = differences.length
    ? `Khác biệt chính: ${differences[0]}`
    : "Khác biệt chính nằm ở môi trường làm việc, kỹ năng cần học và lộ trình phát triển.";
  const leftText = chooseLeft[0]
    ? `Nghiêng về ${a.title} nếu ${lowerFirst(chooseLeft[0])}`
    : "";
  const rightText = chooseRight[0]
    ? `Nghiêng về ${b.title} nếu ${lowerFirst(chooseRight[0])}`
    : "";

  return [
    opening,
    commonText,
    diffText,
    leftText,
    rightText,
    "Không nên chọn chỉ vì tên nghề nghe hấp dẫn hơn; hãy mở hồ sơ nghề để xem nhiệm vụ thực tế, áp lực và hướng phát triển dài hạn.",
  ]
    .filter(Boolean)
    .join(" ");
}

function compareEnvironment(left: string[], right: string[]) {
  const split = splitItems(left, right);
  return {
    common: split.common,
    left: groupEnvironment(left),
    right: groupEnvironment(right),
  };
}

function groupEnvironment(items: string[]): Record<string, string[]> {
  const groups: Record<string, string[]> = Object.fromEntries(
    ENV_GROUPS.map((group) => [group, []]),
  );

  items.forEach((item) => {
    const [rawTitle, ...rest] = item.split(":");
    const title = rawTitle?.trim();
    const text = rest.join(":").trim() || item;
    const group =
      ENV_GROUPS.find((name) => normalizeKey(name) === normalizeKey(title)) ||
      "Môi trường làm việc";
    groups[group].push(text);
  });

  Object.keys(groups).forEach((key) => {
    groups[key] = uniqueByKey(groups[key].map(cleanText).filter(Boolean)).slice(0, 4);
  });

  return groups;
}

function splitItems(left: string[], right: string[]): CompareSplit {
  const leftClean = uniqueByKey(left.map(cleanText).filter(Boolean));
  const rightClean = uniqueByKey(right.map(cleanText).filter(Boolean));
  const rightKeys = new Set(rightClean.map(normalizeKey));
  const leftKeys = new Set(leftClean.map(normalizeKey));

  const common = leftClean.filter((item) => rightKeys.has(normalizeKey(item)));
  const leftOnly = leftClean.filter(
    (item) => !rightKeys.has(normalizeKey(item)),
  );
  const rightOnly = rightClean.filter(
    (item) => !leftKeys.has(normalizeKey(item)),
  );

  return { common, leftOnly, rightOnly };
}

function aiTasks(items: CompareAiItem[]): string[] {
  return (items || []).map(([task]) => task).filter(Boolean);
}

function pathParts(path: string): string[] {
  return String(path || "")
    .split("→")
    .map((item) => item.trim())
    .filter(Boolean);
}

function transitionParts(transitions: string): string[] {
  return String(transitions || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function listText(items: string[]): string {
  const clean = uniqueByKey(items.map(cleanText).filter(Boolean));
  if (!clean.length) return "";
  if (clean.length <= 2) return clean.join(" và ");
  return `${clean.slice(0, -1).join(", ")} và ${clean[clean.length - 1]}`;
}

function lowerFirst(value: string): string {
  if (!value) return value;
  return value.charAt(0).toLowerCase() + value.slice(1);
}

function cleanText(value: string): string {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function uniqueByKey(items: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];

  items.forEach((item) => {
    const key = normalizeKey(item);
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push(item);
  });

  return out;
}

function normalizeKey(value: string): string {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(10, value));
}
