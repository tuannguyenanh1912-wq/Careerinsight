import { createOgImage, OG_SIZE } from "@/lib/seo/og-image";
import { getGuideTitle } from "@/lib/seo/og-data";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return createOgImage({
    eyebrow: "Phát triển nghề nghiệp",
    title: getGuideTitle(slug),
    description:
      "Hướng dẫn thực tế, có cấu trúc rõ ràng và liên kết với dữ liệu nghề nghiệp.",
    badge: "CareerInsight.vn",
    accent: "#8d1650",
  });
}
