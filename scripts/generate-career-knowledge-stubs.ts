import fs from "node:fs";
import path from "node:path";
import fields from "../data/fields.json";

const outputDir = path.join(
  process.cwd(),
  "data",
  "career-knowledge",
  "careers",
);
const force = process.argv.includes("--force");

fs.mkdirSync(outputDir, { recursive: true });

for (const field of fields) {
  for (const career of field.careers) {
    const output = path.join(outputDir, `${career.slug}.json`);
    if (fs.existsSync(output) && !force) continue;

    const data = {
      version: 1,
      careerSlug: career.slug,
      careerTitle: career.title,
      fieldSlug: field.slug,
      status: "draft",
      reviewedAt: new Date().toISOString().slice(0, 10)
    };

    fs.writeFileSync(
      output,
      JSON.stringify(data, null, 2) + "\n",
      "utf8",
    );
  }
}
