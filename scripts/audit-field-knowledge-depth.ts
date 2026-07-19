import fs from "node:fs";
import path from "node:path";
import fields from "../data/fields.json";

const dir = path.join(process.cwd(), "data", "career-knowledge", "fields");
const files = fs.readdirSync(dir).filter((file) => file.endsWith(".json"));
const errors: string[] = [];
const warnings: string[] = [];

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  if (data.status !== "ready") errors.push(`${file}: status chưa ready`);
  if ((data.employerMindset ?? "").length < 180) errors.push(`${file}: employerMindset quá ngắn`);
  if ((data.hiringSignals ?? []).length < 6) errors.push(`${file}: hiringSignals dưới 6`);
  if ((data.fitSignals ?? []).length < 5) errors.push(`${file}: fitSignals dưới 5`);
  if ((data.avoidSignals ?? []).length < 4) errors.push(`${file}: avoidSignals dưới 4`);
  if ((data.coreSkills ?? []).length < 4) errors.push(`${file}: coreSkills dưới 4`);
  if ((data.evidencePrinciples ?? []).length < 5) errors.push(`${file}: evidencePrinciples dưới 5`);
  if ((data.interviewThemes ?? []).length < 3) errors.push(`${file}: interviewThemes dưới 3`);
  if ((data.commonFailures ?? []).length < 5) errors.push(`${file}: commonFailures dưới 5`);
  if ((data.portfolioGuidance?.recommendedContents ?? []).length < 4) errors.push(`${file}: portfolio dưới 4`);
  if ((data.aiGuidance?.preparation ?? []).length < 3) errors.push(`${file}: AI preparation dưới 3`);
  if ((data.careerSwitchGuidance ?? []).length < 4) errors.push(`${file}: careerSwitch dưới 4`);
  if ((data.first90DaysFocus ?? []).length < 4) errors.push(`${file}: first90Days dưới 4`);
  const keys = new Set<string>();
  for (const skill of data.coreSkills ?? []) {
    if (keys.has(skill.key)) errors.push(`${file}: trùng skill key ${skill.key}`);
    keys.add(skill.key);
    if ((skill.summary ?? "").length < 70) warnings.push(`${file}: summary ngắn ${skill.key}`);
    if ((skill.examples ?? []).length < 2) errors.push(`${file}: examples dưới 2 ${skill.key}`);
  }
}

console.log({ expectedFields: fields.length, fieldPacks: files.length, errors: errors.length, warnings: warnings.length, errorDetails: errors, warningDetails: warnings });
if (files.length !== fields.length || errors.length) process.exitCode = 1;
