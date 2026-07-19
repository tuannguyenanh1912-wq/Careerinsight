import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getCareerCompareData } from "@/lib/career-compare-data";
import { resolveCompareSlug } from "@/lib/career-compare-routing";
import { buildCareerComparison } from "@/lib/server/career-similarity";

export const runtime = "nodejs";
export const alt = "Báo cáo so sánh nghề CareerInsight.vn";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CompareOgImage({ params }: Props) {
  const { slug } = await params;
  const careers = getCareerCompareData();
  const pair = resolveCompareSlug(slug, careers);
  if (!pair) notFound();

  const left = careers.find((career) => career.slug === pair.leftSlug);
  const right = careers.find((career) => career.slug === pair.rightSlug);
  if (!left || !right || left.slug === right.slug) notFound();

  const comparison = buildCareerComparison(left, right);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "54px 64px",
          background: "linear-gradient(135deg,#fff7fb 0%,#ffffff 48%,#ecfff5 100%)",
          color: "#111827",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 30, fontWeight: 800, color: "#a61b5b" }}>CareerInsight.vn</div>
          <div
            style={{
              border: "2px solid #bbf7d0",
              borderRadius: 999,
              padding: "12px 20px",
              color: "#047857",
              fontSize: 22,
              fontWeight: 800,
              background: "#f0fdf4",
            }}
          >
            Báo cáo so sánh nghề
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 34 }}>
          <div style={{ width: 450, textAlign: "right", fontSize: 58, lineHeight: 1.05, fontWeight: 900 }}>
            {left.title}
          </div>
          <div
            style={{
              width: 74,
              height: 74,
              borderRadius: 999,
              background: "#fdf2f8",
              color: "#be185d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 900,
              border: "2px solid #fbcfe8",
            }}
          >
            VS
          </div>
          <div style={{ width: 450, textAlign: "left", fontSize: 58, lineHeight: 1.05, fontWeight: 900 }}>
            {right.title}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}>
          <div style={{ fontSize: 25, color: "#475569", maxWidth: 760 }}>
            So sánh theo kỹ năng, lộ trình, AI, môi trường làm việc và hướng chuyển nghề phù hợp.
          </div>
          <div
            style={{
              minWidth: 210,
              borderRadius: 30,
              padding: "20px 26px",
              background: "#ecfdf5",
              border: "2px solid #86efac",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 58, fontWeight: 900, color: "#047857" }}>{comparison.similarity}%</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#065f46" }}>mức giống nhau</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
