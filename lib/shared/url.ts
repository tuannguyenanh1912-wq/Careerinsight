export function removeTrailingSlash(value: string): string {
  if (value === "/") return value;
  return value.replace(/\/+$/, "");
}

export function ensureLeadingSlash(value: string): string {
  if (!value) return "/";
  return value.startsWith("/") ? value : `/${value}`;
}

export function normalizeInternalPath(value: string): string {
  const match = value.match(/^([^?#]*)(.*)$/u);
  const pathname = match?.[1] || "/";
  const suffix = match?.[2] || "";

  return `${removeTrailingSlash(
    ensureLeadingSlash(pathname),
  )}${suffix}`;
}

export function joinInternalPath(
  ...segments: ReadonlyArray<string | null | undefined>
): string {
  const cleaned = segments
    .filter((segment): segment is string => Boolean(segment))
    .map((segment) => segment.replace(/^\/+|\/+$/g, ""))
    .filter(Boolean);

  return normalizeInternalPath(`/${cleaned.join("/")}`);
}
