import fs from "node:fs";
import path from "node:path";
const dir = path.join(process.cwd(), "data", "career-knowledge", "fields");
const rows = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((file) => {
  const d = JSON.parse(fs.readFileSync(path.join(dir,file),"utf8"));
  return { fieldSlug:d.fieldSlug, hiringSignals:d.hiringSignals.length, fitSignals:d.fitSignals.length, avoidSignals:d.avoidSignals.length, coreSkills:d.coreSkills.length, interviewThemes:d.interviewThemes.length, commonFailures:d.commonFailures.length, status:d.status };
});
console.table(rows);
