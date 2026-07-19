import type { Metadata } from "next";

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


import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ExternalLinkPatcher from "@/components/ExternalLinkPatcher";

export const metadata: Metadata = {
  metadataBase: new URL("https://careerinsight.vn"),
  title: "CareerInsight.vn",
  description:
    "Nền tảng định hướng nghề nghiệp, lộ trình thăng tiến và dữ liệu nghề nghiệp Việt Nam.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>
        <Header />
        {children}
        <Footer />
        <ExternalLinkPatcher />
      </body>
    </html>
  );
}


