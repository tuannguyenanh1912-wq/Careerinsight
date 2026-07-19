export function uniqueText(values: Array<string | undefined | null>): string[] {
  const seen = new Set<string>();
  const output: string[] = [];
  for (const raw of values) {
    const value = raw?.trim();
    if (!value) continue;
    const key = value.toLocaleLowerCase("vi");
    if (seen.has(key)) continue;
    seen.add(key);
    output.push(value);
  }
  return output;
}

export function normalizeForMatch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function intersectText(left: string[], right: string[]): string[] {
  const rightKeys = new Set(right.map(normalizeForMatch));
  return uniqueText(left.filter((item) => rightKeys.has(normalizeForMatch(item))));
}

export function differenceText(target: string[], current: string[]): string[] {
  const currentKeys = new Set(current.map(normalizeForMatch));
  return uniqueText(target.filter((item) => !currentKeys.has(normalizeForMatch(item))));
}
