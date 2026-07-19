export type SearchItemType = "career" | "field" | "guide" | "tool";

export type SearchItem = {
  id: string;
  type: SearchItemType;
  title: string;
  url: string;
  description: string;
  eyebrow: string;
  keywords: string[];
};

export type SearchResult = SearchItem & {
  score: number;
};

export type SearchGroup = {
  type: SearchItemType;
  label: string;
  results: SearchResult[];
};
