import type {
  CompanyContext,
  FieldOption,
  HiringLevel,
  HiringPain,
} from "@/types/hiring-plan";

const LEVELS = new Set<HiringLevel>(["intern", "junior", "mid", "senior", "lead"]);
const COMPANIES = new Set<CompanyContext>(["startup", "sme", "corporate", "factory", "agency"]);
const PAINS = new Set<HiringPain>(["jd", "source", "screen", "interview", "offer"]);

export function isHiringLevel(value: string): value is HiringLevel {
  return LEVELS.has(value as HiringLevel);
}

export function isCompanyContext(value: string): value is CompanyContext {
  return COMPANIES.has(value as CompanyContext);
}

export function isHiringPain(value: string): value is HiringPain {
  return PAINS.has(value as HiringPain);
}

export function hasValidCareerLinks(field: FieldOption): boolean {
  return Boolean(
    field.slug &&
      field.url.startsWith("/linh-vuc/") &&
      field.careers.every(
        (career) =>
          Boolean(career.slug) &&
          Boolean(career.title) &&
          career.careerUrl.startsWith("/nghe-nghiep/"),
      ),
  );
}
