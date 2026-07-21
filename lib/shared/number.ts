export function clamp(
  value: number,
  min: number,
  max: number,
): number {
  if (min > max) {
    throw new RangeError("min must be less than or equal to max");
  }

  return Math.min(max, Math.max(min, value));
}

export function clamp01(value: number): number {
  return clamp(value, 0, 1);
}

export function roundTo(
  value: number,
  decimals = 0,
): number {
  if (!Number.isInteger(decimals) || decimals < 0) {
    throw new RangeError("decimals must be a non-negative integer");
  }

  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}
