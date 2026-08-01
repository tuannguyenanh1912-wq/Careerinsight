import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";

import "./globals.css";
import "../styles/variables.css";
import "../styles/base.css";
import "../styles/header.css";
import "../styles/footer.css";
import "../styles/home.css";
import "../styles/career.css";
import "../styles/fields.css";
import "../styles/careers-index.css";
import "../styles/field-detail.css";
import "../styles/hub.css";
import "../styles/tools.css";
import "../styles/career-tool.css";
import "../styles/career-compare-tool.css";
import "../styles/career-compare-experience.css";
import "../styles/career-growth-tool.css";
import "../styles/career-change-tool.css";
import "../styles/hiring-plan-tool.css";
import "@/styles/ai-career-tool.css";
import "@/styles/guide.css";
import "@/styles/search.css";
import "@/styles/not-found.css";
import "@/styles/breadcrumb.css";
import "@/styles/career-insights.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ExternalLinkPatcher from "@/components/ExternalLinkPatcher";

export const metadata: Metadata = {
  metadataBase: new URL("https://careerinsight.vn"),
  title: "CareerInsight.vn",
  description:
    "Hệ thống tri thức nghề nghiệp chuyên sâu, hỗ trợ định hướng, thích nghi và phát triển sự nghiệp cho người Việt.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
        <ExternalLinkPatcher />

        {/* Google Analytics */}
        <GoogleAnalytics gaId="G-V60LBNLT5J" />
      </body>
    </html>
  );
}