import { createOgImage, OG_SIZE } from "@/lib/seo/og-image";
import { getCareerOgData } from "@/lib/seo/og-data";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = "image/png";

function splitComparisonSlug(slug: string) {
  const separator = "-vs-";
  const index = slug.indexOf(separator);

  if (index === -1) return [slug, "nghe-khac"] as const;

  return [
    slug.slice(0, index),
    slug.slice(index + separator.length),
  ] as const;
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [leftSlug, rightSlug] = splitComparisonSlug(slug);

  const [left, right] = await Promise.all([
    getCareerOgData(leftSlug),
    getCareerOgData(rightSlug),
  ]);

  return createOgImage({
    eyebrow: "Công cụ so sánh nghề",
    title: `${left.name} và ${right.name}`,
    description:
      "So sánh công việc, kỹ năng, thu nhập, lộ trình phát triển và tác động của AI.",
    badge: "So sánh nghề",
    accent: "#a5124f",
  });
}
