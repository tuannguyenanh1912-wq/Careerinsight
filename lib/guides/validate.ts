import type { GuideData } from "./types";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateGuide(guide: GuideData): string[] {
  const errors: string[] = [];

  if (!SLUG_PATTERN.test(guide.slug)) errors.push(`Slug không hợp lệ: ${guide.slug}`);
  if (!guide.title.trim()) errors.push("Thiếu title");
  if (!guide.description.trim()) errors.push("Thiếu description");
  if (!guide.summary.trim()) errors.push("Thiếu summary");
  if (!guide.seo.title.trim()) errors.push("Thiếu seo.title");
  if (!guide.seo.description.trim()) errors.push("Thiếu seo.description");
  if (!guide.faqs.length) errors.push("Guide chưa có FAQ hiển thị");
  if (guide.readingMinutes < 1) errors.push("readingMinutes phải lớn hơn 0");

  return errors;
}

export function assertValidGuides(guides: readonly GuideData[]): void {
  const seen = new Set<string>();
  const allErrors: string[] = [];

  for (const guide of guides) {
    const key = `${guide.hubSlug}/${guide.slug}`;
    if (seen.has(key)) allErrors.push(`Trùng guide: ${key}`);
    seen.add(key);
    allErrors.push(...validateGuide(guide).map((error) => `${key}: ${error}`));
  }

  if (allErrors.length) {
    throw new Error(`Guide validation failed:\n${allErrors.join("\n")}`);
  }
}
