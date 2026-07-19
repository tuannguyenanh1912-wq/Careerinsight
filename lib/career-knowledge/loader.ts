import { FIELD_KNOWLEDGE_MAP } from "@/data/career-knowledge/fields";
import { CAREER_KNOWLEDGE_MAP } from "@/data/career-knowledge/careers";
import type {
  CareerKnowledgeFieldPack,
  CareerKnowledgeOverride,
} from "@/types/career-knowledge";

export function getFieldKnowledge(
  fieldSlug: string,
): CareerKnowledgeFieldPack | null {
  return FIELD_KNOWLEDGE_MAP[fieldSlug] ?? null;
}

export function getCareerKnowledgeOverride(
  careerSlug: string,
): CareerKnowledgeOverride | null {
  return CAREER_KNOWLEDGE_MAP[careerSlug] ?? null;
}

export function getFieldKnowledgeSlugs(): string[] {
  return Object.keys(FIELD_KNOWLEDGE_MAP);
}

export function getCareerKnowledgeOverrideSlugs(): string[] {
  return Object.keys(CAREER_KNOWLEDGE_MAP);
}


export function getReadyCareerKnowledgeSlugs(): string[] {
  return Object.values(CAREER_KNOWLEDGE_MAP)
    .filter((item) => item.status === "ready")
    .map((item) => item.careerSlug);
}

export function getReviewCareerKnowledgeSlugs(): string[] {
  return Object.values(CAREER_KNOWLEDGE_MAP)
    .filter((item) => item.status === "review")
    .map((item) => item.careerSlug);
}

export function getAllCareerKnowledgeOverrides(): CareerKnowledgeOverride[] {
  return Object.values(CAREER_KNOWLEDGE_MAP);
}
