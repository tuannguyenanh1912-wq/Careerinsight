import fs from "node:fs";
import path from "node:path";
import fields from "../data/fields.json";

const expected = new Set(
  fields.flatMap((field) => field.careers.map((career) => career.slug)),
);
const dir = path.join(process.cwd(), "data", "job-plans");
const files = fs.readdirSync(dir).filter((file) => file.endsWith(".json"));
const actual = new Set(files.map((file) => file.replace(/\.json$/, "")));

const missing = [...expected].filter((slug) => !actual.has(slug));
const extra = [...actual].filter((slug) => !expected.has(slug));
const invalid: string[] = [];
const taskKeys = new Set<string>();
const duplicateTaskKeys: string[] = [];

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  if (data.careerSlug !== file.replace(/\.json$/, "")) invalid.push(file);
  for (const stage of data.stages ?? []) {
    for (const task of stage.tasks ?? []) {
      if (taskKeys.has(task.key)) duplicateTaskKeys.push(task.key);
      taskKeys.add(task.key);
    }
  }
}

console.log({
  expected: expected.size,
  actual: actual.size,
  missing,
  extra,
  invalid,
  duplicateTaskKeys,
});

if (missing.length || extra.length || invalid.length || duplicateTaskKeys.length) {
  process.exitCode = 1;
}
