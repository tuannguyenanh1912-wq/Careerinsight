import { createOgImage, OG_SIZE } from "@/lib/seo/og-image";
import { getCareerOgData } from "@/lib/seo/og-data";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const career = await getCareerOgData(slug);

  return createOgImage({
    eyebrow: "Thư viện nghề CareerInsight.vn",
    title: career.name,
    description: career.description,
    badge: career.field || "Lộ trình • Kỹ năng • Thu nhập • AI",
  });
}
