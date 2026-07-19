import { STORAGE_KEY } from "./constants";
import type { CareerChangeFormState, SavedCareerChangePlan } from "./types";

const ALLOWED_PARAMS = ["from", "to", "exp", "buffer", "reason", "hours", "months", "start"] as const;

export function parsePlanFromUrl(catalogSlugs: Set<string>): Partial<CareerChangeFormState> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const output: Partial<CareerChangeFormState> = {};
  const from = params.get("from") ?? "";
  const to = params.get("to") ?? "";
  const hours = Number(params.get("hours"));
  const months = Number(params.get("months"));

  if (catalogSlugs.has(from)) output.currentJob = from;
  if (catalogSlugs.has(to)) output.targetJob = to;
  if (params.get("exp")) output.experience = params.get("exp") as CareerChangeFormState["experience"];
  if (params.get("buffer")) output.buffer = params.get("buffer") as CareerChangeFormState["buffer"];
  if (params.get("reason")) output.reason = params.get("reason") as CareerChangeFormState["reason"];
  if (Number.isFinite(hours) && hours >= 2 && hours <= 60) output.weeklyHours = hours;
  if ([3, 6, 9, 12, 18, 24].includes(months)) output.deadlineMonths = months as CareerChangeFormState["deadlineMonths"];
  if (params.get("start")) output.startDate = params.get("start") as string;
  return output;
}

export function updatePlanUrl(form: CareerChangeFormState): void {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  ALLOWED_PARAMS.forEach((name) => url.searchParams.delete(name));
  if (form.currentJob) url.searchParams.set("from", form.currentJob);
  if (form.targetJob) url.searchParams.set("to", form.targetJob);
  if (form.experience) url.searchParams.set("exp", form.experience);
  if (form.buffer) url.searchParams.set("buffer", form.buffer);
  if (form.reason) url.searchParams.set("reason", form.reason);
  url.searchParams.set("hours", String(form.weeklyHours));
  url.searchParams.set("months", String(form.deadlineMonths));
  if (form.startDate) url.searchParams.set("start", form.startDate);
  window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
}

export function loadSavedPlan(): SavedCareerChangePlan | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedCareerChangePlan;
    return parsed.version === 1 ? parsed : null;
  } catch {
    return null;
  }
}

export function savePlan(value: SavedCareerChangePlan): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
}

export function clearSavedPlan(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.history.replaceState({}, "", window.location.pathname);
}
