import { getAllCareerGrowthSlugs } from "@/lib/career-growth/loader";
import { getIndexableJobPlanSlugs } from "@/lib/job-plan/loader";

const SITE_URL = "https://careerinsight.vn";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  const lastModified = new Date().toISOString();
  const [growthSlugs, jobPlanSlugs] = await Promise.all([
    getAllCareerGrowthSlugs(),
    Promise.resolve(getIndexableJobPlanSlugs()),
  ]);

  const staticToolUrls = [
    {
      url: `${SITE_URL}/cong-cu/dinh-huong-nghe-nghiep`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/cong-cu/ke-hoach-thang-tien`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/cong-cu/so-sanh-nghe`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/cong-cu/ke-hoach-xin-viec`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const growthUrls = growthSlugs.map((slug) => ({
    url: `${SITE_URL}/cong-cu/ke-hoach-thang-tien/${slug}`,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const jobPlanUrls = jobPlanSlugs.map((slug) => ({
    url: `${SITE_URL}/cong-cu/ke-hoach-xin-viec/${slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const urls = [...staticToolUrls, ...growthUrls, ...jobPlanUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (item) => `  <url>
    <loc>${escapeXml(item.url)}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>${item.changeFrequency}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400",
    },
  });
}
