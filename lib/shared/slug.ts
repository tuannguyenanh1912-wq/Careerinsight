import {
  normalizeWhitespace,
  stripVietnameseDiacritics,
} from "./string";

export function slugify(value: string): string {
  return normalizeWhitespace(stripVietnameseDiacritics(value))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isValidSlug(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(value);
}
