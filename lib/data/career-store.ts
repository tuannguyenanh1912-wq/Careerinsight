import "server-only";

import fs from "node:fs";
import path from "node:path";

import type { Career } from "@/types/career";

export type CareerData = Career & {
  slug: string;
  kicker?: string;
  postTitle?: string;
};

export type FieldCareer = {
  slug: string;
  title: string;
  careerUrl: string;
};

export type Field = {
  name: string;
  slug: string;
  url: string;
  count: number;
  careers: FieldCareer[];
};

const DATA_DIR = path.join(process.cwd(), "data");
const CAREERS_DIR = path.join(DATA_DIR, "careers");
const FIELDS_PATH = path.join(DATA_DIR, "fields.json");

class CareerStore {
  private fieldsCache: Field[] | null = null;
  private fieldBySlugCache: Map<string, Field> | null = null;
  private fieldByCareerSlugCache: Map<string, Field> | null = null;
  private careerCache = new Map<string, CareerData | null>();
  private allCareersCache: CareerData[] | null = null;

  getAllFields(): Field[] {
    this.ensureFieldIndexes();
    return this.fieldsCache ?? [];
  }

  getFieldBySlug(slug: string): Field | null {
    this.ensureFieldIndexes();
    return this.fieldBySlugCache?.get(slug) ?? null;
  }

  getCareerField(slug: string): Field | null {
    this.ensureFieldIndexes();
    return this.fieldByCareerSlugCache?.get(slug) ?? null;
  }

  getAllCareerSlugs(): string[] {
    this.ensureFieldIndexes();
    return [...(this.fieldByCareerSlugCache?.keys() ?? [])];
  }

  getCareerBySlug(slug: string): CareerData | null {
    if (this.careerCache.has(slug)) {
      return this.careerCache.get(slug) ?? null;
    }

    const field = this.getCareerField(slug);

    if (!field) {
      this.careerCache.set(slug, null);
      return null;
    }

    const filePath = path.join(
      CAREERS_DIR,
      field.slug,
      `${slug}.json`,
    );

    if (!fs.existsSync(filePath)) {
      this.careerCache.set(slug, null);
      return null;
    }

    const raw = fs.readFileSync(filePath, "utf8");
    const career = JSON.parse(raw) as Career;
    const result = this.withDefaults(career, slug, field);

    this.careerCache.set(slug, result);

    return result;
  }

  getAllCareers(): CareerData[] {
    if (this.allCareersCache) {
      return this.allCareersCache;
    }

    this.allCareersCache = this.getAllCareerSlugs()
      .map((slug) => this.getCareerBySlug(slug))
      .filter(
        (career): career is CareerData =>
          career !== null,
      );

    return this.allCareersCache;
  }

  private ensureFieldIndexes(): void {
    if (
      this.fieldsCache &&
      this.fieldBySlugCache &&
      this.fieldByCareerSlugCache
    ) {
      return;
    }

    const fields = this.readFields();

    const fieldBySlug = new Map<string, Field>();
    const fieldByCareerSlug = new Map<string, Field>();

    for (const field of fields) {
      fieldBySlug.set(field.slug, field);

      for (const career of field.careers) {
        fieldByCareerSlug.set(career.slug, field);
      }
    }

    this.fieldsCache = fields;
    this.fieldBySlugCache = fieldBySlug;
    this.fieldByCareerSlugCache = fieldByCareerSlug;
  }

  private readFields(): Field[] {
    if (!fs.existsSync(FIELDS_PATH)) {
      return [];
    }

    const raw = fs.readFileSync(FIELDS_PATH, "utf8");

    return JSON.parse(raw) as Field[];
  }

  private withDefaults(
    career: Career,
    slug: string,
    field?: Field,
  ): CareerData {
    return {
      ...career,
      slug,
      context: career.context || {
        field: field?.name || "",
        fieldUrl:
          field?.url ||
          (field ? `/linh-vuc/${field.slug}` : ""),
        type: "Hồ sơ nghề nghiệp",
      },
      planUrl:
        career.planUrl ||
        "/cong-cu/ke-hoach-thang-tien",
      compareUrl:
        career.compareUrl ||
        "/cong-cu/so-sanh-nghe",
      metrics: career.metrics || [],
      profile: career.profile || [],
      path: career.path || [],
      jobs: career.jobs || [],
      skills: career.skills || [],
      tools: career.tools || [],
      ai: career.ai || [],
      transitions: career.transitions || [],
      forecast: career.forecast || [],
      market: career.market || [],
      mistakes: career.mistakes || [],
      faq: career.faq || [],
      schools: career.schools || [],
      career_life: career.career_life || [],
    };
  }
}

export const careerStore = new CareerStore();