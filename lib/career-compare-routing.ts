import type { CareerCompareItem } from "@/lib/career-compare-data";

export const COMPARE_BASE_PATH = "/cong-cu/so-sanh-nghe";

export function makeCompareSlug(leftSlug: string, rightSlug: string) {
  return `${leftSlug}-vs-${rightSlug}`;
}

export function makeCompareUrl(leftSlug: string, rightSlug: string) {
  return `${COMPARE_BASE_PATH}/${makeCompareSlug(leftSlug, rightSlug)}`;
}

export function resolveCompareSlug(
  slug: string,
  careers: Pick<CareerCompareItem, "slug">[],
) {
  const normalized = decodeURIComponent(slug || "").replace(/^\/+|\/+$/g, "");

  for (const left of careers) {
    const prefix = `${left.slug}-vs-`;
    if (!normalized.startsWith(prefix)) continue;

    const rightSlug = normalized.slice(prefix.length);
    const right = careers.find((career) => career.slug === rightSlug);

    if (right && right.slug !== left.slug) {
      return {
        leftSlug: left.slug,
        rightSlug: right.slug,
      };
    }
  }

  return null;
}
