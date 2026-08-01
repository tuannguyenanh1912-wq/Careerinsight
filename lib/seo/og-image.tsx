import { ImageResponse } from "next/og";

export const OG_SIZE = {
  width: 1200,
  height: 630,
} as const;

type OgImageProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  accent?: string;
  badge?: string;
};

export function createOgImage({
  eyebrow = "CareerInsight.vn",
  title,
  description,
  accent = "#c2185b",
  badge,
}: OgImageProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #fff7fb 0%, #ffffff 46%, #f8edf4 100%)",
          color: "#20151b",
          fontFamily:
            "Arial, Helvetica, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            right: -130,
            top: -170,
            borderRadius: "50%",
            background: `${accent}18`,
          }}
        />

        <div
          style={{
            position: "absolute",
            width: 280,
            height: 280,
            right: 90,
            bottom: -120,
            borderRadius: "50%",
            background: `${accent}12`,
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 18,
            background: accent,
          }}
        />

        <div
          style={{
            width: "100%",
            padding: "64px 78px 58px 84px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                fontSize: 25,
                fontWeight: 800,
                color: accent,
                letterSpacing: "0.03em",
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: accent,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 23,
                  fontWeight: 900,
                }}
              >
                CI
              </div>
              {eyebrow}
            </div>

            <div
              style={{
                maxWidth: 960,
                fontSize: title.length > 72 ? 54 : title.length > 50 ? 62 : 70,
                lineHeight: 1.08,
                fontWeight: 900,
                letterSpacing: "-0.035em",
              }}
            >
              {title}
            </div>

            {description ? (
              <div
                style={{
                  maxWidth: 920,
                  fontSize: 29,
                  lineHeight: 1.36,
                  color: "#66545d",
                  fontWeight: 500,
                }}
              >
                {description}
              </div>
            ) : null}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 23,
              color: "#6f5b65",
              fontWeight: 700,
            }}
          >
            <div>Hiểu nghề đúng hơn trước khi chọn đường đi</div>

            {badge ? (
              <div
                style={{
                  display: "flex",
                  padding: "12px 20px",
                  borderRadius: 999,
                  border: `2px solid ${accent}35`,
                  background: "#ffffffcc",
                  color: accent,
                  fontSize: 21,
                  fontWeight: 800,
                }}
              >
                {badge}
              </div>
            ) : (
              <div style={{ color: accent }}>careerinsight.vn</div>
            )}
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
