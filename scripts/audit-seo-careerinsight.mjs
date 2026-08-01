import { writeFile } from "node:fs/promises";

const BASE_URL = (process.env.AUDIT_BASE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
const SITE_ORIGIN = "https://careerinsight.vn";
const CONCURRENCY = Number(process.env.AUDIT_CONCURRENCY ?? 1);
const TIMEOUT = Number(process.env.AUDIT_TIMEOUT_MS ?? 180000);
const SITEMAP_TIMEOUT = Number(process.env.AUDIT_SITEMAP_TIMEOUT_MS ?? 900000);

const decodeXml = (s) => s.replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", '"').replaceAll("&apos;", "'");
const stripTags = (s) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const normalizePath = (p) => (!p || p === "/" ? "/" : p.replace(/\/+$/, ""));

function normalizeAbsolute(raw) {
  try {
    const u = new URL(raw);
    return `${u.origin}${normalizePath(u.pathname)}${u.search}`;
  } catch {
    return "";
  }
}

function toLocal(raw) {
  try {
    const u = new URL(raw);
    if (["careerinsight.vn", "www.careerinsight.vn"].includes(u.hostname) || u.origin === BASE_URL) {
      return `${BASE_URL}${normalizePath(u.pathname)}${u.search}`;
    }
    return null;
  } catch {
    return null;
  }
}

function expectedCanonical(localUrl) {
  const u = new URL(localUrl);
  const path = normalizePath(u.pathname);
  return path === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${path}${u.search}`;
}

async function fetchTimed(url, options = {}, timeoutMs = TIMEOUT) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...options,
      redirect: options.redirect ?? "follow",
      signal: controller.signal,
      headers: {
        accept: "text/html,application/xhtml+xml,application/xml,text/xml;q=0.9,*/*;q=0.8",
        "user-agent": "CareerInsight-SEO-Audit/3.0",
        ...(options.headers ?? {}),
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchXml(url) {
  const res = await fetchTimed(url, { method: "GET" }, SITEMAP_TIMEOUT);
  const type = res.headers.get("content-type") ?? "";
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  if (!type.includes("xml") && !type.includes("text/plain")) throw new Error(`Content-Type ${type}`);
  return res.text();
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((m) => decodeXml(m[1].trim())).filter(Boolean);
}

function first(html, regex) {
  return html.match(regex)?.[1]?.trim() ?? "";
}

function all(html, regex) {
  return [...html.matchAll(regex)].map((m) => m[1]?.trim() ?? "").filter(Boolean);
}

function meta(html, name) {
  const n = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return first(html, new RegExp(`<meta[^>]+(?:name|property)=["']${n}["'][^>]+content=["']([^"']*)["'][^>]*>`, "i")) ||
    first(html, new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+(?:name|property)=["']${n}["'][^>]*>`, "i"));
}

function canonical(html) {
  return first(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["'][^>]*>/i) ||
    first(html, /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["'][^>]*>/i);
}

function jsonLd(html) {
  const blocks = all(html, /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  const types = new Set();
  const parseErrors = [];

  const walk = (value) => {
    if (Array.isArray(value)) return value.forEach(walk);
    if (!value || typeof value !== "object") return;
    const t = value["@type"];
    if (typeof t === "string") types.add(t);
    if (Array.isArray(t)) t.forEach((x) => typeof x === "string" && types.add(x));
    Object.values(value).forEach(walk);
  };

  for (const block of blocks) {
    try { walk(JSON.parse(block)); }
    catch (e) { parseErrors.push(e instanceof Error ? e.message : String(e)); }
  }

  return { count: blocks.length, types: [...types].sort(), parseErrors };
}

function requiredSchemas(path) {
  if (path === "/") return ["Organization", "WebSite", "WebPage", "SearchAction"];
  if (/^\/nghe-nghiep\/[^/]+$/.test(path)) return ["Occupation", "BreadcrumbList", "FAQPage", "Article"];
  if (/^\/linh-vuc\/[^/]+$/.test(path)) return ["CollectionPage", "BreadcrumbList", "ItemList", "FAQPage"];
  if (/^\/cong-cu\/so-sanh-nghe\/[^/]+$/.test(path)) return ["SoftwareApplication", "BreadcrumbList", "FAQPage"];
  if (/^\/cong-cu\/(ke-hoach-thang-tien|ke-hoach-xin-viec|ke-hoach-tuyen-dung|ai-va-nghe-nghiep)\/[^/]+$/.test(path)) return ["SoftwareApplication", "BreadcrumbList", "FAQPage"];
  if (/^\/cong-cu\/[^/]+$/.test(path)) return ["SoftwareApplication", "BreadcrumbList", "FAQPage"];
  if (/^\/(hoc-viec-xin-viec|phat-trien-nghe-nghiep|chuyen-nghe|sep-va-hr|nghe-nghiep-va-ai)\/[^/]+$/.test(path)) return ["Article", "BreadcrumbList"];
  return [];
}

async function checkUrl(raw, expectImage = false) {
  if (!raw) return null;
  const checked = toLocal(raw) ?? raw;
  try {
    const res = await fetchTimed(checked, { method: "GET", redirect: "manual" });
    const type = res.headers.get("content-type") ?? "";
    return { status: res.status, type, ok: res.status === 200 && (!expectImage || type.startsWith("image/")) };
  } catch (e) {
    return { status: 0, type: "", ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

function auditPage(url, html, status, contentType) {
  const path = normalizePath(new URL(url).pathname);
  const title = stripTags(first(html, /<title[^>]*>([\s\S]*?)<\/title>/i));
  const description = meta(html, "description");
  const robots = meta(html, "robots");
  const canon = canonical(html);
  const ogTitle = meta(html, "og:title");
  const ogDescription = meta(html, "og:description");
  const ogUrl = meta(html, "og:url");
  const ogImage = meta(html, "og:image");
  const twitterCard = meta(html, "twitter:card");
  const twitterTitle = meta(html, "twitter:title");
  const twitterDescription = meta(html, "twitter:description");
  const h1s = all(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi).map(stripTags);
  const ld = jsonLd(html);
  const required = requiredSchemas(path);
  const missingSchemas = required.filter((t) => !ld.types.includes(t));
  const expected = expectedCanonical(url);
  const issues = [];
  const warnings = [];

  if (status !== 200) issues.push(`HTTP ${status}`);
  if (!contentType.includes("text/html")) issues.push(`Content-Type không phải HTML: ${contentType || "unknown"}`);
  if (!title) issues.push("Thiếu title");
  if (!description) issues.push("Thiếu meta description");
  if (!canon) issues.push("Thiếu canonical");
  if (h1s.length === 0) issues.push("Thiếu H1");
  if (h1s.length > 1) issues.push(`Có ${h1s.length} H1`);
  if (robots.toLowerCase().includes("noindex")) issues.push("Trang đang noindex");

  if (canon) {
    try {
      if (new URL(canon).origin !== SITE_ORIGIN) issues.push(`Canonical sai domain: ${canon}`);
    } catch {
      issues.push(`Canonical không hợp lệ: ${canon}`);
    }
    if (normalizeAbsolute(canon) !== normalizeAbsolute(expected)) issues.push(`Canonical sai: ${canon}`);
  }

  if (!ogTitle) issues.push("Thiếu og:title");
  if (!ogDescription) issues.push("Thiếu og:description");
  if (!ogUrl) issues.push("Thiếu og:url");
  if (ogUrl && normalizeAbsolute(ogUrl) !== normalizeAbsolute(expected)) issues.push(`og:url sai: ${ogUrl}`);

  if (!ogImage) warnings.push("Thiếu og:image");
  if (!twitterCard) warnings.push("Thiếu twitter:card");
  if (!twitterTitle) warnings.push("Thiếu twitter:title");
  if (!twitterDescription) warnings.push("Thiếu twitter:description");

  if (ld.count === 0) issues.push("Thiếu JSON-LD");
  if (ld.parseErrors.length) issues.push(`JSON-LD lỗi parse: ${ld.parseErrors.length}`);
  if (missingSchemas.length) issues.push(`Thiếu schema bắt buộc: ${missingSchemas.join(", ")}`);

  return { url, path, title, description, canonical: canon, ogUrl, ogImage, jsonLd: ld, requiredSchemas: required, missingSchemas, issues, warnings };
}

console.log(`Đọc sitemap: ${BASE_URL}/sitemap.xml`);
const sitemapIndex = await fetchXml(`${BASE_URL}/sitemap.xml`);
const sitemapUrls = extractLocs(sitemapIndex).map(toLocal).filter(Boolean);
const pageSet = new Set();
const sitemapErrors = [];

for (const sitemap of sitemapUrls) {
  try {
    const xml = await fetchXml(sitemap);
    const urls = extractLocs(xml);
    urls.map(toLocal).filter(Boolean).forEach((u) => pageSet.add(u));
    console.log(`${sitemap} — ${urls.length} URL`);
  } catch (e) {
    sitemapErrors.push({ sitemap, error: e instanceof Error ? e.message : String(e) });
  }
}

const urls = [...pageSet];
const pages = [];
console.log(`Tổng URL: ${urls.length}`);

for (let i = 0; i < urls.length; i += CONCURRENCY) {
  const batch = urls.slice(i, i + CONCURRENCY);
  const batchResults = await Promise.all(batch.map(async (url) => {
    try {
      const res = await fetchTimed(url, { method: "GET" });
      const html = await res.text();
      const page = auditPage(url, html, res.status, res.headers.get("content-type") ?? "");

      if (page.canonical) {
        const check = await checkUrl(page.canonical);
        if (!check?.ok) page.issues.push(`Canonical không trả 200: ${check?.status ?? "ERROR"}`);
      }

      if (page.ogImage) {
        const check = await checkUrl(page.ogImage, true);
        if (!check?.ok) page.issues.push(`og:image không hợp lệ: ${check?.status ?? "ERROR"} ${check?.type ?? ""}`.trim());
      }

      return page;
    } catch (e) {
      return { url, path: normalizePath(new URL(url).pathname), title: "", description: "", canonical: "", ogUrl: "", ogImage: "", jsonLd: { count: 0, types: [], parseErrors: [] }, requiredSchemas: [], missingSchemas: [], issues: [`Request lỗi: ${e instanceof Error ? e.message : String(e)}`], warnings: [] };
    }
  }));

  pages.push(...batchResults);
  console.log(`Đã kiểm tra ${Math.min(i + CONCURRENCY, urls.length)}/${urls.length}`);
}

function duplicateGroups(key, normalize = (x) => x.trim()) {
  const map = new Map();
  for (const page of pages) {
    const raw = page[key];
    if (!raw) continue;
    const value = normalize(raw);
    const list = map.get(value) ?? [];
    list.push(page.url);
    map.set(value, list);
  }
  return [...map.entries()].filter(([, list]) => list.length > 1).map(([value, urls]) => ({ value, urls }));
}

function groupMessages(field) {
  const map = new Map();
  for (const page of pages) {
    for (const message of page[field]) {
      const urls = map.get(message) ?? [];
      urls.push(page.url);
      map.set(message, urls);
    }
  }
  return [...map.entries()].sort((a, b) => b[1].length - a[1].length).map(([message, urls]) => ({ message, count: urls.length, urls }));
}

const duplicateTitles = duplicateGroups("title");
const duplicateDescriptions = duplicateGroups("description");
const duplicateCanonicals = duplicateGroups("canonical", normalizeAbsolute);
const issueGroups = groupMessages("issues");
const warningGroups = groupMessages("warnings");
const pagesWithIssues = pages.filter((p) => p.issues.length);
const pagesWithWarnings = pages.filter((p) => p.warnings.length);

const summary = {
  generatedAt: new Date().toISOString(),
  totalPages: pages.length,
  passedPages: pages.length - pagesWithIssues.length,
  pagesWithIssues: pagesWithIssues.length,
  pagesWithWarnings: pagesWithWarnings.length,
  sitemapCount: sitemapUrls.length,
  sitemapErrors,
  duplicateTitleGroups: duplicateTitles.length,
  duplicateDescriptionGroups: duplicateDescriptions.length,
  duplicateCanonicalGroups: duplicateCanonicals.length,
  overall: pagesWithIssues.length || sitemapErrors.length || duplicateTitles.length || duplicateDescriptions.length || duplicateCanonicals.length ? "FAIL" : "PASS",
};

await writeFile("seo-careerinsight-audit.json", JSON.stringify({ summary, issueGroups, warningGroups, duplicateTitles, duplicateDescriptions, duplicateCanonicals, pages }, null, 2), "utf8");

console.log("\n=== CAREERINSIGHT SEO QA ===");
console.log(`Tổng trang: ${summary.totalPages}`);
console.log(`PASS: ${summary.passedPages}`);
console.log(`Trang có lỗi: ${summary.pagesWithIssues}`);
console.log(`Trang có cảnh báo: ${summary.pagesWithWarnings}`);
console.log(`Title trùng: ${summary.duplicateTitleGroups}`);
console.log(`Description trùng: ${summary.duplicateDescriptionGroups}`);
console.log(`Canonical trùng: ${summary.duplicateCanonicalGroups}`);
console.log(`Kết quả: ${summary.overall}`);

if (issueGroups.length) {
  console.log("\n=== NHÓM LỖI ===");
  for (const group of issueGroups) {
    console.log(`\n${group.message}: ${group.count} trang`);
    group.urls.slice(0, 10).forEach((url) => console.log(`  ${url}`));
    if (group.urls.length > 10) console.log(`  ... và ${group.urls.length - 10} trang khác`);
  }
}

if (warningGroups.length) {
  console.log("\n=== NHÓM CẢNH BÁO ===");
  for (const group of warningGroups) console.log(`${group.message}: ${group.count} trang`);
}

if (summary.overall === "FAIL") process.exitCode = 1;
