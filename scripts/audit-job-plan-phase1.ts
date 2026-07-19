import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "data", "job-plans");
const files = fs.readdirSync(dir).filter((file) => file.endsWith(".json"));
const errors: string[] = [];

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  const seo = data.seoEngine;

  if (!seo) {
    errors.push(`${file}: thiếu seoEngine`);
    continue;
  }

  if (!Array.isArray(seo.quickFacts) || seo.quickFacts.length < 6) {
    errors.push(`${file}: quickFacts dưới 6`);
  }
  if (!Array.isArray(seo.fitSignals) || seo.fitSignals.length < 3) {
    errors.push(`${file}: fitSignals dưới 3`);
  }
  if (!Array.isArray(seo.avoidSignals) || seo.avoidSignals.length < 3) {
    errors.push(`${file}: avoidSignals dưới 3`);
  }
  if (!Array.isArray(seo.keySkills) || seo.keySkills.length < 4) {
    errors.push(`${file}: keySkills dưới 4`);
  }
  if (!data.staticSeo?.faq || data.staticSeo.faq.length < 6) {
    errors.push(`${file}: FAQ dưới 6`);
  }
  for (const stage of data.stages ?? []) {
    if (!seo.expectedResults?.[stage.key]) {
      errors.push(`${file}: thiếu expectedResult ${stage.key}`);
    }
  }
}

console.log({
  total: files.length,
  errors: errors.length,
  details: errors,
});

if (files.length !== 177 || errors.length) {
  process.exitCode = 1;
}
