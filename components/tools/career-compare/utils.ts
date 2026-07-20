import type { CareerCompareItem } from "@/lib/career-compare-data";

export function buildCareerLinkMap(careers: CareerCompareItem[]) {
  const map = new Map<string, string>();

  careers.forEach((career) => {
    const variants = [
      career.title,
      career.title.replace(/\s*\([^)]*\)\s*/g, " ").trim(),
      career.slug.replace(/-/g, " "),
    ];

    variants.forEach((variant) => {
      const key = normalizeForView(variant);
      if (key && !map.has(key)) map.set(key, career.url);
    });
  });

  return map;
}

export function pathParts(path: string) {
  return String(path || "")
    .split("→")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function transitionParts(transitions: string) {
  return String(transitions || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function normalizeForView(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
