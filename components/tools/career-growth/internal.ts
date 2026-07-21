import type { CareerPathItem } from "./types";

export type PickerKey = "field" | "career" | "current" | "target";

type CareerPathItemWithYears = CareerPathItem & {
  years?: string;
};

export function getItemYears(item?: CareerPathItem) {
  return typeof (item as CareerPathItemWithYears | undefined)?.years === "string"
    ? (item as CareerPathItemWithYears).years?.trim() || ""
    : "";
}

export const pickerTitles: Record<PickerKey, string> = {
  field: "Chọn lĩnh vực",
  career: "Chọn nghề",
  current: "Chọn vị trí hiện tại",
  target: "Chọn vị trí mong muốn",
};

const UNKNOWN_TIME = "Đang cập nhật";

export function getStepTime(item?: CareerPathItem) {
  const years = getItemYears(item);
  return years || UNKNOWN_TIME;
}

export function parseYearRange(text?: string) {
  const raw = typeof text === "string" ? text.trim() : "";
  if (!raw || raw === UNKNOWN_TIME) return null;

  const numbers = raw.match(/\d+/g)?.map(Number) ?? [];
  if (numbers.length >= 2) return [numbers[0], numbers[1]] as const;
  if (numbers.length === 1) return [numbers[0], numbers[0]] as const;

  return null;
}

export function getTotalTime(items: CareerPathItem[]) {
  let min = 0;
  let max = 0;

  for (const item of items) {
    const range = parseYearRange(getItemYears(item));
    if (!range) return UNKNOWN_TIME;
    min += range[0];
    max += range[1];
  }

  if (items.length === 0) return UNKNOWN_TIME;
  return min === max ? `${min} năm` : `${min}–${max} năm`;
}

export function formatIncome(value?: string) {
  const raw = typeof value === "string" ? value.trim() : "";
  if (!raw) return "Đang cập nhật";

  const match = raw.match(
    /(?:\d+(?:[.,]\d+)?\s*[–-]\s*)?\d+(?:[.,]\d+)?\+?\s*triệu\/tháng/i
  );

  return match ? match[0].replace(/\s+/g, " ").trim() : raw;
}

export function normalizeList(items?: string[] | string) {
  const normalized = Array.isArray(items) ? items : items ? [items] : [];
  return normalized.map((item) => String(item).trim()).filter(Boolean);
}

