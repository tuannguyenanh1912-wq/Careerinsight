import { writeFile } from "node:fs/promises";

const BASE_URL = (process.env.AUDIT_BASE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
const SITEMAP_INDEX_URL = `${BASE_URL}/sitemap.xml`;
const MAX_CONCURRENCY = Number(process.env.AUDIT_CONCURRENCY ?? 1);
const REQUEST_TIMEOUT_MS = Number(process.env.AUDIT_TIMEOUT_MS ?? 180_000);
const SITEMAP_TIMEOUT_MS = Number(process.env.AUDIT_SITEMAP_TIMEOUT_MS ?? 900_000);

function decodeXml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'");
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)]
    .map((match) => decodeXml(match[1].trim()))
    .filter(Boolean);
}

function normalizeToLocalUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);

    if (url.hostname === "careerinsight.vn" || url.hostname === "www.careerinsight.vn") {
      return `${BASE_URL}${url.pathname}${url.search}`;
    }

    if (url.origin === BASE_URL) {
      return url.href;
    }

    return null;
  } catch {
    return null;
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      ...options,
      redirect: options.redirect ?? "follow",
      signal: controller.signal,
      headers: {
        accept:
          "text/html,application/xhtml+xml,application/xml,text/xml;q=0.9,*/*;q=0.8",
        "user-agent": "CareerInsight-SEO-Audit/1.0",
        ...(options.headers ?? {}),
      },
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchXml(url) {
  const response = await fetchWithTimeout(
    url,
    { method: "GET", redirect: "follow" },
    SITEMAP_TIMEOUT_MS,
  );

  const contentType = response.headers.get("content-type") ?? "";

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} tại ${url}`);
  }

  if (!contentType.includes("xml") && !contentType.includes("text/plain")) {
    throw new Error(`Content-Type không phải XML tại ${url}: ${contentType}`);
  }

  return response.text();
}

function getFirst(html, regex) {
  const match = html.match(regex);
  return match?.[1]?.trim() ?? "";
}

function getAll(html, regex) {
  return [...html.matchAll(regex)]
    .map((match) => match[1]?.trim() ?? "")
    .filter(Boolean);
}

function stripTags(value) {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function extractMetaContent(html, name) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const patterns = [
    new RegExp(
      `<meta[^>]+(?:name|property)=["']${escapedName}["'][^>]+content=["']([^"']*)["'][^>]*>`,
      "i",
    ),
    new RegExp(
      `<meta[^>]+content=["']([^"']*)["'][^>]+(?:name|property)=["']${escapedName}["'][^>]*>`,
      "i",
    ),
  ];

  for (const pattern of patterns) {
    const value = getFirst(html, pattern);
    if (value) return value;
  }

  return "";
}

