import type { CareerCompareItem } from "@/lib/career-compare-data";
import { makeCompareUrl } from "@/lib/career-compare-routing";

export type RelatedComparePair = {
  title: string;
  href: string;
  reason: string;
  scoreLabel: string;
  leftSlug: string;
  rightSlug: string;
};

function normalize(value: string) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function transitionNames(career: CareerCompareItem) {
  return String(career.transitions || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function countCommon(left: string[], right: string[]) {
  const rightSet = new Set(right.map(normalize));
  return left.map(normalize).filter((item) => item && rightSet.has(item)).length;
}

function scoreCandidate(base: CareerCompareItem, candidate: CareerCompareItem) {
  let score = 0;

  if (base.field === candidate.field) score += 5;

  const baseTransitions = normalize(transitionNames(base).join(" "));
  if (baseTransitions.includes(normalize(candidate.title))) score += 5;

  score += Math.min(4, countCommon(base.skills, candidate.skills));
  score += Math.min(3, countCommon(base.tools, candidate.tools));
  score += Math.min(3, countCommon(base.tags, candidate.tags));

  return score;
}

function reasonFor(base: CareerCompareItem, candidate: CareerCompareItem, score: number) {
  const directTransition = normalize(transitionNames(base).join(" ")).includes(
    normalize(candidate.title),
  );
  if (directTransition) return "Chuyển nghề gần";
  if (score >= 12) return "Rất gần về kỹ năng";
  if (base.field === candidate.field) return "Cùng lĩnh vực";
  if (countCommon(base.skills, candidate.skills) >= 2) return "Cùng nhóm kỹ năng";
  return "Có dữ liệu giao nhau";
}

function scoreLabel(score: number) {
  if (score >= 14) return "Rất gần";
  if (score >= 10) return "Gần nhau";
  if (score >= 6) return "Nên xem tiếp";
  return "Liên quan";
}

export function getRelatedComparePairs({
  careers,
  left,
  right,
  limit = 6,
}: {
  careers: CareerCompareItem[];
  left: CareerCompareItem;
  right: CareerCompareItem;
  limit?: number;
}): RelatedComparePair[] {
  const candidates: RelatedComparePair[] = [];

  function add(base: CareerCompareItem, other: CareerCompareItem) {
    const scored = careers
      .filter((career) => career.slug !== base.slug && career.slug !== other.slug)
      .map((career) => ({ career, score: scoreCandidate(base, career) }))
      .filter((item) => item.score > 0)
      .sort(
        (a, b) =>
          b.score - a.score || a.career.title.localeCompare(b.career.title, "vi"),
      )
      .slice(0, 4);

    scored.forEach(({ career, score }) => {
      candidates.push({
        title: `${base.title} vs ${career.title}`,
        href: makeCompareUrl(base.slug, career.slug),
        leftSlug: base.slug,
        rightSlug: career.slug,
        reason: reasonFor(base, career, score),
        scoreLabel: scoreLabel(score),
      });
    });
  }

  add(left, right);
  add(right, left);

  const seen = new Set<string>();
  return candidates
    .filter((pair) => {
      const key = [pair.leftSlug, pair.rightSlug].sort().join("::");
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit);
}
