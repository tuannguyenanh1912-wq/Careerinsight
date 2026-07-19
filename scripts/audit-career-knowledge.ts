import fs from "node:fs";
import path from "node:path";
import fields from "../data/fields.json";

const fieldDir = path.join(
  process.cwd(),
  "data",
  "career-knowledge",
  "fields",
);
const careerDir = path.join(
  process.cwd(),
  "data",
  "career-knowledge",
  "careers",
);

const expectedFields = new Set(fields.map((field) => field.slug));
const fieldFiles = fs
  .readdirSync(fieldDir)
  .filter((file) => file.endsWith(".json"));

const errors: string[] = [];

for (const file of fieldFiles) {
  const data = JSON.parse(
    fs.readFileSync(path.join(fieldDir, file), "utf8"),
  );
  const slug = file.replace(/\.json$/, "");

  if (!expectedFields.has(slug)) {
    errors.push(`${file}: field không tồn tại`);
  }
  if (data.fieldSlug !== slug) {
    errors.push(`${file}: fieldSlug không khớp tên file`);
  }
  if (!Array.isArray(data.coreSkills) || data.coreSkills.length < 4) {
    errors.push(`${file}: coreSkills dưới 4`);
  }
  if (!Array.isArray(data.interviewThemes) || data.interviewThemes.length < 2) {
    errors.push(`${file}: interviewThemes dưới 2`);
  }
}

const careerFiles = fs
  .readdirSync(careerDir)
  .filter((file) => file.endsWith(".json"));

for (const file of careerFiles) {
  const data = JSON.parse(
    fs.readFileSync(path.join(careerDir, file), "utf8"),
  );
  const slug = file.replace(/\.json$/, "");

  if (data.careerSlug !== slug) {
    errors.push(`${file}: careerSlug không khớp tên file`);
  }
  if (!expectedFields.has(data.fieldSlug)) {
    errors.push(`${file}: fieldSlug không tồn tại`);
  }
}

console.log({
  expectedFields: expectedFields.size,
  fieldPacks: fieldFiles.length,
  careerOverrides: careerFiles.length,
  errors,
});

if (fieldFiles.length !== expectedFields.size || errors.length) {
  process.exitCode = 1;
}
