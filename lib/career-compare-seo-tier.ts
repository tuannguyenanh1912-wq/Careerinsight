import type { CareerCompareItem } from "@/lib/career-compare-data";
import type { CareerComparison } from "@/lib/career-compare-types";
import { makeCompareUrl } from "@/lib/career-compare-routing";
import { buildCareerComparison } from "@/lib/server/career-similarity";

export type CompareSeoTier = "A" | "B" | "C" | "D";

export type CompareSeoDecision = {
  tier: CompareSeoTier;
  index: boolean;
  staticBuild: boolean;
  includeInSitemap: boolean;
  seoScore: number;
  reason: string;
};

export type ComparePairCandidate = {
  left: CareerCompareItem;
  right: CareerCompareItem;
  href: string;
  slug: string;
  comparison: CareerComparison;
  decision: CompareSeoDecision;
};

const POPULAR_PAIR_KEYS = new Set([
  pairKey("ke-toan-doanh-nghiep", "kiem-toan"),
  pairKey("seo", "content-marketing"),
  pairKey("lap-trinh-phan-mem", "data-analyst"),
  pairKey("thi-cong-hien-truong", "qs-quan-ly-khoi-luong-chi-phi-xay-dung"),
  pairKey("data-analyst", "business-analyst"),
  pairKey("digital-marketing", "performance-marketing"),
  pairKey("tuyen-dung-talent-acquisition", "headhunter"),
  pairKey("qaqc-xay-dung", "giam-sat-cong-trinh"),
]);

const STATIC_BUILD_LIMIT = 2200;
const SITEMAP_LIMIT = 10000;

let cachedInputKey = "";
let cachedPairs: ComparePairCandidate[] | null = null;

export function pairKey(a: string, b: string) {
  return [a, b].sort((x, y) => x.localeCompare(y)).join("__vs__");
}

export function getCanonicalCompareSlug(a: string, b: string) {
  const href = makeCompareUrl(a, b);
  return href.split("/").filter(Boolean).at(-1) || `${a}-vs-${b}`;
}

export function getAllComparePairCandidates(
  careers: CareerCompareItem[],
): ComparePairCandidate[] {
  const inputKey = careers.map((career) => career.slug).join("|");
  if (cachedPairs && cachedInputKey === inputKey) return cachedPairs;

  const pairs: ComparePairCandidate[] = [];

  for (let i = 0; i < careers.length; i += 1) {
    for (let j = i + 1; j < careers.length; j += 1) {
      const left = careers[i];
      const right = careers[j];
      if (!left || !right || left.slug === right.slug) continue;

      const href = makeCompareUrl(left.slug, right.slug);
      const slug =
        href.split("/").filter(Boolean).at(-1) || `${left.slug}-vs-${right.slug}`;
      const comparison = buildCareerComparison(left, right);
      const decision = decideCompareSeo(left, right, comparison);

      pairs.push({ left, right, href, slug, comparison, decision });
    }
  }

  cachedInputKey = inputKey;
  cachedPairs = pairs.sort((a, b) => b.decision.seoScore - a.decision.seoScore);
  return cachedPairs;
}

export function getStaticCompareParams(careers: CareerCompareItem[]) {
  return getAllComparePairCandidates(careers)
    .filter((pair) => pair.decision.staticBuild)
    .slice(0, STATIC_BUILD_LIMIT)
    .map((pair) => ({ slug: pair.slug }));
}

export function getCompareSitemapItems(careers: CareerCompareItem[]) {
  return getAllComparePairCandidates(careers)
    .filter((pair) => pair.decision.includeInSitemap)
    .slice(0, SITEMAP_LIMIT)
    .map((pair) => ({
      loc: pair.href,
      score: pair.decision.seoScore,
      tier: pair.decision.tier,
      leftTitle: pair.left.title,
      rightTitle: pair.right.title,
    }));
}

export function shouldIndexComparePair(
  left: CareerCompareItem,
  right: CareerCompareItem,
  comparison: CareerComparison,
) {
  return decideCompareSeo(left, right, comparison).index;
}

