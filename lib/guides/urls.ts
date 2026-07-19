import type { GuideData, GuideHubSlug } from "./types";

export function getGuidePath(
  guide: Pick<GuideData, "hubSlug" | "slug">,
): string {
  return `/${guide.hubSlug}/${guide.slug}`;
}

export function getGuideUrl(
  guide: Pick<GuideData, "hubSlug" | "slug">,
  siteUrl = "https://careerinsight.vn",
): string {
  return `${siteUrl}${getGuidePath(guide)}`;
}

export function getHubPath(hubSlug: GuideHubSlug): string {
  return `/${hubSlug}`;
}
