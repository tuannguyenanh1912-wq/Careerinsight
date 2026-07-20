import "server-only";

import {
  careerStore,
  type CareerData,
  type Field,
  type FieldCareer,
} from "@/lib/data/career-store";

export type {
  CareerData,
  Field,
  FieldCareer,
};

export function getAllFields(): Field[] {
  return careerStore.getAllFields();
}

export function getAllCareerSlugs(): string[] {
  return careerStore.getAllCareerSlugs();
}

export function getFieldBySlug(slug: string): Field | null {
  return careerStore.getFieldBySlug(slug);
}

export function getCareerField(slug: string): Field | null {
  return careerStore.getCareerField(slug);
}

export function getCareerBySlug(
  slug: string,
): CareerData | null {
  return careerStore.getCareerBySlug(slug);
}

export function getAllCareers(): CareerData[] {
  return careerStore.getAllCareers();
}