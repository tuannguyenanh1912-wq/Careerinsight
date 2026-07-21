export function compact<T>(
  values: ReadonlyArray<T | null | undefined | false>,
): T[] {
  return values.filter(
    (value): value is T =>
      value !== null && value !== undefined && value !== false,
  );
}

export function unique<T>(values: ReadonlyArray<T>): T[] {
  return Array.from(new Set(values));
}

export function uniqueBy<T>(
  values: ReadonlyArray<T>,
  getKey: (value: T) => string,
): T[] {
  const seen = new Set<string>();

  return values.filter((value) => {
    const key = getKey(value);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function ensureArray<T>(
  value: T | ReadonlyArray<T> | null | undefined,
): T[] {
  if (value === null || value === undefined) return [];
  return Array.isArray(value) ? [...value] : [value as T];
}
