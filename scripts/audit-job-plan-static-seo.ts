import fs from "node:fs";
import path from "node:path";
import fields from "../data/fields.json";

const expected = new Set(
  fields.flatMap((field) => field.careers.map((career) => career.slug)),
);
const dir = path.join(process.cwd(), "data", "job-plans");
const files = fs.readdirSync(dir).filter((file) => file.endsWith(".json"));

const report = {
  total: files.length,
  ready: 0,
  review: 0,
  draft: 0,
  missingStaticSeo: [] as string[],
  shortSummary: [] as string[],
  faqTooShort: [] as string[],
};

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  const seo = data.staticSeo;

  if (!seo) {
    report.missingStaticSeo.push(file);
    continue;
  }

  report[seo.status as "ready" | "review" | "draft"] += 1;

  if ((seo.summary ?? "").length < 180) {
    report.shortSummary.push(file);
  }

  if (!Array.isArray(seo.faq) || seo.faq.length < 4) {
    report.faqTooShort.push(file);
  }
}

console.log(report);

if (
  report.total !== expected.size ||
  report.missingStaticSeo.length ||
  report.shortSummary.length ||
  report.faqTooShort.length
) {
  process.exitCode = 1;
}
