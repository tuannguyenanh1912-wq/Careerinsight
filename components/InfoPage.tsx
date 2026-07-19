import Link from "next/link";

type InfoPageProps = {
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export default function InfoPage({
  title,
  description,
  ctaHref = "/",
  ctaLabel = "Quay lại trang chủ",
}: InfoPageProps) {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1rem",
        background: "#fbfbfc",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "720px",
          padding: "2rem",
          borderRadius: "24px",
          background: "#fff",
          border: "1px solid #e8dce3",
          boxShadow: "0 12px 34px rgba(17, 24, 39, 0.04)",
          textAlign: "center",
        }}
      >
        <p style={{ margin: 0, fontSize: "0.95rem", fontWeight: 800, color: "#cf3f74" }}>
          CareerInsight.vn
        </p>
        <h1 style={{ margin: "0.6rem 0 0.8rem", fontSize: "2rem", color: "#111827" }}>
          {title}
        </h1>
        <p style={{ margin: 0, color: "#4b5563", lineHeight: 1.7 }}>{description}</p>
        <Link
          href={ctaHref}
          style={{
            display: "inline-flex",
            marginTop: "1.25rem",
            padding: "0.8rem 1.2rem",
            borderRadius: "999px",
            background: "linear-gradient(135deg, #cf3f74, #9f2958)",
            color: "#fff",
            fontWeight: 800,
            textDecoration: "none",
          }}
        >
          {ctaLabel}
        </Link>
      </section>
    </main>
  );
}
