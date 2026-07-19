import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getGuide } from "@/lib/guides/registry";

export const runtime = "edge";
export const alt = "Hướng dẫn phát triển nghề nghiệp CareerInsight.vn";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function OpenGraphImage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide("phat-trien-nghe-nghiep", slug);

  if (!guide) {
    notFound();
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #fffafd 0%, #fff0f7 62%, #f5c9da 100%)",
          color: "#182233",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#9f2958",
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          PHÁT TRIỂN &amp; THĂNG TIẾN
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              maxWidth: 1000,
              fontSize: 64,
              lineHeight: 1.08,
              fontWeight: 800,
            }}
          >
            {guide.title}
          </div>

          <div
            style={{
              display: "flex",
              maxWidth: 980,
              fontSize: 27,
              lineHeight: 1.45,
              color: "#334155",
            }}
          >
            {guide.summary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#5b6779",
          }}
        >
          <span>CareerInsight.vn</span>
          <span>Phát triển nghề nghiệp</span>
        </div>
      </div>
    ),
    size,
  );
}
