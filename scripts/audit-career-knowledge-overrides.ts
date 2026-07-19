import fs from "node:fs";
import path from "node:path";
import fields from "../data/fields.json";

const expected = new Map<string, string>();
for (const field of fields) {
  for (const career of field.careers) {
    expected.set(career.slug, field.slug);
  }
}

const dir = path.join(process.cwd(), "data", "career-knowledge", "careers");
const files = fs.readdirSync(dir).filter((file) => file.endsWith(".json"));
const errors: string[] = [];
const stats = { ready: 0, review: 0, draft: 0 };

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  const slug = file.replace(/\.json$/, "");

  if (!expected.has(slug)) errors.push(`${file}: slug không tồn tại trong fields.json`);
  if (data.careerSlug !== slug) errors.push(`${file}: careerSlug không khớp`);
  if (expected.get(slug) !== data.fieldSlug) errors.push(`${file}: fieldSlug không khớp`);

  stats[data.status as "ready" | "review" | "draft"] += 1;

  if ((data.positioning ?? "").length < 140) errors.push(`${file}: positioning quá ngắn`);
  if ((data.employerExpectations ?? []).length < 5) errors.push(`${file}: employerExpectations dưới 5`);
  if ((data.fitSignals ?? []).length < 4) errors.push(`${file}: fitSignals dưới 4`);
  if ((data.avoidSignals ?? []).length < 4) errors.push(`${file}: avoidSignals dưới 4`);
  if ((data.keySkills ?? []).length < 4) errors.push(`${file}: keySkills dưới 4`);
  if ((data.evidence ?? []).length < 3) errors.push(`${file}: evidence dưới 3`);
  if ((data.interview ?? []).length < 3) errors.push(`${file}: interview dưới 3`);
  if ((data.commonFailures ?? []).length < 5) errors.push(`${file}: commonFailures dưới 5`);
  if ((data.careerSwitchGuidance ?? []).length < 4) errors.push(`${file}: careerSwitch dưới 4`);
  if ((data.first90DaysFocus ?? []).length < 4) errors.push(`${file}: first90Days dưới 4`);

  const skillKeys = new Set<string>();
  for (const skill of data.keySkills ?? []) {
    if (skillKeys.has(skill.key)) errors.push(`${file}: trùng skill key ${skill.key}`);
    skillKeys.add(skill.key);
    if ((skill.examples ?? []).length < 2) errors.push(`${file}: skill examples dưới 2`);
  }
}

const missing = [...expected.keys()].filter((slug) => !files.includes(`${slug}.json`));
if (missing.length) errors.push(`Thiếu ${missing.length} file: ${missing.join(", ")}`);

console.log({
  expected: expected.size,
  actual: files.length,
  status: stats,
  errors: errors.length,
  details: errors,
});

if (files.length !== expected.size || errors.length) {
  process.exitCode = 1;
}
