/**
 * Tạo bộ khung data/job-plans từ data/fields.json.
 *
 * Chạy:
 *   npx tsx scripts/generate-job-plans.ts
 *
 * Script không ghi đè file đã tồn tại, trừ khi truyền --force.
 */
import fs from "node:fs";
import path from "node:path";
import fields from "../data/fields.json";

const force = process.argv.includes("--force");
const outputDir = path.join(process.cwd(), "data", "job-plans");
fs.mkdirSync(outputDir, { recursive: true });

for (const field of fields) {
  for (const career of field.careers) {
    const output = path.join(outputDir, `${career.slug}.json`);
    if (fs.existsSync(output) && !force) continue;

    const data = {
      version: 1,
      careerSlug: career.slug,
      careerTitle: career.title,
      careerUrl: career.careerUrl,
      fieldSlug: field.slug,
      fieldName: field.name,
      fieldUrl: field.url,
      profile: {
        portfolioPriority: "medium",
        certificatePriority: "medium",
        linkedinPriority: "medium",
        networkingPriority: "medium",
        englishPriority: "medium",
        practicalEvidencePriority: "high"
      },
      targetLevels: [
        { key: "intern", label: "Thực tập sinh / học việc" },
        { key: "fresher", label: "Fresher / nhân viên mới" },
        { key: "junior", label: "Junior / nhân viên chính thức" },
        { key: "senior", label: "Senior / chuyên viên cấp cao" },
        { key: "lead", label: "Trưởng nhóm / quản lý nhỏ" }
      ],
      weaknesses: [],
      evidence: [],
      stages: [],
      interviewFocus: [],
      applicationChannels: [],
      commonMistakes: []
    };

    fs.writeFileSync(output, JSON.stringify(data, null, 2) + "\n", "utf8");
  }
}
