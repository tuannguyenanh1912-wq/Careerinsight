import "server-only";

import { listCareerSlugs, loadStaticHiringCareer } from "./static-loader";
import { getHiringPlanCanonical } from "./seo";

export function getStaticHiringPlanSitemapEntries() {
  return listCareerSlugs()
    .map((slug) => loadStaticHiringCareer(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item?.indexable))
    .map((item) => ({
      url: getHiringPlanCanonical(item.profile.slug),
      lastModified:
        item.careerKnowledge?.reviewedAt ?? new Date().toISOString().slice(0, 10),
      changeFrequency: "monthly" as const,
      priority: 0.72,
    }));
}
