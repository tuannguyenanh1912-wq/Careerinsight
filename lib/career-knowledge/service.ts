import fields from "@/data/fields.json";
import { getCareerKnowledgeOverride, getFieldKnowledge } from "./loader";
import { resolveCareerKnowledge } from "./builder";
import type { ResolvedCareerKnowledge } from "@/types/career-knowledge";

type FieldIndex = Array<{
  slug: string;
  name: string;
  careers: Array<{ slug: string; title: string }>;
}>;

export function getResolvedCareerKnowledge(
  careerSlug: string,
): ResolvedCareerKnowledge | null {
  const field = (fields as FieldIndex).find((item) =>
    item.careers.some((career) => career.slug === careerSlug),
  );
  if (!field) return null;

  const career = field.careers.find((item) => item.slug === careerSlug);
  if (!career) return null;

  const fieldKnowledge = getFieldKnowledge(field.slug);
  if (!fieldKnowledge) return null;

  return resolveCareerKnowledge({
    careerSlug,
    careerTitle: career.title,
    field: fieldKnowledge,
    override: getCareerKnowledgeOverride(careerSlug),
  });
}
