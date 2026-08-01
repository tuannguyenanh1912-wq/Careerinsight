import { NextResponse } from "next/server";

import articles from "@/data/career-insights/indexes/generated-articles.json";
import categories from "@/data/career-insights/categories.json";

const SITE_URL = "https://careerinsight.vn";

export async function GET() {
  const now = new Date().toISOString();

  const urls: string[] = [];

  // Landing page
  urls.push(`
    <url>
      <loc>${SITE_URL}/kien-thuc-nghe-nghiep</loc>
      <lastmod>${now}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.9</priority>
    </url>
  `);

  // Categories
  categories.forEach((category) => {
    urls.push(`
      <url>
        <loc>${SITE_URL}/kien-thuc-nghe-nghiep/chu-de/${category.slug}</loc>
        <lastmod>${now}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
      </url>
    `);
  });

  // Articles
  articles
    .filter((article) => article.status === "published")
    .forEach((article) => {
      const lastModified = article.updatedAt ??
        article.publishedAt ??
        now;

      urls.push(`
        <url>
          <loc>${SITE_URL}/kien-thuc-nghe-nghiep/${article.slug}</loc>
          <lastmod>${new Date(lastModified).toISOString()}</lastmod>
          <changefreq>monthly</changefreq>
          <priority>0.75</priority>
        </url>
      `);
    });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}