import { writeFile } from "node:fs/promises";

const BASE_URL = (process.env.AUDIT_BASE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
const SITE_ORIGIN = "https://careerinsight.vn";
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

function decodeHtml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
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

function toProductionUrl(localUrl) {
  const url = new URL(localUrl);
  return `${SITE_ORIGIN}${url.pathname}${url.search}`;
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
        accept: "text/html,application/xhtml+xml,application/xml,text/xml;q=0.9,*/*;q=0.8",
        "user-agent": "CareerInsight-SEO-Package-Audit/1.0",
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
  return html.match(regex)?.[1]?.trim() ?? "";
}

function getAll(html, regex) {
  return [...html.matchAll(regex)]
    .map((match) => match[1]?.trim() ?? "")
    .filter(Boolean);
}

function stripTags(value) {
  return decodeHtml(value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function extractMetaContent(html, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp(`<meta[^>]+(?:name|property)=["']${escaped}["'][^>]+content=["']([^"']*)["'][^>]*>`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+(?:name|property)=["']${escaped}["'][^>]*>`, "i"),
  ];

  for (const pattern of patterns) {
    const value = getFirst(html, pattern);
    if (value) return decodeHtml(value);
  }

  return "";
}

function extractLinkHref(html, rel) {
  const escaped = rel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return (
    getFirst(html, new RegExp(`<link[^>]+rel=["']${escaped}["'][^>]+href=["']([^"']+)["'][^>]*>`, "i")) ||
    getFirst(html, new RegExp(`<link[^>]+href=["']([^"']+)["'][^>]+rel=["']${escaped}["'][^>]*>`, "i"))
  );
}

function extractAnchors(html, currentUrl) {
  const results = [];
  const regex = /<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>/gi;

  for (const match of html.matchAll(regex)) {
    const raw = match[1]?.trim();
    if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:") || raw.startsWith("javascript:")) {
      continue;
    }

    try {
      const url = new URL(raw, currentUrl);
      if (url.origin === BASE_URL) {
        url.hash = "";
        results.push(url.href);
      }
    } catch {
      // Ignore malformed href here; internal-link audit handles those separately.
    }
  }

  return [...new Set(results)];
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
    if (typeof type === "string") types.add(type);
    if (Array.isArray(type)) {
      for (const item of type) {
        if (typeof item === "string") types.add(item);
      }
    }

    for (const child of Object.values(value)) collectTypes(child);
  }

  for (const block of blocks) {
    try {
      collectTypes(JSON.parse(block));
    } catch (error) {
      parseErrors.push(error instanceof Error ? error.message : String(error));
    }
  }

  return { count: blocks.length, types: [...types].sort(), parseErrors };
}

function requiredSchemaTypes(pathname) {
  if (pathname === "/") {
    return ["Organization", "WebSite", "WebPage", "SearchAction"];
  }

  if (/^\/nghe-nghiep\/[^/]+$/.test(pathname)) {
    return ["Occupation", "BreadcrumbList", "FAQPage", "Article"];
  }

  if (/^\/linh-vuc\/[^/]+$/.test(pathname)) {
    return ["CollectionPage", "BreadcrumbList", "ItemList", "FAQPage"];
  }

  if (
    pathname.startsWith("/cong-cu/so-sanh-nghe") ||
    pathname.startsWith("/cong-cu/ke-hoach-thang-tien") ||
    pathname.startsWith("/cong-cu/ke-hoach-xin-viec") ||
    pathname.startsWith("/cong-cu/ke-hoach-tuyen-dung") ||
    pathname.startsWith("/cong-cu/ke-hoach-chuyen-nghe") ||
    pathname.startsWith("/cong-cu/dinh-huong-nghe-nghiep") ||
    pathname.startsWith("/cong-cu/ai-va-nghe-nghiep")
  ) {
    return ["SoftwareApplication", "BreadcrumbList", "FAQPage"];
  }

  if (
    /^\/(chon-nghe-chon-truong|hoc-viec-xin-viec|phat-trien-nghe-nghiep|chuyen-nghe|sep-va-hr|nghe-nghiep-va-ai)\/[^/]+$/.test(pathname)
  ) {
    return ["Article", "BreadcrumbList"];
  }

  return [];
}

function hasLikelySummary(html) {
  return /\b(tóm tắt|summary|tổng quan nhanh|điểm chính)\b/i.test(stripTags(html));
}

function hasLikelyKeyFacts(html) {
  return /\b(key facts|thông tin nhanh|điểm nổi bật|số liệu chính|dữ kiện chính)\b/i.test(stripTags(html));
}

function hasLikelyFaq(html, jsonTypes) {
  return jsonTypes.includes("FAQPage") || /\b(câu hỏi thường gặp|faq)\b/i.test(stripTags(html));
}

async function checkAsset(url) {
  try {
    const localUrl = normalizeToLocalUrl(url) ?? url;
    const response = await fetchWithTimeout(localUrl, { method: "GET", redirect: "manual" });
    return {
      url,
      checkedUrl: localUrl,
      status: response.status,
      location: response.headers.get("location") ?? "",
      contentType: response.headers.get("content-type") ?? "",
      error: "",
    };
  } catch (error) {
    return {
      url,
      checkedUrl: normalizeToLocalUrl(url) ?? url,
      status: 0,
      location: "",
      contentType: "",
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

async function auditPage(url) {
  try {
    const response = await fetchWithTimeout(url, { method: "GET", redirect: "follow" });
    const contentType = response.headers.get("content-type") ?? "";
    const html = await response.text();
    const pathname = new URL(url).pathname;

    const title = stripTags(getFirst(html, /<title[^>]*>([\s\S]*?)<\/title>/i));
    const description = extractMetaContent(html, "description");
    const robots = extractMetaContent(html, "robots");
    const viewport = extractMetaContent(html, "viewport");
    const canonical = extractLinkHref(html, "canonical");
    const charset = /<meta[^>]+charset=["']?[^"'\s>]+/i.test(html);

    const ogTitle = extractMetaContent(html, "og:title");
    const ogDescription = extractMetaContent(html, "og:description");
    const ogUrl = extractMetaContent(html, "og:url");
    const ogImage = extractMetaContent(html, "og:image");
    const twitterCard = extractMetaContent(html, "twitter:card");
    const twitterTitle = extractMetaContent(html, "twitter:title");
    const twitterDescription = extractMetaContent(html, "twitter:description");

    const h1s = getAll(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi).map(stripTags);
    const jsonLd = extractJsonLd(html);
    const requiredTypes = requiredSchemaTypes(pathname);
    const missingRequiredTypes = requiredTypes.filter((type) => !jsonLd.types.includes(type));
    const internalLinks = extractAnchors(html, url);

    const issues = [];
    const warnings = [];

    if (response.status !== 200) issues.push(`HTTP ${response.status}`);
    if (!contentType.includes("text/html")) issues.push(`Content-Type không phải HTML: ${contentType || "không xác định"}`);
    if (!charset) issues.push("Thiếu charset");
    if (!viewport) issues.push("Thiếu viewport");
    if (!title) issues.push("Thiếu title");
    if (!description) issues.push("Thiếu meta description");
    if (!canonical) issues.push("Thiếu canonical");
    if (!robots) issues.push("Thiếu meta robots");
    if (robots.toLowerCase().includes("noindex")) issues.push("Trang đang noindex");
    if (h1s.length === 0) issues.push("Thiếu H1");
    if (h1s.length > 1) issues.push(`Có ${h1s.length} H1`);

    if (!ogTitle) issues.push("Thiếu og:title");
    if (!ogDescription) issues.push("Thiếu og:description");
    if (!ogUrl) issues.push("Thiếu og:url");
    if (!ogImage) issues.push("Thiếu og:image");
    if (!twitterCard) warnings.push("Thiếu twitter:card");
    if (!twitterTitle) warnings.push("Thiếu twitter:title");
    if (!twitterDescription) warnings.push("Thiếu twitter:description");

    const expectedCanonical = toProductionUrl(url);
    if (canonical && canonical !== expectedCanonical) issues.push(`Canonical sai: ${canonical}`);
    if (canonical && canonical.endsWith("/") && pathname !== "/") issues.push(`Canonical có trailing slash: ${canonical}`);
    if (ogUrl && ogUrl !== expectedCanonical) issues.push(`og:url sai: ${ogUrl}`);

    if (jsonLd.count === 0) issues.push("Thiếu JSON-LD");
    if (jsonLd.parseErrors.length > 0) issues.push(`JSON-LD parse lỗi: ${jsonLd.parseErrors.length}`);
    if (missingRequiredTypes.length > 0) issues.push(`Thiếu schema bắt buộc: ${missingRequiredTypes.join(", ")}`);

    if (!hasLikelySummary(html)) warnings.push("Không nhận diện được phần Summary/Tóm tắt");
    if (!hasLikelyKeyFacts(html)) warnings.push("Không nhận diện được phần Key Facts/Thông tin nhanh");
    if (!hasLikelyFaq(html, jsonLd.types)) warnings.push("Không nhận diện được FAQ");
    if (internalLinks.length < 2) warnings.push(`Ít internal link: ${internalLinks.length}`);

    let canonicalCheck = null;
    if (canonical) {
      canonicalCheck = await checkAsset(canonical);
      if (canonicalCheck.status !== 200) issues.push(`Canonical không trả 200: ${canonicalCheck.status || "ERROR"}`);
      if (canonicalCheck.status >= 300 && canonicalCheck.status < 400) issues.push(`Canonical bị redirect: ${canonicalCheck.status}`);
    }

    let ogImageCheck = null;
    if (ogImage) {
      ogImageCheck = await checkAsset(ogImage);
      if (ogImageCheck.status !== 200) issues.push(`og:image không trả 200: ${ogImageCheck.status || "ERROR"}`);
      if (ogImageCheck.status === 200 && !ogImageCheck.contentType.startsWith("image/")) {
        issues.push(`og:image Content-Type không phải ảnh: ${ogImageCheck.contentType || "không xác định"}`);
      }
    }

    return {
      url,
      pathname,
      status: response.status,
      contentType,
      title,
      description,
      robots,
      viewport,
      charset,
      canonical,
      expectedCanonical,
      canonicalCheck,
      ogTitle,
      ogDescription,
      ogUrl,
      ogImage,
      ogImageCheck,
      twitterCard,
      twitterTitle,
      twitterDescription,
      h1Count: h1s.length,
      h1s,
      internalLinkCount: internalLinks.length,
      jsonLd,
      requiredSchemaTypes: requiredTypes,
      missingRequiredSchemaTypes: missingRequiredTypes,
      issues,
      warnings,
    };
  } catch (error) {
    return {
      url,
      pathname: new URL(url).pathname,
      status: 0,
      issues: [`Request lỗi: ${error instanceof Error ? error.message : String(error)}`],
      warnings: [],
    };
  }
}

console.log(`Đọc sitemap index: ${SITEMAP_INDEX_URL}`);

const sitemapIndexXml = await fetchXml(SITEMAP_INDEX_URL);
const sitemapUrls = extractLocs(sitemapIndexXml).map(normalizeToLocalUrl).filter(Boolean);
console.log(`Tìm thấy ${sitemapUrls.length} sitemap con.`);

const pageUrlSet = new Set();
const sitemapErrors = [];

for (const sitemapUrl of sitemapUrls) {
  try {
    const xml = await fetchXml(sitemapUrl);
    const locs = extractLocs(xml);

    for (const loc of locs) {
      const localUrl = normalizeToLocalUrl(loc);
      if (localUrl) pageUrlSet.add(localUrl);
    }

    console.log(`${sitemapUrl} — ${locs.length} URL`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    sitemapErrors.push({ sitemapUrl, error: message });
    console.error(`Lỗi sitemap ${sitemapUrl}: ${message}`);
  }
}

const pageUrls = [...pageUrlSet];
console.log(`\nTổng URL cần audit SEO Package: ${pageUrls.length}`);

const results = [];

for (let index = 0; index < pageUrls.length; index += MAX_CONCURRENCY) {
  const batch = pageUrls.slice(index, index + MAX_CONCURRENCY);
  results.push(...(await Promise.all(batch.map(auditPage))));
  console.log(`Đã audit ${Math.min(index + MAX_CONCURRENCY, pageUrls.length)}/${pageUrls.length}`);
}

function duplicateGroups(items, field) {
  const map = new Map();

  for (const item of items) {
    const value = item[field];
    if (!value) continue;
    const urls = map.get(value) ?? [];
    urls.push(item.url);
    map.set(value, urls);
  }

  return [...map.entries()]
    .filter(([, urls]) => urls.length > 1)
    .map(([value, urls]) => ({ value, urls }));
}

const pagesWithIssues = results.filter((item) => item.issues?.length > 0);
const pagesWithWarnings = results.filter((item) => item.warnings?.length > 0);
const duplicateTitles = duplicateGroups(results, "title");
const duplicateDescriptions = duplicateGroups(results, "description");
const duplicateCanonicals = duplicateGroups(results, "canonical");

const summary = {
  generatedAt: new Date().toISOString(),
  baseUrl: BASE_URL,
  sitemapCount: sitemapUrls.length,
  sitemapErrors,
  totalPages: results.length,
  passedPages: results.filter((item) => (item.issues?.length ?? 0) === 0).length,
  pagesWithIssues: pagesWithIssues.length,
  pagesWithWarnings: pagesWithWarnings.length,
  duplicateTitleGroups: duplicateTitles.length,
  duplicateDescriptionGroups: duplicateDescriptions.length,
  duplicateCanonicalGroups: duplicateCanonicals.length,
};

await writeFile(
  "seo-package-audit.json",
  JSON.stringify(
    {
      summary,
      duplicateTitles,
      duplicateDescriptions,
      duplicateCanonicals,
      pages: results,
    },
    null,
    2,
  ),
  "utf8",
);

console.log("\n=== SEO PACKAGE AUDIT ===");
console.log(`Tổng trang: ${summary.totalPages}`);
console.log(`PASS không lỗi nghiêm trọng: ${summary.passedPages}`);
console.log(`Trang có lỗi: ${summary.pagesWithIssues}`);
console.log(`Trang có cảnh báo: ${summary.pagesWithWarnings}`);
console.log(`Nhóm title trùng: ${summary.duplicateTitleGroups}`);
console.log(`Nhóm description trùng: ${summary.duplicateDescriptionGroups}`);
console.log(`Nhóm canonical trùng: ${summary.duplicateCanonicalGroups}`);
console.log(`Sitemap lỗi: ${summary.sitemapErrors.length}`);

if (pagesWithIssues.length > 0) {
  console.log("\n=== LỖI SEO PACKAGE ===");

  for (const page of pagesWithIssues) {
    console.log(`\n${page.url}`);
    for (const issue of page.issues) console.log(`  ERROR: ${issue}`);
  }
}

if (pagesWithWarnings.length > 0) {
  console.log("\n=== CẢNH BÁO AI SEO / CONTENT ===");

  for (const page of pagesWithWarnings) {
    console.log(`\n${page.url}`);
    for (const warning of page.warnings) console.log(`  WARN: ${warning}`);
  }
}

function printDuplicateSection(title, groups) {
  if (groups.length === 0) return;
  console.log(`\n=== ${title} ===`);

  for (const group of groups) {
    console.log(`\n${group.value}`);
    for (const url of group.urls) console.log(`  ${url}`);
  }
}

printDuplicateSection("TITLE TRÙNG", duplicateTitles);
printDuplicateSection("DESCRIPTION TRÙNG", duplicateDescriptions);
printDuplicateSection("CANONICAL TRÙNG", duplicateCanonicals);

if (
  pagesWithIssues.length > 0 ||
  sitemapErrors.length > 0 ||
  duplicateCanonicals.length > 0
) {
  process.exitCode = 1;
} else {
  console.log("\nKhông phát hiện lỗi SEO Package nghiêm trọng.");
}
