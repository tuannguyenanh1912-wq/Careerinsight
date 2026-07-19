import "server-only";

import type {
  CareerCompareItem,
  CompareAiItem,
  CompareMetric,
} from "@/lib/career-compare-data";
import type {
  CareerComparison,
  CompareSplit,
  MetricComparison,
  SimilarityBreakdownItem,
} from "@/lib/career-compare-types";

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
    aliases: ["ai ảnh hưởng", "tác động ai", "mức tác động ai", "ai impact"],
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

  const similarityResult = calculateSimilarity(a, b, metrics, {
    tags,
    roadmap,
    skills,
    tools,
    transitions,
    ai,
    environmentCommon: environment.common,
    leftEnvironment: a.careerLife,
    rightEnvironment: b.careerLife,
  });
  const similarity = similarityResult.score;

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
    similarityLevel: similarityLevel(similarity),
    confidence: similarityResult.confidence,
    evidenceCount: similarityResult.evidenceCount,
    breakdown: similarityResult.breakdown,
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
      key: definition.key,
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
  const found = (metrics || []).find(([label]) =>
    metricLabelMatches(label, definition),
  );

  return cleanText(found?.[1] || "");
}

function metricLabelMatches(label: string, definition: MetricDefinition): boolean {
  const key = normalizeKey(label);
  if (!key) return false;

  return definition.aliases.some((alias) => {
    const aliasKey = normalizeKey(alias);
    if (!aliasKey) return false;

    if (key === aliasKey) return true;

    // Với alias quá ngắn như "ai", không dùng includes() vì sẽ match nhầm
    // các từ như "dài" trong "Thu nhập dài hạn".
    if (aliasKey.length <= 2) {
      return key.split(" ").includes(aliasKey);
    }

    return key.includes(aliasKey) || aliasKey.includes(key);
  });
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

const SIMILARITY_WEIGHTS: Record<SimilarityBreakdownItem["key"], number> = {
  field: 10,
  skills: 20,
  tools: 10,
  roadmap: 10,
  transitions: 10,
  ai: 10,
  environment: 15,
  profile: 15,
};

function calculateSimilarity(
  a: CareerCompareItem,
  b: CareerCompareItem,
  metrics: MetricComparison[],
  data: Pick<
    CareerComparison,
    "tags" | "roadmap" | "skills" | "tools" | "transitions" | "ai"
  > & {
    environmentCommon: string[];
    leftEnvironment: string[];
    rightEnvironment: string[];
  },
): {
  score: number;
  breakdown: SimilarityBreakdownItem[];
  confidence: CareerComparison["confidence"];
  evidenceCount: number;
} {
  const environmentSplit = splitItems(
    data.leftEnvironment,
    data.rightEnvironment,
  );
  const profileSplit = data.tags;

  const leftRoadmap = pathParts(a.path);
  const rightRoadmap = pathParts(b.path);
  const leftTransitions = transitionParts(a.transitions);
  const rightTransitions = transitionParts(b.transitions);
  const leftAi = aiTasks(a.ai);
  const rightAi = aiTasks(b.ai);

  const breakdown: SimilarityBreakdownItem[] = [
    {
      key: "field",
      label: "Lĩnh vực",
      score: fieldSimilarity(a.field, b.field),
      weight: SIMILARITY_WEIGHTS.field,
    },
    {
      key: "skills",
      label: "Kỹ năng",
      score: semanticRatio(a.skills, b.skills, 0.58),
      weight: SIMILARITY_WEIGHTS.skills,
    },
    {
      key: "tools",
      label: "Công cụ / chứng chỉ",
      score: semanticRatio(a.tools, b.tools, 0.72),
      weight: SIMILARITY_WEIGHTS.tools,
    },
    {
      key: "roadmap",
      label: "Lộ trình",
      score: roadmapSimilarity(leftRoadmap, rightRoadmap),
      weight: SIMILARITY_WEIGHTS.roadmap,
    },
    {
      key: "transitions",
      label: "Chuyển ngang",
      score: transitionSimilarity(a, b, leftTransitions, rightTransitions),
      weight: SIMILARITY_WEIGHTS.transitions,
    },
    {
      key: "ai",
      label: "AI",
      score: semanticRatio(leftAi, rightAi, 0.54),
      weight: SIMILARITY_WEIGHTS.ai,
    },
    {
      key: "environment",
      label: "Môi trường",
      score: environmentSimilarity(data.leftEnvironment, data.rightEnvironment),
      weight: SIMILARITY_WEIGHTS.environment,
    },
    {
      key: "profile",
      label: "Hồ sơ phù hợp",
      score: semanticRatio(a.tags, b.tags, 0.55),
      weight: SIMILARITY_WEIGHTS.profile,
    },
  ];

  const metricSimilarity = metricSimilarityScore(metrics);
  if (metricSimilarity !== null) {
    breakdown.push({
      key: "profile",
      label: "Chỉ số nghề",
      score: metricSimilarity,
      weight: 8,
    });
  }

  const totalWeight = breakdown.reduce((sum, item) => sum + item.weight, 0);
  const weighted = breakdown.reduce(
    (sum, item) => sum + item.score * item.weight,
    0,
  );
  const baseScore = totalWeight ? (weighted / totalWeight) * 100 : 0;
  const proximityBonus = careerProximityBonus(
    a,
    b,
    leftTransitions,
    rightTransitions,
    breakdown,
  );
  const score = Math.round(
    Math.max(0, Math.min(100, baseScore + proximityBonus)),
  );

  const evidenceCount =
    data.skills.common.length +
    data.skills.leftOnly.length +
    data.skills.rightOnly.length +
    data.tools.common.length +
    data.tools.leftOnly.length +
    data.tools.rightOnly.length +
    data.roadmap.common.length +
    data.roadmap.leftOnly.length +
    data.roadmap.rightOnly.length +
    data.transitions.common.length +
    data.transitions.leftOnly.length +
    data.transitions.rightOnly.length +
    data.ai.common.length +
    data.ai.leftOnly.length +
    data.ai.rightOnly.length +
    environmentSplit.common.length +
    environmentSplit.leftOnly.length +
    environmentSplit.rightOnly.length +
    profileSplit.common.length +
    profileSplit.leftOnly.length +
    profileSplit.rightOnly.length +
    metrics.filter(
      (metric) => metric.leftScore !== null || metric.rightScore !== null,
    ).length;

  const confidence: CareerComparison["confidence"] =
    evidenceCount >= 40 ? "Cao" : evidenceCount >= 18 ? "Trung bình" : "Thấp";

  return { score, breakdown, confidence, evidenceCount };
}

function fieldSimilarity(left: string, right: string): number {
  const a = normalizeKey(left);
  const b = normalizeKey(right);
  if (!a || !b) return 0;
  if (a === b) return 1;
  return tokenSimilarity(a, b) >= 0.72 ? 0.65 : 0;
}

function semanticRatio(
  left: string[],
  right: string[],
  threshold = 0.62,
): number {
  const leftClean = uniqueByKey(left.map(cleanText).filter(Boolean));
  const rightClean = uniqueByKey(right.map(cleanText).filter(Boolean));
  if (!leftClean.length || !rightClean.length) return 0;

  const matches = fuzzyMatchCount(leftClean, rightClean, threshold);
  const smaller = Math.min(leftClean.length, rightClean.length);
  const larger = Math.max(leftClean.length, rightClean.length);

  const coverageOfSmaller = smaller ? matches / smaller : 0;
  const jaccardLike = larger ? matches / larger : 0;

  return clamp01(coverageOfSmaller * 0.7 + jaccardLike * 0.3);
}

function fuzzyMatchCount(
  left: string[],
  right: string[],
  threshold: number,
): number {
  const rightPool = right.map((item) => ({
    item,
    key: normalizeKey(item),
    used: false,
  }));
  let matches = 0;

  left.forEach((leftItem) => {
    const leftKey = normalizeKey(leftItem);
    if (!leftKey) return;

    let bestIndex = -1;
    let bestScore = 0;

    rightPool.forEach((candidate, index) => {
      if (candidate.used || !candidate.key) return;
      const score = tokenSimilarity(leftKey, candidate.key);
      if (score > bestScore) {
        bestScore = score;
        bestIndex = index;
      }
    });

    if (bestIndex >= 0 && bestScore >= threshold) {
      rightPool[bestIndex].used = true;
      matches += 1;
    }
  });

  return matches;
}

function tokenSimilarity(leftKey: string, rightKey: string): number {
  if (!leftKey || !rightKey) return 0;
  if (leftKey === rightKey) return 1;
  if (leftKey.includes(rightKey) || rightKey.includes(leftKey)) {
    const shorter = Math.min(leftKey.length, rightKey.length);
    const longer = Math.max(leftKey.length, rightKey.length);
    return Math.max(0.72, shorter / longer);
  }

  const leftTokens = new Set(
    leftKey.split(" ").filter((token) => token.length > 1),
  );
  const rightTokens = new Set(
    rightKey.split(" ").filter((token) => token.length > 1),
  );
  if (!leftTokens.size || !rightTokens.size) return 0;

  const intersection = [...leftTokens].filter((token) =>
    rightTokens.has(token),
  ).length;
  const union = new Set([...leftTokens, ...rightTokens]).size;
  const smaller = Math.min(leftTokens.size, rightTokens.size);

  const jaccard = union ? intersection / union : 0;
  const overlap = smaller ? intersection / smaller : 0;

  return overlap * 0.65 + jaccard * 0.35;
}

function roadmapSimilarity(left: string[], right: string[]): number {
  const semantic = semanticRatio(left, right, 0.52);
  const leftStages = roadmapStages(left);
  const rightStages = roadmapStages(right);
  const stage = semanticRatio(leftStages, rightStages, 0.95);

  if (!left.length || !right.length) return stage;
  return clamp01(stage * 0.65 + semantic * 0.35);
}

function roadmapStages(items: string[]): string[] {
  return uniqueByKey(
    items
      .map((item) => {
        const key = normalizeKey(item);
        if (
          /thuc tap|intern|hoc viec|nguoi moi|junior|tro ly|nhan vien|ky su|chuyen vien/.test(
            key,
          )
        )
          return "người mới / nhân viên";
        if (/senior|cap cao|chinh|lead|truong nhom|to truong/.test(key))
          return "cấp cao / trưởng nhóm";
        if (/manager|quan ly|truong phong|chi huy pho|chi huy truong/.test(key))
          return "quản lý";
        if (/director|giam doc|head|lanh dao|dieu hanh/.test(key))
          return "giám đốc / lãnh đạo";
        if (/chuyen gia|expert|consultant|tu van/.test(key))
          return "chuyên gia / tư vấn";
        return "khác";
      })
      .filter(Boolean),
  );
}

function transitionSimilarity(
  a: CareerCompareItem,
  b: CareerCompareItem,
  leftTransitions: string[],
  rightTransitions: string[],
): number {
  const base = semanticRatio(leftTransitions, rightTransitions, 0.55);
  const direct = directTransitionLink(a, b, leftTransitions, rightTransitions)
    ? 1
    : 0;
  return clamp01(base * 0.55 + direct * 0.45);
}

function directTransitionLink(
  a: CareerCompareItem,
  b: CareerCompareItem,
  leftTransitions: string[],
  rightTransitions: string[],
): boolean {
  const leftText = normalizeKey(leftTransitions.join(" "));
  const rightText = normalizeKey(rightTransitions.join(" "));
  const aTitle = normalizeKey(a.title);
  const bTitle = normalizeKey(b.title);

  return Boolean(
    (bTitle && leftText.includes(bTitle)) ||
    (aTitle && rightText.includes(aTitle)) ||
    semanticRatio([a.title], leftTransitions, 0.62) > 0 ||
    semanticRatio([b.title], rightTransitions, 0.62) > 0,
  );
}

function environmentSimilarity(left: string[], right: string[]): number {
  const groupedLeft = groupEnvironment(left);
  const groupedRight = groupEnvironment(right);
  const groupScores = ENV_GROUPS.map((group) =>
    semanticRatio(groupedLeft[group] || [], groupedRight[group] || [], 0.48),
  ).filter((score) => score > 0);

  const groupedScore = groupScores.length
    ? groupScores.reduce((sum, score) => sum + score, 0) / groupScores.length
    : 0;
  const globalScore = semanticRatio(left, right, 0.45);

  return clamp01(groupedScore * 0.7 + globalScore * 0.3);
}

function careerProximityBonus(
  a: CareerCompareItem,
  b: CareerCompareItem,
  leftTransitions: string[],
  rightTransitions: string[],
  breakdown: SimilarityBreakdownItem[],
): number {
  let bonus = 0;

  if (fieldSimilarity(a.field, b.field) === 1) bonus += 6;
  if (directTransitionLink(a, b, leftTransitions, rightTransitions)) bonus += 8;

  const byKey = Object.fromEntries(
    breakdown.map((item) => [item.label, item.score]),
  );
  const sharedSignals = [
    byKey["Kỹ năng"],
    byKey["Công cụ / chứng chỉ"],
    byKey["Lộ trình"],
    byKey["Môi trường"],
  ].filter(
    (score): score is number => typeof score === "number" && score >= 0.45,
  ).length;

  if (sharedSignals >= 3) bonus += 5;
  else if (sharedSignals >= 2) bonus += 3;

  return Math.min(16, bonus);
}

function similarityLevel(score: number): string {
  if (score >= 80) return "Rất giống";
  if (score >= 60) return "Có nhiều điểm chung";
  if (score >= 40) return "Giống ở một số mặt";
  if (score >= 20) return "Khác biệt đáng kể";
  return "Gần như khác hoàn toàn";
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
  const total =
    split.common.length + split.leftOnly.length + split.rightOnly.length;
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
  const usedTopics = new Set<string>();

  function add(topic: string, sentence: string) {
    const clean = cleanText(sentence);
    if (!clean || usedTopics.has(topic)) return;
    usedTopics.add(topic);
    out.push(clean.endsWith(".") ? clean : `${clean}.`);
  }

  const metricByTopic: MetricDefinition["key"][] = [
    "income",
    "stability",
    "pressure",
    "ai",
  ];

  metricByTopic.forEach((topic) => {
    const metric = metrics.find(
      (item) =>
        item.key === topic &&
        item.winner !== "unknown" &&
        item.winner !== "equal",
    );
    if (!metric) return;

    const better = metric.winner === "left" ? a.title : b.title;
    const other = metric.winner === "left" ? b.title : a.title;

    if (topic === "income") {
      add(topic, `${better} đang có lợi thế hơn về dư địa thu nhập dài hạn so với ${other}`);
      return;
    }
    if (topic === "stability") {
      add(topic, `${better} nhỉnh hơn về độ ổn định, phù hợp hơn nếu bạn ưu tiên sự chắc chắn dài hạn`);
      return;
    }
    if (topic === "pressure") {
      add(topic, `${better} có mức áp lực công việc thấp hơn, nên đáng cân nhắc nếu bạn muốn giảm cường độ căng thẳng`);
      return;
    }
    if (topic === "ai") {
      add(topic, `${better} ít chịu tác động AI hơn trong bộ dữ liệu hiện tại; nghề còn lại cần chú ý hơn đến kỹ năng làm việc cùng AI`);
    }
  });

  if (data.skills.leftOnly.length || data.skills.rightOnly.length) {
    add(
      "skills",
      `Khác về kỹ năng: ${a.title} thiên về ${listText(data.skills.leftOnly.slice(0, 3)) || "nhóm kỹ năng riêng"}; ${b.title} thiên về ${listText(data.skills.rightOnly.slice(0, 3)) || "nhóm kỹ năng riêng"}`,
    );
  }

  if (data.tools.leftOnly.length || data.tools.rightOnly.length) {
    add(
      "tools",
      `Khác về công cụ/chứng chỉ: ${a.title} thường gắn với ${listText(data.tools.leftOnly.slice(0, 3)) || "bộ công cụ riêng"}; ${b.title} thường gắn với ${listText(data.tools.rightOnly.slice(0, 3)) || "bộ công cụ riêng"}`,
    );
  }

  if (data.ai.leftOnly.length || data.ai.rightOnly.length) {
    add(
      "ai-work",
      `Khác về phần việc AI hỗ trợ: mỗi nghề có nhóm tác vụ tự động hóa khác nhau, nên cần đọc kỹ hàng AI trong bảng so sánh`,
    );
  }

  if (data.transitions.leftOnly.length || data.transitions.rightOnly.length) {
    add(
      "transitions",
      `Khác về hướng chuyển nghề: các lựa chọn chuyển ngang sau này không hoàn toàn trùng nhau`,
    );
  }

  if (!out.length) {
    add(
      "general",
      "Khác biệt lớn nhất nằm ở công việc hằng ngày, môi trường làm việc, cách tạo kết quả và nhóm kỹ năng phải rèn về sau",
    );
  }

  return out.slice(0, 6);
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
  if (key.includes("thu nhap"))
    return "Bạn ưu tiên dư địa thu nhập dài hạn cao hơn.";
  if (key.includes("on dinh"))
    return "Bạn muốn lựa chọn có độ ổn định nhỉnh hơn.";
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
  const level = similarityLevel(similarity);
  const sameField = normalizeKey(a.field) === normalizeKey(b.field);
  const seed = (a.title.length * 7 + b.title.length * 11 + similarity) % 4;

  const openingOptions = [
    `Theo cách CareerInsight tính toán từ dữ liệu nghề nghiệp, ${a.title} và ${b.title} giống nhau khoảng ${similarity}%, được xếp vào nhóm “${level.toLowerCase()}”.`,
    `CareerInsight đối chiếu kỹ năng, lộ trình, môi trường và AI để ước tính mức giống nhau giữa ${a.title} và ${b.title} là ${similarity}%, nghĩa là hai nghề ${level.toLowerCase()} khi xét tổng hợp kỹ năng, công cụ, lộ trình, AI, môi trường làm việc và hồ sơ phù hợp.`,
    `Khi đặt hai hồ sơ nghề cạnh nhau, ${a.title} và ${b.title} đạt khoảng ${similarity}% mức giống nhau. Đây là mức “${level.toLowerCase()}”, nên quyết định chọn nghề cần dựa vào khác biệt thực tế chứ không chỉ tên gọi.`,
    `CareerInsight ghi nhận hai lựa chọn này có mức tương đồng khoảng ${similarity}% theo cách CareerInsight đối chiếu dữ liệu nghề. Con số này nên được hiểu như một tín hiệu định hướng, không phải kết luận thay bạn.`,
  ];

  const commonSentence = common.length
    ? `Điểm chung đáng chú ý: ${lowerFirst(common[0]).replace(/\.$/, "")}.`
    : sameField
      ? `Điểm chung đầu tiên là cả hai vẫn nằm trong cùng lĩnh vực ${a.field}, nhưng dữ liệu hiện tại cho thấy phần việc hằng ngày có nhiều khác biệt cần xem kỹ.`
      : "Hai nghề không có nhiều điểm giao trực tiếp, nên cần so sánh kỹ môi trường làm việc, kỹ năng cần học và mức áp lực thực tế.";

  const differenceSentence = differences.length
    ? `Khác biệt nên chú ý nhất: ${lowerFirst(differences[0]).replace(/\.$/, "")}.`
    : "Khác biệt chính thường nằm ở nhịp làm việc, cách tạo kết quả, nhóm kỹ năng phải rèn và đường phát triển dài hạn.";

  const decisionOptions = [
    chooseLeft[0]
      ? `Bạn có thể nghiêng về ${a.title} nếu ${lowerFirst(chooseLeft[0]).replace(/\.$/, "")}.`
      : `Hãy nghiêng về ${a.title} nếu bạn thấy công việc hằng ngày của nghề này gần hơn với tính cách, sức bền và điều kiện sống của mình.`,
    chooseRight[0]
      ? `Ngược lại, ${b.title} đáng cân nhắc hơn nếu ${lowerFirst(chooseRight[0]).replace(/\.$/, "")}.`
      : `Ngược lại, ${b.title} phù hợp hơn nếu bạn chấp nhận nhịp làm việc và bộ kỹ năng đặc thù của nghề này.`,
  ];

  const lensOptions = [
    "Khi đọc bảng so sánh bên dưới, hãy ưu tiên ba câu hỏi: mỗi ngày mình sẽ làm gì, áp lực nào mình phải chịu, và kỹ năng nào giúp mình đi xa hơn.",
    "Cách đọc tốt nhất là xem phần chỉ số như tín hiệu ban đầu, sau đó kiểm tra kỹ các hàng về kỹ năng, AI, môi trường làm việc và hướng chuyển nghề.",
    "Nếu bạn còn phân vân, hãy xem nghề nào khiến bạn sẵn sàng học thêm và chịu được nhịp làm việc trong vài năm tới, thay vì chỉ nhìn mức hấp dẫn trước mắt.",
    "Một lựa chọn tốt không nhất thiết là nghề có điểm cao hơn ở mọi mục, mà là nghề khớp hơn với cách bạn tạo giá trị, chịu áp lực và muốn phát triển lâu dài.",
  ];

  const closingOptions = [
    "Bảng bên dưới sẽ giúp bạn tách phần giống nhau khỏi phần thực sự khác biệt để ra quyết định tỉnh táo hơn.",
    "Hãy dùng kết quả này như bản đồ định hướng, rồi mở từng hồ sơ nghề để kiểm tra công việc thực tế trước khi chọn.",
    "Nếu hai nghề đều hấp dẫn, phần khác biệt mới là nơi đáng đọc kỹ nhất vì nó cho thấy bạn sẽ phải học gì và đánh đổi điều gì.",
    "Kết luận cuối cùng nên dựa trên mức phù hợp với bản thân, không chỉ dựa vào nghề đang phổ biến hay nghe có vẻ nhiều cơ hội hơn.",
  ];

  return [
    openingOptions[seed],
    commonSentence,
    differenceSentence,
    ...decisionOptions,
    lensOptions[(seed + 1) % lensOptions.length],
    closingOptions[(seed + 2) % closingOptions.length],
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
    groups[key] = uniqueByKey(groups[key].map(cleanText).filter(Boolean)).slice(
      0,
      4,
    );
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
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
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

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(10, value));
}
