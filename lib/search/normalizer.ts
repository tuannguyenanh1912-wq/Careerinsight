const MULTI_SPACE = /\s+/g;
const NON_SEARCH_CHARACTERS = /[^a-z0-9\s+#.-]/g;

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(NON_SEARCH_CHARACTERS, " ")
    .replace(MULTI_SPACE, " ")
    .trim();
}

export function getSearchTokens(value: string): string[] {
  return [...new Set(normalizeSearchText(value).split(" ").filter(Boolean))];
}
