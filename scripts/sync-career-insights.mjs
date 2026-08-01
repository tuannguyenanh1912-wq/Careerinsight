import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_ROOT = path.join(ROOT, "data", "career-insights");
const ARTICLES_ROOT = path.join(DATA_ROOT, "articles");
const CATEGORIES_FILE = path.join(DATA_ROOT, "categories.json");
const CAREERS_ROOT = path.join(ROOT, "data", "careers");
const INDEX_DIR = path.join(DATA_ROOT, "indexes");
const INDEX_FILE = path.join(INDEX_DIR, "generated-articles.json");

function walkJsonFiles(directory) {
  if (!fs.existsSync(directory)) return [];

  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walkJsonFiles(fullPath);
    return entry.isFile() && entry.name.endsWith(".json") ? [fullPath] : [];
  });
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exitCode = 1;
}

const categories = readJson(CATEGORIES_FILE);
const categorySlugs = new Set(categories.map((item) => item.slug));

const careerSlugs = new Set(
  walkJsonFiles(CAREERS_ROOT).map((filePath) => {
    const value = readJson(filePath);
    return value.slug ?? value.careerSlug ?? path.basename(filePath, ".json");
  }),
);

const articles = [];
const seenArticleSlugs = new Set();

for (const filePath of walkJsonFiles(ARTICLES_ROOT)) {
  const article = readJson(filePath);
  const relativePath = path.relative(ROOT, filePath);

  for (const key of [
    "status",
    "slug",
    "category",
    "title",
    "summary",
    "sections",
  ]) {
    if (article[key] === undefined) {
      fail(`${relativePath}: thiếu trường bắt buộc "${key}"`);
    }
  }

  if (!Array.isArray(article.sections) || article.sections.length === 0) {
    fail(`${relativePath}: "sections" phải có ít nhất một section`);
  }

  const recommendedFields = [
    "seo",
    "publishedAt",
    "updatedAt",
    "keyFacts",
    "relatedCareers",
    "relatedTools",
    "faq",
    "sources",
  ];

  for (const key of recommendedFields) {
    if (article[key] === undefined) {
      console.warn(
        `WARN: ${relativePath}: thiếu trường khuyến nghị "${key}", bài vẫn được xuất bản`,
      );
    }
  }

  if (seenArticleSlugs.has(article.slug)) {
    fail(`${relativePath}: slug bài viết bị trùng "${article.slug}"`);
  }
  seenArticleSlugs.add(article.slug);

  if (!categorySlugs.has(article.category)) {
    fail(`${relativePath}: category không tồn tại "${article.category}"`);
  }

  for (const slug of article.relatedCareers ?? []) {
    if (!careerSlugs.has(slug)) {
      console.warn(`WARN: ${relativePath}: career slug chưa tồn tại "${slug}"`);
    }
  }

  articles.push({
    slug: article.slug,
    category: article.category,
    title: article.title,
    summary: article.summary,
    status: article.status,
    publishedAt: article.publishedAt ?? null,
    updatedAt: article.updatedAt ?? null,
    href: `/kien-thuc-nghe-nghiep/${article.slug}`,
  });
}

if (process.exitCode) process.exit(process.exitCode);

fs.mkdirSync(INDEX_DIR, { recursive: true });
fs.writeFileSync(
  INDEX_FILE,
  `${JSON.stringify(
    articles.sort((a, b) => a.slug.localeCompare(b.slug)),
    null,
    2,
  )}\n`,
  "utf8",
);

console.log(`OK: ${articles.length} bài viết hợp lệ.`);
console.log(`Đã tạo: ${path.relative(ROOT, INDEX_FILE)}`);
