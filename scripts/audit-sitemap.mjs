import { writeFile } from "node:fs/promises";

const SITEMAP_TIMEOUT_MS = Number(
  process.env.AUDIT_SITEMAP_TIMEOUT_MS ?? 900_000,
);

const BASE_URL = (
  process.env.AUDIT_BASE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

const SITEMAP_INDEX_URL = `${BASE_URL}/sitemap.xml`;
const MAX_CONCURRENCY = Number(process.env.AUDIT_CONCURRENCY ?? 4);
const REQUEST_TIMEOUT_MS = Number(
  process.env.AUDIT_TIMEOUT_MS ?? 60_000,
);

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

    if (url.hostname === "careerinsight.vn") {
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

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    return await fetch(url, {
      ...options,
      redirect: options.redirect ?? "manual",
      signal: controller.signal,
      headers: {
        "user-agent": "CareerInsight-Sitemap-Audit/1.0",
        ...(options.headers ?? {}),
      },
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchXml(url) {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, SITEMAP_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        accept: "application/xml,text/xml,text/plain,*/*",
        "user-agent": "CareerInsight-Sitemap-Audit/1.0",
      },
    });

    const contentType =
      response.headers.get("content-type") ?? "";

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} tại ${url}`);
    }

    if (
      !contentType.includes("xml") &&
      !contentType.includes("text/plain")
    ) {
      throw new Error(
        `Content-Type không phải XML tại ${url}: ${contentType}`,
      );
    }

    return await response.text();
  } finally {
    clearTimeout(timeout);
  }
}

async function checkUrl(url) {
  try {
    const response = await fetchWithTimeout(url, {
      method: "GET",
      redirect: "manual",
    });

    return {
      url,
      status: response.status,
      contentType:
        response.headers.get("content-type") ?? "",
      location:
        response.headers.get("location") ?? "",
      error: "",
    };
  } catch (error) {
    return {
      url,
      status: 0,
      contentType: "",
      location: "",
      error:
        error instanceof Error
          ? error.message
          : String(error),
    };
  }
}

console.log(`Đọc sitemap index: ${SITEMAP_INDEX_URL}`);

const sitemapIndexXml = await fetchXml(SITEMAP_INDEX_URL);
const sitemapLocs = extractLocs(sitemapIndexXml);

const sitemapUrls = sitemapLocs
  .map(normalizeToLocalUrl)
  .filter(Boolean);

console.log(`Tìm thấy ${sitemapUrls.length} sitemap con.`);

const pageUrlSet = new Set();
const sitemapErrors = [];

for (const sitemapUrl of sitemapUrls) {
  try {
    const xml = await fetchXml(sitemapUrl);
    const locs = extractLocs(xml);

    let added = 0;

    for (const loc of locs) {
      const localUrl = normalizeToLocalUrl(loc);

      if (localUrl) {
        pageUrlSet.add(localUrl);
        added += 1;
      }
    }

    console.log(`${sitemapUrl} — ${added} URL`);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : String(error);

    sitemapErrors.push({
      sitemapUrl,
      error: message,
    });

    console.error(`Lỗi sitemap ${sitemapUrl}: ${message}`);
  }
}

const pageUrls = [...pageUrlSet];

console.log(`\nTổng URL duy nhất trong sitemap: ${pageUrls.length}`);
console.log("Đang kiểm tra HTTP status...");

const results = [];

for (
  let index = 0;
  index < pageUrls.length;
  index += MAX_CONCURRENCY
) {
  const batch = pageUrls.slice(
    index,
    index + MAX_CONCURRENCY,
  );

  const batchResults = await Promise.all(
    batch.map(checkUrl),
  );

  results.push(...batchResults);

  console.log(
    `Đã kiểm tra ${Math.min(
      index + MAX_CONCURRENCY,
      pageUrls.length,
    )}/${pageUrls.length}`,
  );
}

const brokenUrls = results.filter(
  (item) =>
    item.status === 0 ||
    item.status >= 400,
);

const redirects = results.filter(
  (item) =>
    item.status >= 300 &&
    item.status < 400,
);

const successfulUrls = results.filter(
  (item) =>
    item.status >= 200 &&
    item.status < 300,
);

const report = {
  generatedAt: new Date().toISOString(),
  baseUrl: BASE_URL,
  sitemapIndexUrl: SITEMAP_INDEX_URL,
  sitemapCount: sitemapUrls.length,
  sitemapErrors,
  totalUniqueUrls: pageUrls.length,
  successfulUrls: successfulUrls.length,
  brokenUrls,
  redirects,
};

await writeFile(
  "sitemap-audit.json",
  JSON.stringify(report, null, 2),
  "utf8",
);

console.log("\n=== KẾT QUẢ ===");
console.log(`Sitemap con: ${report.sitemapCount}`);
console.log(`URL duy nhất: ${report.totalUniqueUrls}`);
console.log(`URL thành công: ${report.successfulUrls}`);
console.log(`URL lỗi: ${brokenUrls.length}`);
console.log(`Redirect: ${redirects.length}`);
console.log(`Sitemap lỗi: ${sitemapErrors.length}`);

if (sitemapErrors.length > 0) {
  console.log("\n=== SITEMAP LỖI ===");

  for (const item of sitemapErrors) {
    console.log(`\n${item.sitemapUrl}`);
    console.log(`  ${item.error}`);
  }
}

if (redirects.length > 0) {
  console.log("\n=== REDIRECT TRONG SITEMAP ===");

  for (const item of redirects) {
    console.log(`\n${item.status} ${item.url}`);

    if (item.location) {
      console.log(`  Chuyển tới: ${item.location}`);
    }
  }
}

if (brokenUrls.length > 0) {
  console.log("\n=== URL LỖI TRONG SITEMAP ===");

  for (const item of brokenUrls) {
    console.log(`\n${item.status || "ERROR"} ${item.url}`);

    if (item.error) {
      console.log(`  Lỗi: ${item.error}`);
    }

    if (item.contentType) {
      console.log(`  Content-Type: ${item.contentType}`);
    }
  }

  process.exitCode = 1;
} else if (sitemapErrors.length > 0) {
  process.exitCode = 1;
} else {
  console.log("\nKhông phát hiện URL sitemap bị lỗi.");
}