function extractCanonical(html) {
  return (
    getFirst(
      html,
      /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["'][^>]*>/i,
    ) ||
    getFirst(
      html,
      /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["'][^>]*>/i,
    )
  );
}

function extractJsonLd(html) {
  const blocks = getAll(
    html,
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  );

  const types = new Set();
  const parseErrors = [];

  function collectTypes(value) {
    if (Array.isArray(value)) {
      value.forEach(collectTypes);
      return;
    }

    if (!value || typeof value !== "object") return;

    const type = value["@type"];

    if (typeof type === "string") {
      types.add(type);
    }

    if (Array.isArray(type)) {
      for (const item of type) {
        if (typeof item === "string") {
          types.add(item);
        }
      }
    }

    for (const child of Object.values(value)) {
      collectTypes(child);
    }
  }

  for (const block of blocks) {
    try {
      collectTypes(JSON.parse(block));
    } catch (error) {
      parseErrors.push(error instanceof Error ? error.message : String(error));
    }
  }

  return {
    count: blocks.length,
    types: [...types].sort(),
    parseErrors,
  };
}

function expectedCanonicalFor(url) {
  const parsed = new URL(url);
  return `https://careerinsight.vn${parsed.pathname}${parsed.search}`;
}

function auditHtml(url, html, status, contentType) {
  const title = stripTags(getFirst(html, /<title[^>]*>([\s\S]*?)<\/title>/i));
  const description = extractMetaContent(html, "description");
  const robots = extractMetaContent(html, "robots");
  const canonical = extractCanonical(html);

  const ogTitle = extractMetaContent(html, "og:title");
  const ogDescription = extractMetaContent(html, "og:description");
  const ogUrl = extractMetaContent(html, "og:url");
  const ogImage = extractMetaContent(html, "og:image");

  const twitterCard = extractMetaContent(html, "twitter:card");
  const twitterTitle = extractMetaContent(html, "twitter:title");
  const twitterDescription = extractMetaContent(html, "twitter:description");

  const h1s = getAll(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi).map(stripTags);

  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
  const imagesMissingAlt = images.filter(
    (tag) => !/\balt\s*=\s*["'][^"']*["']/i.test(tag),
  ).length;

  const jsonLd = extractJsonLd(html);
  const expectedCanonical = expectedCanonicalFor(url);

  const issues = [];
  const warnings = [];

  if (status !== 200) issues.push(`HTTP ${status}`);
  if (!contentType.includes("text/html")) {
    issues.push(`Content-Type: ${contentType || "không xác định"}`);
  }

  if (!title) issues.push("Thiếu title");
  if (!description) issues.push("Thiếu meta description");
  if (!canonical) issues.push("Thiếu canonical");
  if (!ogTitle) issues.push("Thiếu og:title");
  if (!ogDescription) issues.push("Thiếu og:description");
  if (!ogUrl) issues.push("Thiếu og:url");
  if (!twitterCard) warnings.push("Thiếu twitter:card");
  if (!twitterTitle) warnings.push("Thiếu twitter:title");
  if (!twitterDescription) warnings.push("Thiếu twitter:description");

  if (h1s.length === 0) issues.push("Thiếu H1");
  if (h1s.length > 1) issues.push(`Có ${h1s.length} H1`);

  if (jsonLd.count === 0) warnings.push("Không có JSON-LD");
  if (jsonLd.parseErrors.length > 0) {
    issues.push(`JSON-LD lỗi parse: ${jsonLd.parseErrors.length}`);
  }

  if (imagesMissingAlt > 0) {
    warnings.push(`${imagesMissingAlt} ảnh thiếu alt`);
  }

  if (canonical && canonical !== expectedCanonical) {
    issues.push(`Canonical sai: ${canonical}`);
  }

  if (ogUrl && ogUrl !== expectedCanonical) {
    warnings.push(`og:url khác canonical mong đợi: ${ogUrl}`);
  }

  if (title.length > 65) warnings.push(`Title dài ${title.length} ký tự`);
  if (description.length > 170) {
    warnings.push(`Description dài ${description.length} ký tự`);
  }
  if (description && description.length < 70) {
    warnings.push(`Description ngắn ${description.length} ký tự`);
  }

  if (robots.toLowerCase().includes("noindex")) {
    issues.push("Trang đang noindex");
  }

  if (!ogImage) warnings.push("Thiếu og:image");

  return {
    url,
    status,
    title,
    titleLength: title.length,
    description,
    descriptionLength: description.length,
    robots,
    canonical,
    expectedCanonical,
    ogTitle,
    ogDescription,
    ogUrl,
    ogImage,
    twitterCard,
    twitterTitle,
    twitterDescription,
    h1Count: h1s.length,
    h1s,
    imageCount: images.length,
    imagesMissingAlt,
    jsonLd,
    issues,
    warnings,
  };
}

console.log(`Đọc sitemap index: ${SITEMAP_INDEX_URL}`);

const sitemapIndexXml = await fetchXml(SITEMAP_INDEX_URL);

const sitemapUrls = extractLocs(sitemapIndexXml)
  .map(normalizeToLocalUrl)
  .filter(Boolean);

console.log(`Tìm thấy ${sitemapUrls.length} sitemap con.`);

const pageUrlSet = new Set();
const sitemapErrors = [];

for (const sitemapUrl of sitemapUrls) {
  try {
    const xml = await fetchXml(sitemapUrl);
    const locs = extractLocs(xml);

    for (const loc of locs) {
      const localUrl = normalizeToLocalUrl(loc);

      if (localUrl) {
        pageUrlSet.add(localUrl);
      }
    }

    console.log(`${sitemapUrl} — ${locs.length} URL`);
  } catch (error) {
    sitemapErrors.push({
      sitemapUrl,
      error: error instanceof Error ? error.message : String(error),
    });

    console.error(
      `Lỗi sitemap ${sitemapUrl}: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  }
}

const pageUrls = [...pageUrlSet];

console.log(`\nTổng URL cần audit SEO: ${pageUrls.length}`);

const results = [];

for (
  let index = 0;
  index < pageUrls.length;
  index += MAX_CONCURRENCY
) {
  const batch = pageUrls.slice(index, index + MAX_CONCURRENCY);

  const batchResults = await Promise.all(
    batch.map(async (url) => {
      try {
        const response = await fetchWithTimeout(url, {
          method: "GET",
          redirect: "follow",
        });

        const contentType = response.headers.get("content-type") ?? "";
        const html = await response.text();

        return auditHtml(url, html, response.status, contentType);
      } catch (error) {
        return {
          url,
          status: 0,
          title: "",
          titleLength: 0,
          description: "",
          descriptionLength: 0,
          robots: "",
          canonical: "",
          expectedCanonical: expectedCanonicalFor(url),
          ogTitle: "",
          ogDescription: "",
          ogUrl: "",
          ogImage: "",
          twitterCard: "",
          twitterTitle: "",
          twitterDescription: "",
          h1Count: 0,
          h1s: [],
          imageCount: 0,
          imagesMissingAlt: 0,
          jsonLd: {
            count: 0,
            types: [],
            parseErrors: [],
          },
          issues: [
            `Request lỗi: ${
              error instanceof Error ? error.message : String(error)
            }`,
          ],
          warnings: [],
        };
      }
    }),
  );

  results.push(...batchResults);

  console.log(
    `Đã audit ${Math.min(
      index + MAX_CONCURRENCY,
      pageUrls.length,
    )}/${pageUrls.length}`,
  );
}

const pagesWithIssues = results.filter((item) => item.issues.length > 0);
const pagesWithWarnings = results.filter((item) => item.warnings.length > 0);

const titleMap = new Map();
const descriptionMap = new Map();

for (const item of results) {
  if (item.title) {
    const urls = titleMap.get(item.title) ?? [];
    urls.push(item.url);
    titleMap.set(item.title, urls);
  }

  if (item.description) {
    const urls = descriptionMap.get(item.description) ?? [];
    urls.push(item.url);
    descriptionMap.set(item.description, urls);
  }
}

const duplicateTitles = [...titleMap.entries()].filter(([, urls]) => urls.length > 1);
const duplicateDescriptions = [...descriptionMap.entries()].filter(
  ([, urls]) => urls.length > 1,
);

const summary = {
  generatedAt: new Date().toISOString(),
  baseUrl: BASE_URL,
  sitemapCount: sitemapUrls.length,
  sitemapErrors,
  totalPages: results.length,
  passedPages: results.filter((item) => item.issues.length === 0).length,
  pagesWithIssues: pagesWithIssues.length,
  pagesWithWarnings: pagesWithWarnings.length,
  duplicateTitleGroups: duplicateTitles.length,
  duplicateDescriptionGroups: duplicateDescriptions.length,
};

const report = {
  summary,
  duplicateTitles,
  duplicateDescriptions,
  pages: results,
};

await writeFile("seo-audit.json", JSON.stringify(report, null, 2), "utf8");

console.log("\n=== SEO AUDIT ===");
console.log(`Tổng trang: ${summary.totalPages}`);
console.log(`PASS không lỗi nghiêm trọng: ${summary.passedPages}`);
console.log(`Trang có lỗi: ${summary.pagesWithIssues}`);
console.log(`Trang có cảnh báo: ${summary.pagesWithWarnings}`);
console.log(`Nhóm title trùng: ${summary.duplicateTitleGroups}`);
console.log(`Nhóm description trùng: ${summary.duplicateDescriptionGroups}`);
console.log(`Sitemap lỗi: ${summary.sitemapErrors.length}`);

if (pagesWithIssues.length > 0) {
  console.log("\n=== LỖI SEO ===");

  for (const page of pagesWithIssues) {
    console.log(`\n${page.url}`);

    for (const issue of page.issues) {
      console.log(`  ERROR: ${issue}`);
    }
  }
}

if (pagesWithWarnings.length > 0) {
  console.log("\n=== CẢNH BÁO SEO ===");

  for (const page of pagesWithWarnings) {
    console.log(`\n${page.url}`);

    for (const warning of page.warnings) {
      console.log(`  WARN: ${warning}`);
    }
  }
}

if (duplicateTitles.length > 0) {
  console.log("\n=== TITLE TRÙNG ===");

  for (const [title, urls] of duplicateTitles) {
    console.log(`\n${title}`);

    for (const url of urls) {
      console.log(`  ${url}`);
    }
  }
}

if (duplicateDescriptions.length > 0) {
  console.log("\n=== DESCRIPTION TRÙNG ===");

  for (const [description, urls] of duplicateDescriptions) {
    console.log(`\n${description}`);

    for (const url of urls) {
      console.log(`  ${url}`);
    }
  }
}

if (pagesWithIssues.length > 0 || sitemapErrors.length > 0) {
  process.exitCode = 1;
} else {
  console.log("\nKhông phát hiện lỗi SEO nghiêm trọng.");
}