export function decideCompareSeo(
  left: CareerCompareItem,
  right: CareerCompareItem,
  comparison: CareerComparison,
): CompareSeoDecision {
  const sameField = normalize(left.field) === normalize(right.field);
  const key = pairKey(left.slug, right.slug);
  const popularBonus = POPULAR_PAIR_KEYS.has(key) ? 20 : 0;
  const similarity = safeNumber(comparison.similarity);
  const evidence = safeNumber(comparison.evidenceCount);
  const evidenceScore = Math.min(14, Math.round(evidence / 5));
  const sameFieldBonus = sameField ? 18 : 0;
  const transitionBonus = hasTransitionLink(left, right, comparison) ? 18 : 0;
  const relatedSignalBonus = hasStrongSharedSignals(comparison) ? 10 : 0;
  const confidenceBonus =
    comparison.confidence === "Cao"
      ? 8
      : comparison.confidence === "Trung bình"
        ? 4
        : 0;

  const seoScore = clamp100(
    Math.round(
      similarity * 0.45 +
        evidenceScore +
        sameFieldBonus +
        transitionBonus +
        relatedSignalBonus +
        confidenceBonus +
        popularBonus,
    ),
  );

  let tier: CompareSeoTier = "D";
  if (seoScore >= 75 || popularBonus) tier = "A";
  else if (seoScore >= 58) tier = "B";
  else if (seoScore >= 40) tier = "C";

  const index = tier === "A" || tier === "B" || (tier === "C" && sameField && similarity >= 32);
  const staticBuild = tier === "A" || (tier === "B" && seoScore >= 64);
  const includeInSitemap = index;

  return {
    tier,
    index,
    staticBuild,
    includeInSitemap,
    seoScore,
    reason: buildReason({
      sameField,
      similarity,
      transition: transitionBonus > 0,
      popular: popularBonus > 0,
      tier,
    }),
  };
}

function buildReason(input: {
  sameField: boolean;
  similarity: number;
  transition: boolean;
  popular: boolean;
  tier: CompareSeoTier;
}) {
  if (input.popular) return "Cặp nghề phổ biến, nên ưu tiên index và build tĩnh.";
  if (input.transition) return "Hai nghề có tín hiệu chuyển nghề gần nhau.";
  if (input.sameField && input.similarity >= 50) return "Cùng lĩnh vực và có nhiều điểm chung.";
  if (input.sameField) return "Cùng lĩnh vực, có giá trị tham khảo cho người đang chọn nghề.";
  if (input.tier === "B") return "Có đủ tín hiệu dữ liệu để index.";
  if (input.tier === "C") return "Có thể truy cập, nhưng chưa phải cặp ưu tiên SEO.";
  return "Cặp nghề khác xa nhau, nên hạn chế index để tránh trang mỏng.";
}

function hasTransitionLink(
  left: CareerCompareItem,
  right: CareerCompareItem,
  comparison: CareerComparison,
) {
  const leftTitle = normalize(left.title);
  const rightTitle = normalize(right.title);
  const transitionText = normalize([
    ...comparison.transitions.common,
    ...comparison.transitions.leftOnly,
    ...comparison.transitions.rightOnly,
  ].join(" "));

  return Boolean(
    (leftTitle && transitionText.includes(leftTitle)) ||
      (rightTitle && transitionText.includes(rightTitle)) ||
      comparison.transitions.common.length > 0,
  );
}

function hasStrongSharedSignals(comparison: CareerComparison) {
  const strongGroups = [
    comparison.skills.common.length >= 3,
    comparison.tools.common.length >= 2,
    comparison.roadmap.common.length >= 2,
    comparison.ai.common.length >= 1,
    comparison.environment.common.length >= 1,
  ].filter(Boolean).length;

  return strongGroups >= 3;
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

function safeNumber(value: unknown) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function clamp100(value: number) {
  return Math.max(0, Math.min(100, value));
}
