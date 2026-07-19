import { SITE_URL } from "@/lib/seo/constants";
import { guides } from "./registry";
import { getGuidePath } from "./urls";

export function getGuideSitemapEntries() {
  return guides.map((guide) => ({
    url: `${SITE_URL}${getGuidePath(guide)}`,
    lastModified: guide.updatedAt,
    changeFrequency: "monthly" as const,
    priority: guide.featured ? 0.8 : 0.7,
  }));
}
