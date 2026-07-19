import { getCareerCompareData } from "@/lib/career-compare-data";
import { getCompareSitemapItems } from "@/lib/career-compare-seo-tier";

const SITE_URL = "https://careerinsight.vn";

export const runtime = "nodejs";
export const revalidate = 86400;

export async function GET() {
  const items = getCompareSitemapItems(getCareerCompareData());
  const now = new Date().toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items
  .map(
    (item) => `  <url>
    <loc>${SITE_URL}${escapeXml(item.loc)}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priorityByTier(item.tier)}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}

function priorityByTier(tier: string) {
  if (tier === "A") return "0.85";
  if (tier === "B") return "0.70";
  return "0.55";
}

function escapeXml(value: string) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
