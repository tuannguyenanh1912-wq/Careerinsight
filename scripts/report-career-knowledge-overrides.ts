import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "data", "career-knowledge", "careers");
const files = fs.readdirSync(dir).filter((file) => file.endsWith(".json"));
const rows = files.map((file) => {
  const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  return {
    careerSlug: data.careerSlug,
    careerTitle: data.careerTitle,
    fieldSlug: data.fieldSlug,
    status: data.status,
    skills: data.keySkills.length,
    evidence: data.evidence.length,
    interview: data.interview.length,
    failures: data.commonFailures.length,
  };
});
console.table(rows);
