import type {
  Career,
  CareerMetric,
  CareerTransition,
  LinkedText,
} from "@/types/career";

export type NormalizedCareerMetric = {
  label: string;
  value: string;
};

export type NormalizedCareerTransition = {
  title: string;
  url: string;
  desc: string;
};

export type NormalizedCareerForTool = {
  slug: string;
  title: string;
  lead: string;
  field: string;
  fieldUrl: string;
  metrics: NormalizedCareerMetric[];
  positions: string;
  roadmap: string[];
  skills: string[];
  tools: string[];
  ai: [string, string, string][];
  forecast: [string, string][];
  transitions: NormalizedCareerTransition[];
  careerLife: string[];
  mistakes: string[];
  url: string;
};

export type CareerFallback = {
  slug?: string;
  url?: string;
  field?: string;
  fieldUrl?: string;
};

export function normalizeCareerForTool(
  career: Career,
  fallback: CareerFallback = {}
): NormalizedCareerForTool {
  const slug = fallback.slug || slugify(career.title);

  return {
    slug,
    title: career.title,
    lead: career.lead || career.conclusion || "Đang cập nhật.",
    field: career.context?.field || fallback.field || "",
    fieldUrl: normalizeUrl(career.context?.fieldUrl || fallback.fieldUrl || ""),
    metrics: normalizeMetrics(career.metrics),
    positions: normalizePositions(career.jobs),
    roadmap: normalizeRoadmap(career.path),
    skills: normalizeSkills(career.skills),
    tools: normalizeTools(career.tools),
    ai: career.ai || [],
    forecast: career.forecast || [],
    transitions: normalizeTransitions(career.transitions),
    careerLife: normalizeCareerLife(career.career_life),
    mistakes: normalizeLinkedTextList(career.mistakes),
    url: normalizeUrl(fallback.url || `/nghe-nghiep/${slug}`),
  };
}

export function getMetricValue(
  career: NormalizedCareerForTool,
  keyword: string
): string {
  const normalizedKeyword = normalizeText(keyword);

  return (
    career.metrics.find((metric) =>
      normalizeText(metric.label).includes(normalizedKeyword)
    )?.value || "Đang cập nhật"
  );
}

export function getStabilityValue(career: NormalizedCareerForTool): string {
  return getMetricValue(career, "ổn định");
}

export function getIncomeValue(career: NormalizedCareerForTool): string {
  return getMetricValue(career, "thu nhập");
}

export function getPressureValue(career: NormalizedCareerForTool): string {
  return getMetricValue(career, "áp lực");
}

export function getAiImpactValue(career: NormalizedCareerForTool): string {
  return getMetricValue(career, "ai");
}

function normalizeMetrics(metrics?: CareerMetric[]): NormalizedCareerMetric[] {
  return (metrics || [])
    .map((item) => ({
      label: item.label || "",
      value: item.value || "",
    }))
    .filter((item) => item.label || item.value);
}

function normalizePositions(jobs?: Career["jobs"]): string {
  return (jobs || [])
    .map((job) => job.title)
    .filter(Boolean)
    .join(", ");
}

function normalizeRoadmap(path?: Career["path"]): string[] {
  return (path || []).map((item) => item.title).filter(Boolean);
}

function normalizeSkills(skills?: Career["skills"]): string[] {
  return (skills || [])
    .map((item) => {
      if (Array.isArray(item)) return item[0] || "";
      return item.name || item.text || item.title || "";
    })
    .filter(Boolean);
}

function normalizeTools(tools?: Career["tools"]): string[] {
  const output: string[] = [];

  (tools || []).forEach((group) => {
    if (Array.isArray(group)) {
      output.push(...group.filter(Boolean));
      return;
    }

    (group.items || []).forEach((item) => {
      const text = linkedTextToText(item);
      if (text) output.push(text);
    });
  });

  return output;
}

function normalizeTransitions(
  transitions?: CareerTransition[]
): NormalizedCareerTransition[] {
  return (transitions || [])
    .map((item) => {
      if (Array.isArray(item)) {
        return {
          title: item[0] || "",
          url: normalizeUrl(item[1] || ""),
          desc: item[2] || "",
        };
      }

      return {
        title: item.title || "",
        url: normalizeUrl(item.url || ""),
        desc: item.desc || "",
      };
    })
    .filter((item) => item.title);
}

function normalizeCareerLife(life?: Career["career_life"]): string[] {
  return (life || []).flatMap((section) =>
    (section.items || [])
      .map((item) => {
        const text = linkedTextToText(item);
        return text ? `${section.title}: ${text}` : "";
      })
      .filter(Boolean)
  );
}

function normalizeLinkedTextList(items?: LinkedText[]): string[] {
  return (items || []).map(linkedTextToText).filter(Boolean);
}

function linkedTextToText(item: LinkedText): string {
  if (typeof item === "string") return item;
  return item.text || item.title || item.name || "";
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function normalizeUrl(url: string): string {
  if (!url) return "";
  if (url === "/") return url;
  return url.replace(/\/+$/, "");
}

function slugify(value: string): string {
  return normalizeText(value)
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
