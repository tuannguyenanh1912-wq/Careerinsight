import {
  listCareerSlugs,
  loadStaticHiringCareer,
} from "../lib/hiring-plan/static-loader";

const rows = listCareerSlugs()
  .map((slug) => {
    const data = loadStaticHiringCareer(slug);
    return {
      slug,
      score: data?.seoScore ?? 0,
      indexable: data?.indexable ?? false,
      careerKnowledge: data?.careerKnowledge?.status ?? "missing",
      fieldKnowledge: data?.fieldKnowledge?.status ?? "missing",
    };
  })
  .sort((a, b) => b.score - a.score);

console.table(rows);

const failures = rows.filter((row) => !row.indexable);
console.log(`\nSEO-ready: ${rows.length - failures.length}/${rows.length}`);
if (failures.length) {
  console.log("\nCác nghề chưa đạt ngưỡng 70 điểm:");
  failures.forEach((row) => console.log(`- ${row.slug}: ${row.score}`));
}
