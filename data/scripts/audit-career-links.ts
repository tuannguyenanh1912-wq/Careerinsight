import fs from "node:fs";
import path from "node:path";

type FieldCareer = {
  slug: string;
  title: string;
  careerUrl?: string;
};

type Field = {
  name: string;
  slug: string;
  url?: string;
  careers: FieldCareer[];
};

type LinkIssue = {
  level: "ERROR" | "WARNING";
  careerSlug: string;
  file: string;
  field: string;
  url?: string;
  message: string;
};

const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, "data");
const FIELDS_PATH = path.join(DATA_DIR, "fields.json");
const CAREERS_DIR = path.join(DATA_DIR, "careers");

const issues: LinkIssue[] = [];

function readJson<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
}

function normalizeCareerSlugFromUrl(url: string) {
  return url
    .replace(/^https?:\/\/careerinsight\.vn/i, "")
    .replace(/^\/nghe-nghiep\//, "")
    .replace(/\/$/, "")
    .trim();
}

function isCareerUrl(url: string) {
  return (
    url.startsWith("/nghe-nghiep/") ||
    url.startsWith("https://careerinsight.vn/nghe-nghiep/")
  );
}

function pushIssue(issue: LinkIssue) {
  issues.push(issue);
}

function checkCareerUrl(params: {
  currentSlug: string;
  file: string;
  field: string;
  url?: string;
  validSlugs: Set<string>;
}) {
  const { currentSlug, file, field, url, validSlugs } = params;

  if (!url) {
    pushIssue({
      level: "ERROR",
      careerSlug: currentSlug,
      file,
      field,
      message: "Missing URL",
    });
    return;
  }

  if (!isCareerUrl(url)) {
    pushIssue({
      level: "ERROR",
      careerSlug: currentSlug,
      file,
      field,
      url,
      message: "URL must use /nghe-nghiep/[slug]",
    });
    return;
  }

  const targetSlug = normalizeCareerSlugFromUrl(url);

  if (!targetSlug) {
    pushIssue({
      level: "ERROR",
      careerSlug: currentSlug,
      file,
      field,
      url,
      message: "Cannot resolve target slug",
    });
    return;
  }

  if (!validSlugs.has(targetSlug)) {
    pushIssue({
      level: "ERROR",
      careerSlug: currentSlug,
      file,
      field,
      url,
      message: `Target slug not found: ${targetSlug}`,
    });
    return;
  }

  if (targetSlug === currentSlug) {
    pushIssue({
      level: "WARNING",
      careerSlug: currentSlug,
      file,
      field,
      url,
      message: "Self-link detected",
    });
  }
}

function collectLinkedItems(value: unknown): Array<{ url: string; label: string }> {
  const results: Array<{ url: string; label: string }> = [];

  function walk(node: unknown, label: string) {
    if (!node) return;

    if (Array.isArray(node)) {
      node.forEach((item, index) => walk(item, `${label}[${index}]`));
      return;
    }

    if (typeof node === "object") {
      const obj = node as Record<string, unknown>;

      if (typeof obj.url === "string") {
        results.push({
          url: obj.url,
          label,
        });
      }

      Object.entries(obj).forEach(([key, child]) => {
        if (key !== "url") walk(child, `${label}.${key}`);
      });
    }
  }

  walk(value, "career");

  return results;
}

function main() {
  if (!fs.existsSync(FIELDS_PATH)) {
    console.error(`Missing file: ${FIELDS_PATH}`);
    process.exit(1);
  }

  if (!fs.existsSync(CAREERS_DIR)) {
    console.error(`Missing directory: ${CAREERS_DIR}`);
    process.exit(1);
  }

  const fields = readJson<Field[]>(FIELDS_PATH);

  const validSlugs = new Set<string>();
  const careerFileMap = new Map<string, string>();

  for (const field of fields) {
    for (const career of field.careers || []) {
      validSlugs.add(career.slug);
      careerFileMap.set(
        career.slug,
        path.join(CAREERS_DIR, field.slug, `${career.slug}.json`)
      );

      if (career.careerUrl && career.careerUrl !== `/nghe-nghiep/${career.slug}`) {
        issues.push({
          level: "WARNING",
          careerSlug: career.slug,
          file: "data/fields.json",
          field: "fields[].careers[].careerUrl",
          url: career.careerUrl,
          message: `careerUrl should be /nghe-nghiep/${career.slug}`,
        });
      }
    }
  }

  let scannedCareers = 0;
  let checkedCareerLinks = 0;

  for (const slug of validSlugs) {
    const filePath = careerFileMap.get(slug);

    if (!filePath || !fs.existsSync(filePath)) {
      issues.push({
        level: "ERROR",
        careerSlug: slug,
        file: filePath || "unknown",
        field: "career file",
        message: "Career JSON file not found",
      });
      continue;
    }

    scannedCareers += 1;

    const career = readJson<Record<string, unknown>>(filePath);
    const relativeFile = path.relative(ROOT_DIR, filePath);

    const transitions = career.transitions;

    if (!Array.isArray(transitions) || transitions.length === 0) {
      issues.push({
        level: "WARNING",
        careerSlug: slug,
        file: relativeFile,
        field: "transitions",
        message: "No transition links found",
      });
    } else {
      transitions.forEach((item, index) => {
        if (Array.isArray(item)) {
          const title = item[0];
          const url = item[1];
          const desc = item[2];

          if (!title || !url || !desc) {
            issues.push({
              level: "ERROR",
              careerSlug: slug,
              file: relativeFile,
              field: `transitions[${index}]`,
              url: typeof url === "string" ? url : undefined,
              message: "Transition array must be [title, url, desc]",
            });
          }

          if (typeof url === "string") {
            checkedCareerLinks += 1;
            checkCareerUrl({
              currentSlug: slug,
              file: relativeFile,
              field: `transitions[${index}]`,
              url,
              validSlugs,
            });
          }
        } else if (item && typeof item === "object") {
          const obj = item as Record<string, unknown>;
          const url = obj.url;

          if (!obj.title || !url || !obj.desc) {
            issues.push({
              level: "ERROR",
              careerSlug: slug,
              file: relativeFile,
              field: `transitions[${index}]`,
              url: typeof url === "string" ? url : undefined,
              message: "Transition object must include title, url, desc",
            });
          }

          if (typeof url === "string") {
            checkedCareerLinks += 1;
            checkCareerUrl({
              currentSlug: slug,
              file: relativeFile,
              field: `transitions[${index}].url`,
              url,
              validSlugs,
            });
          }
        } else {
          issues.push({
            level: "ERROR",
            careerSlug: slug,
            file: relativeFile,
            field: `transitions[${index}]`,
            message: "Invalid transition item",
          });
        }
      });
    }

    const linkedItems = collectLinkedItems(career);

    for (const item of linkedItems) {
      if (!isCareerUrl(item.url)) continue;

      checkedCareerLinks += 1;

      checkCareerUrl({
        currentSlug: slug,
        file: relativeFile,
        field: item.label,
        url: item.url,
        validSlugs,
      });
    }

    const context = career.context as Record<string, unknown> | undefined;

    if (context?.fieldUrl && typeof context.fieldUrl === "string") {
      const fieldUrl = context.fieldUrl;

      if (!fieldUrl.startsWith("/linh-vuc/")) {
        issues.push({
          level: "WARNING",
          careerSlug: slug,
          file: relativeFile,
          field: "context.fieldUrl",
          url: fieldUrl,
          message: "fieldUrl should use /linh-vuc/[slug]",
        });
      }
    }

    const planUrl = career.planUrl;

    if (typeof planUrl === "string" && planUrl !== "/cong-cu/ke-hoach-thang-tien/") {
      issues.push({
        level: "WARNING",
        careerSlug: slug,
        file: relativeFile,
        field: "planUrl",
        url: planUrl,
        message: "planUrl should be /cong-cu/ke-hoach-thang-tien/",
      });
    }

    const compareUrl = career.compareUrl;

    if (typeof compareUrl === "string" && compareUrl !== "/cong-cu/so-sanh-nghe/") {
      issues.push({
        level: "WARNING",
        careerSlug: slug,
        file: relativeFile,
        field: "compareUrl",
        url: compareUrl,
        message: "compareUrl should be /cong-cu/so-sanh-nghe/",
      });
    }
  }

  const errors = issues.filter((issue) => issue.level === "ERROR");
  const warnings = issues.filter((issue) => issue.level === "WARNING");

  console.log("\n────────────────────────────────────");
  console.log("CareerInsight Career Link Audit");
  console.log("────────────────────────────────────");
  console.log(`Careers in fields.json: ${validSlugs.size}`);
  console.log(`Career JSON files scanned: ${scannedCareers}`);
  console.log(`Career links checked: ${checkedCareerLinks}`);
  console.log(`Errors: ${errors.length}`);
  console.log(`Warnings: ${warnings.length}`);

  if (issues.length) {
    console.log("\nIssues:\n");

    for (const issue of issues) {
      console.log(
        `[${issue.level}] ${issue.careerSlug}\n` +
          `  file: ${issue.file}\n` +
          `  field: ${issue.field}\n` +
          (issue.url ? `  url: ${issue.url}\n` : "") +
          `  message: ${issue.message}\n`
      );
    }
  }

  if (errors.length) {
    process.exit(1);
  }

  console.log("\n✅ No broken career links found.\n");
}

main();