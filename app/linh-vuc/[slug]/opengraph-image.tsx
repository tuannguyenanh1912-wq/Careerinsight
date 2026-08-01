import { createOgImage, OG_SIZE } from "@/lib/seo/og-image";
import { getFieldOgData } from "@/lib/seo/og-data";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const field = await getFieldOgData(slug);

  return createOgImage({
    eyebrow: "Lĩnh vực nghề nghiệp",
    title: field.name,
    description: field.description,
    badge: "Khám phá nghề trong lĩnh vực",
    accent: "#8b1d5a",
  });
}
