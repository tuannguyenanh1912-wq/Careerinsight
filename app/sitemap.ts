import type { MetadataRoute } from "next";

const SITE_URL = "https://careerinsight.vn";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${SITE_URL}/sitemaps/pages.xml`,
      lastModified,
    },
    {
      url: `${SITE_URL}/sitemaps/careers.xml`,
      lastModified,
    },
    {
      url: `${SITE_URL}/sitemaps/fields.xml`,
      lastModified,
    },
    {
      url: `${SITE_URL}/sitemaps/tools.xml`,
      lastModified,
    },
    {
      url: `${SITE_URL}/sitemaps/compare.xml`,
      lastModified,
    },
    {
      url: `${SITE_URL}/sitemaps/guides.xml`,
      lastModified,
    },
    {
      url: `${SITE_URL}/sitemaps/career-insights.xml`,
      lastModified,
    },
  ];
}