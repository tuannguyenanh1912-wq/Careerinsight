import "server-only";

import { unstable_cache } from "next/cache";
import { getCareerCompareData, type CareerCompareItem } from "@/lib/career-compare-data";
import { getRelatedComparePairs } from "@/lib/career-compare-related";
import { makeCompareUrl, resolveCompareSlug } from "@/lib/career-compare-routing";
import { buildCareerComparison } from "@/lib/server/career-similarity";
import { decideCompareSeo } from "@/lib/career-compare-seo-tier";

export const CAREER_COMPARE_CACHE_TAG = "career-compare";
export const CAREER_COMPARE_REVALIDATE_SECONDS = 86400;

export type CareerComparePageData = {
  careers: CareerCompareItem[];
  fields: string[];
  left: CareerCompareItem;
  right: CareerCompareItem;
  comparison: ReturnType<typeof buildCareerComparison>;
  relatedPairs: ReturnType<typeof getRelatedComparePairs>;
  canonicalPath: string;
  seoDecision: ReturnType<typeof decideCompareSeo>;
};

function getFields(careers: CareerCompareItem[]) {
  return Array.from(new Set(careers.map((career) => career.field))).sort((a, b) =>
    a.localeCompare(b, "vi"),
  );
}

function findCareerPair(leftSlug: string, rightSlug: string) {
  const careers = getCareerCompareData();
  const left = careers.find((career) => career.slug === leftSlug);
  const right = careers.find((career) => career.slug === rightSlug);

  if (!left || !right || left.slug === right.slug) return null;

  return { careers, left, right };
}

export const getCachedCareerComparisonBySlugs = unstable_cache(
  async (leftSlug: string, rightSlug: string) => {
    const pair = findCareerPair(leftSlug, rightSlug);
    if (!pair) return null;

    return buildCareerComparison(pair.left, pair.right);
  },
  ["career-compare-comparison-v1"],
  {
    revalidate: CAREER_COMPARE_REVALIDATE_SECONDS,
    tags: [CAREER_COMPARE_CACHE_TAG],
  },
);

export const getCachedCareerComparePageData = unstable_cache(
  async (slug: string): Promise<CareerComparePageData | null> => {
    const careers = getCareerCompareData();
    const pair = resolveCompareSlug(slug, careers);
    if (!pair) return null;

    const resolved = findCareerPair(pair.leftSlug, pair.rightSlug);
    if (!resolved) return null;

    const { left, right } = resolved;
    const comparison = buildCareerComparison(left, right);
    const relatedPairs = getRelatedComparePairs({
      careers,
      left,
      right,
      limit: 8,
    });
    const canonicalPath = makeCompareUrl(left.slug, right.slug);
    const seoDecision = decideCompareSeo(left, right, comparison);

    return {
      careers,
      fields: getFields(careers),
      left,
      right,
      comparison,
      relatedPairs,
      canonicalPath,
      seoDecision,
    };
  },
  ["career-compare-page-data-v1"],
  {
    revalidate: CAREER_COMPARE_REVALIDATE_SECONDS,
    tags: [CAREER_COMPARE_CACHE_TAG],
  },
);
