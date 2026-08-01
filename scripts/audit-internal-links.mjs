import { writeFile } from "node:fs/promises";

const BASE_URL = (
  process.env.AUDIT_BASE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

const START_URL = `${BASE_URL}/`;
const MAX_CONCURRENCY = Number(process.env.AUDIT_CONCURRENCY ?? 8);
const REQUEST_TIMEOUT_MS = Number(process.env.AUDIT_TIMEOUT_MS ?? 20_000);

const visitedPages = new Set();
const discoveredLinks = new Map();
const queue = [START_URL];

function normalizeUrl(rawUrl, currentUrl) {
  try {
    const url = new URL(rawUrl, currentUrl);

    if (url.origin !== BASE_URL) {
      return null;
    }

    url.hash = "";

    if (url.pathname.length > 1) {
      url.pathname = url.pathname.replace(/\/+$/, "");
    }

    return url.href;
  } catch {
    return null;
  }
}

function extractLinks(html, currentUrl) {
  const links = [];

  const hrefRegex =
    /<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>/gi;

  for (const match of html.matchAll(hrefRegex)) {
    const rawHref = match[1]?.trim();

    if (
      !rawHref ||
      rawHref.startsWith("#") ||
      rawHref.startsWith("mailto:") ||
      rawHref.startsWith("tel:") ||
      rawHref.startsWith("javascript:")
    ) {
      continue;
    }

    const normalizedUrl = normalizeUrl(rawHref, currentUrl);

    if (normalizedUrl) {
      links.push(normalizedUrl);
    }
  }

  return links;
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    return await fetch(url, {
      redirect: "manual",
      ...options,
      signal: controller.signal,
      headers: {
        "user-agent": "CareerInsight-Link-Audit/1.0",
        ...(options.headers ?? {}),
      },
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function crawlPage(url) {
  if (visitedPages.has(url)) {
    return;
  }

  visitedPages.add(url);

  try {
    const response = await fetchWithTimeout(url);

    const contentType =
      response.headers.get("content-type") ?? "";

    if (!response.ok) {
      return;
    }

    if (!contentType.includes("text/html")) {
      return;
    }

    const html = await response.text();
    const links = extractLinks(html, url);

    for (const link of links) {
      if (!discoveredLinks.has(link)) {
        discoveredLinks.set(link, new Set());
      }

      discoveredLinks.get(link).add(url);

      if (!visitedPages.has(link)) {
        queue.push(link);
      }
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : String(error);

    console.error(`Không crawl được ${url}: ${message}`);
  }
}

async function runQueue() {
  while (queue.length > 0) {
    const batch = queue.splice(0, MAX_CONCURRENCY);

    await Promise.all(batch.map(crawlPage));
  }
}

async function checkUrl(url) {
  try {
    let response = await fetchWithTimeout(url, {
      method: "HEAD",
    });

    if (
      response.status === 405 ||
      response.status === 501
    ) {
      response = await fetchWithTimeout(url, {
        method: "GET",
      });
    }

    return {
      url,
      status: response.status,
      location:
        response.headers.get("location") ?? "",
      error: "",
    };
  } catch (error) {
    return {
      url,
      status: 0,
      location: "",
      error:
        error instanceof Error
          ? error.message
          : String(error),
    };
  }
}

console.log(`Bắt đầu crawl: ${START_URL}`);

await runQueue();

console.log(
  `Đã tìm thấy ${discoveredLinks.size} URL nội bộ.`,
);

console.log("Đang kiểm tra HTTP status...");

const urls = [...discoveredLinks.keys()];
const results = [];

for (
  let index = 0;
  index < urls.length;
  index += MAX_CONCURRENCY
) {
  const batch = urls.slice(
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
      urls.length,
    )}/${urls.length}`,
  );
}

const brokenLinks = results
  .filter(
    (item) =>
      item.status === 0 || item.status >= 400,
  )
  .map((item) => ({
    ...item,
    foundOn: [
      ...(discoveredLinks.get(item.url) ?? []),
    ],
  }));

const redirects = results
  .filter(
    (item) =>
      item.status >= 300 && item.status < 400,
  )
  .map((item) => ({
    ...item,
    foundOn: [
      ...(discoveredLinks.get(item.url) ?? []),
    ],
  }));

const report = {
  generatedAt: new Date().toISOString(),
  baseUrl: BASE_URL,
  crawledPages: visitedPages.size,
  discoveredInternalUrls: discoveredLinks.size,
  brokenLinks,
  redirects,
};

await writeFile(
  "internal-link-audit.json",
  JSON.stringify(report, null, 2),
  "utf8",
);

console.log("\n=== KẾT QUẢ ===");

console.log(
  `Trang đã crawl: ${report.crawledPages}`,
);

console.log(
  `URL nội bộ: ${report.discoveredInternalUrls}`,
);

console.log(
  `Link lỗi: ${brokenLinks.length}`,
);

console.log(
  `Redirect nội bộ: ${redirects.length}`,
);

if (brokenLinks.length > 0) {
  console.log("\n=== LINK LỖI ===");

  for (const item of brokenLinks) {
    console.log(
      `\n${item.status || "ERROR"} ${item.url}`,
    );

    if (item.error) {
      console.log(`  Lỗi: ${item.error}`);
    }

    for (const source of item.foundOn) {
      console.log(`  Xuất hiện tại: ${source}`);
    }
  }

  process.exitCode = 1;
} else {
  console.log(
    "\nKhông phát hiện link nội bộ bị lỗi.",
  );
}