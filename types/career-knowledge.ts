export type KnowledgePriority = "low" | "medium" | "high";
export type KnowledgeStatus = "draft" | "review" | "ready";

export type KnowledgeTopic = {
  key: string;
  title: string;
  summary: string;
  examples?: string[];
};

export type InterviewKnowledge = {
  question: string;
  employerIntent: string;
  preparationAdvice: string;
};

export type EvidenceKnowledge = {
  title: string;
  whyItMatters: string;
  strongExample: string;
  weakExample?: string;
};

export type CareerKnowledgeFieldPack = {
  version: 1;
  fieldSlug: string;
  fieldName: string;
  status: KnowledgeStatus;
  employerMindset: string;
  hiringSignals: string[];
  fitSignals: string[];
  avoidSignals: string[];
  coreSkills: KnowledgeTopic[];
  evidencePrinciples: string[];
  interviewThemes: InterviewKnowledge[];
  commonFailures: string[];
  portfolioGuidance: {
    priority: KnowledgePriority;
    summary: string;
    recommendedContents: string[];
  };
  certificateGuidance: {
    priority: KnowledgePriority;
    summary: string;
  };
  englishGuidance: {
    priority: KnowledgePriority;
    summary: string;
  };
  networkingGuidance: {
    priority: KnowledgePriority;
    summary: string;
  };
  aiGuidance: {
    priority: KnowledgePriority;
    impact: string;
    preparation: string[];
  };
  careerSwitchGuidance: string[];
  first90DaysFocus: string[];
  sourceNotes: string[];
  reviewedAt: string;
};

export type CareerKnowledgeOverride = {
  version: 1;
  careerSlug: string;
  careerTitle: string;
  fieldSlug: string;
  status: KnowledgeStatus;
  positioning?: string;
  employerExpectations?: string[];
  fitSignals?: string[];
  avoidSignals?: string[];
  keySkills?: KnowledgeTopic[];
  evidence?: EvidenceKnowledge[];
  interview?: InterviewKnowledge[];
  commonFailures?: string[];
  portfolioGuidance?: Partial<CareerKnowledgeFieldPack["portfolioGuidance"]>;
  certificateGuidance?: Partial<CareerKnowledgeFieldPack["certificateGuidance"]>;
  englishGuidance?: Partial<CareerKnowledgeFieldPack["englishGuidance"]>;
  networkingGuidance?: Partial<CareerKnowledgeFieldPack["networkingGuidance"]>;
  aiGuidance?: Partial<CareerKnowledgeFieldPack["aiGuidance"]>;
  careerSwitchGuidance?: string[];
  first90DaysFocus?: string[];
  sourceNotes?: string[];
  reviewedAt: string;
};

export type ResolvedCareerKnowledge = {
  version: 1;
  careerSlug: string;
  careerTitle: string;
  fieldSlug: string;
  fieldName: string;
  status: KnowledgeStatus;
  positioning: string;
  employerMindset: string;
  employerExpectations: string[];
  fitSignals: string[];
  avoidSignals: string[];
  keySkills: KnowledgeTopic[];
  evidence: EvidenceKnowledge[];
  interview: InterviewKnowledge[];
  commonFailures: string[];
  portfolioGuidance: CareerKnowledgeFieldPack["portfolioGuidance"];
  certificateGuidance: CareerKnowledgeFieldPack["certificateGuidance"];
  englishGuidance: CareerKnowledgeFieldPack["englishGuidance"];
  networkingGuidance: CareerKnowledgeFieldPack["networkingGuidance"];
  aiGuidance: CareerKnowledgeFieldPack["aiGuidance"];
  careerSwitchGuidance: string[];
  first90DaysFocus: string[];
  sourceNotes: string[];
  reviewedAt: string;
};
