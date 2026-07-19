import type { ComparePair } from "@/lib/career-compare-data";

export type CompareSplit = {
  common: string[];
  leftOnly: string[];
  rightOnly: string[];
};

export type MetricComparison = {
  key: "stability" | "income" | "pressure" | "ai";
  label: string;
  leftValue: string;
  rightValue: string;
  leftScore: number | null;
  rightScore: number | null;
  winner: "left" | "right" | "equal" | "unknown";
};

export type SimilarityBreakdownItem = {
  key:
    | "field"
    | "skills"
    | "tools"
    | "roadmap"
    | "transitions"
    | "ai"
    | "environment"
    | "profile";
  label: string;
  score: number;
  weight: number;
};

export type CareerComparison = {
  similarity: number;
  similarityLevel: string;
  confidence: "Cao" | "Trung bình" | "Thấp";
  evidenceCount: number;
  breakdown: SimilarityBreakdownItem[];
  commonHighlights: string[];
  differenceHighlights: string[];
  chooseLeft: string[];
  chooseRight: string[];
  advice: string;
  metrics: MetricComparison[];
  tags: CompareSplit;
  roadmap: CompareSplit;
  skills: CompareSplit;
  tools: CompareSplit;
  transitions: CompareSplit;
  ai: CompareSplit;
  forecast: {
    left: ComparePair[];
    right: ComparePair[];
  };
  environment: {
    common: string[];
    left: Record<string, string[]>;
    right: Record<string, string[]>;
  };
};
