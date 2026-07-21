export function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function stripVietnameseDiacritics(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

export function normalizeSearchText(value: string): string {
  return normalizeWhitespace(
    stripVietnameseDiacritics(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " "),
  );
}

export function splitAndClean(
  value: string,
  separator: string | RegExp,
): string[] {
  return value
    .split(separator)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function safeText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}
