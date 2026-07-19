import { normalizeCareerTerm } from "./normalize";

export function intersectCareerTerms(left: string[], right: string[]): string[] {
  const rightSet = new Set(right.map(normalizeCareerTerm));
  return left.filter((item) => rightSet.has(normalizeCareerTerm(item)));
}

export function differenceCareerTerms(left: string[], right: string[]): string[] {
  const rightSet = new Set(right.map(normalizeCareerTerm));
  return left.filter((item) => !rightSet.has(normalizeCareerTerm(item)));
}
