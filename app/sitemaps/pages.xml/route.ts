const SITE_URL = "https://careerinsight.vn";

const staticPages = [
  "",
  "/nghe-nghiep",
  "/linh-vuc",
  "/cong-cu",
  "/nghe-nghiep-va-ai",
  "/chon-nghe-chon-truong",
  "/hoc-viec-xin-viec",
  "/phat-trien-nghe-nghiep",
  "/chuyen-nghe",
  "/sep-va-hr",
  "/gioi-thieu",
  "/lien-he",
  "/chinh-sach-bien-tap-noi-dung",
  "/tuyen-bo-mien-tru-trach-nhiem",
  "/chinh-sach-quyen-rieng-tu",
  "/dieu-khoan-su-dung",
  "/chinh-sach-cookie",
];

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const lastmod = new Date().toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages
  .map(
    (path) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${path === "" ? "1.00" : "0.75"}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
