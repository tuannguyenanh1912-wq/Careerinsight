import "server-only";

import { getSearchCatalog } from "./catalog";
import { getSearchTokens, normalizeSearchText } from "./normalizer";
import type { SearchGroup, SearchItem, SearchItemType, SearchResult } from "./types";

const GROUP_LABELS: Record<SearchItemType, string> = {
  career: "Nghề nghiệp",
  field: "Lĩnh vực",
  guide: "Hướng dẫn",
  tool: "Công cụ",
};

const TYPE_BOOST: Record<SearchItemType, number> = {
  career: 10,
  field: 6,
  guide: 4,
  tool: 3,
};

function scoreSearchItem(item: SearchItem, query: string, tokens: string[]): number {
  const title = normalizeSearchText(item.title);
  const eyebrow = normalizeSearchText(item.eyebrow);
  const description = normalizeSearchText(item.description);
  const keywords = normalizeSearchText(item.keywords.join(" "));

  let score = TYPE_BOOST[item.type];

  if (title === query) score += 180;
  else if (title.startsWith(query)) score += 110;
  else if (title.includes(query)) score += 80;

  if (eyebrow.includes(query)) score += 24;
  if (keywords.includes(query)) score += 34;
  if (description.includes(query)) score += 18;

  for (const token of tokens) {
    if (title === token) score += 48;
    else if (title.startsWith(token)) score += 28;
    else if (title.includes(token)) score += 20;

    if (eyebrow.includes(token)) score += 8;
    if (keywords.includes(token)) score += 11;
    if (description.includes(token)) score += 5;
  }

  const matchedTokens = tokens.filter(
    (token) =>
      title.includes(token) ||
      eyebrow.includes(token) ||
      keywords.includes(token) ||
      description.includes(token),
  ).length;

  if (tokens.length > 1 && matchedTokens === tokens.length) score += 36;
  if (matchedTokens === 0) return 0;

  return score;
}

export function searchSite(rawQuery: string, limitPerGroup = 8): SearchGroup[] {
  const query = normalizeSearchText(rawQuery);
  const tokens = getSearchTokens(rawQuery);

  if (!query || tokens.length === 0) return [];

  const results = getSearchCatalog()
    .map<SearchResult | null>((item) => {
      const score = scoreSearchItem(item, query, tokens);
      return score > 0 ? { ...item, score } : null;
    })
    .filter((item): item is SearchResult => item !== null)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, "vi"));

  const order: SearchItemType[] = ["career", "field", "guide", "tool"];

  return order
    .map((type) => ({
      type,
      label: GROUP_LABELS[type],
      results: results.filter((result) => result.type === type).slice(0, limitPerGroup),
    }))
    .filter((group) => group.results.length > 0);
}
