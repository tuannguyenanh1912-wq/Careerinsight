import type {
  CareerKnowledgeFieldPack,
  CareerKnowledgeOverride,
  EvidenceKnowledge,
  ResolvedCareerKnowledge,
} from "@/types/career-knowledge";

function defaultEvidence(
  field: CareerKnowledgeFieldPack,
): EvidenceKnowledge[] {
  return field.evidencePrinciples.map((principle, index) => ({
    title: `Bằng chứng ${index + 1}`,
    whyItMatters: principle,
    strongExample: "Nêu rõ bối cảnh, vai trò cá nhân, hành động và kết quả.",
    weakExample: "Chỉ mô tả chung mà không có đầu ra hoặc kết quả.",
  }));
}

export function resolveCareerKnowledge({
  careerSlug,
  careerTitle,
  field,
  override,
}: {
  careerSlug: string;
  careerTitle: string;
  field: CareerKnowledgeFieldPack;
  override?: CareerKnowledgeOverride | null;
}): ResolvedCareerKnowledge {
  if (override && override.fieldSlug !== field.fieldSlug) {
    throw new Error(
      `Career knowledge ${careerSlug} không khớp field ${field.fieldSlug}`,
    );
  }

  return {
    version: 1,
    careerSlug,
    careerTitle,
    fieldSlug: field.fieldSlug,
    fieldName: field.fieldName,
    status: override?.status ?? field.status,
    positioning:
      override?.positioning ??
      `${careerTitle} thuộc lĩnh vực ${field.fieldName} và yêu cầu ứng viên chứng minh năng lực bằng kết quả thực tế.`,
    employerMindset: field.employerMindset,
    employerExpectations:
      override?.employerExpectations ?? field.hiringSignals,
    fitSignals: override?.fitSignals ?? field.fitSignals,
    avoidSignals: override?.avoidSignals ?? field.avoidSignals,
    keySkills: override?.keySkills ?? field.coreSkills,
    evidence: override?.evidence ?? defaultEvidence(field),
    interview: override?.interview ?? field.interviewThemes,
    commonFailures: override?.commonFailures ?? field.commonFailures,
    portfolioGuidance: {
      ...field.portfolioGuidance,
      ...override?.portfolioGuidance,
    },
    certificateGuidance: {
      ...field.certificateGuidance,
      ...override?.certificateGuidance,
    },
    englishGuidance: {
      ...field.englishGuidance,
      ...override?.englishGuidance,
    },
    networkingGuidance: {
      ...field.networkingGuidance,
      ...override?.networkingGuidance,
    },
    aiGuidance: {
      ...field.aiGuidance,
      ...override?.aiGuidance,
      preparation:
        override?.aiGuidance?.preparation ??
        field.aiGuidance.preparation,
    },
    careerSwitchGuidance:
      override?.careerSwitchGuidance ?? field.careerSwitchGuidance,
    first90DaysFocus:
      override?.first90DaysFocus ?? field.first90DaysFocus,
    sourceNotes: [
      ...field.sourceNotes,
      ...(override?.sourceNotes ?? []),
    ],
    reviewedAt: override?.reviewedAt ?? field.reviewedAt,
  };
}
