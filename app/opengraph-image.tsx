import { createOgImage, OG_SIZE } from "@/lib/seo/og-image";

export const runtime = "nodejs";
export const alt = "CareerInsight.vn - Hiểu nghề đúng hơn trước khi chọn đường đi";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    title: "Hiểu nghề đúng hơn trước khi chọn đường đi",
    description:
      "Khám phá nghề nghiệp, so sánh lựa chọn, hiểu lộ trình thăng tiến, thu nhập, kỹ năng và tác động của AI.",
    badge: "177+ nghề • 20 lĩnh vực",
  });
}
