import type { Metadata } from "next";

import type { StaticHiringCareerData } from "./static-loader";
import { uniqueStrings } from "./static-loader";

const SITE_URL = "https://careerinsight.vn";

export function getHiringPlanCanonical(slug: string): string {
  return `${SITE_URL}/cong-cu/ke-hoach-tuyen-dung/${slug}`;
}

export function buildHiringPlanMetadata(data: StaticHiringCareerData): Metadata {
  const { profile, indexable } = data;
  const canonical = getHiringPlanCanonical(profile.slug);
  const title = `Kế hoạch tuyển dụng ${profile.title}: JD, phỏng vấn và tìm ứng viên`;
  const description = truncate(
    `Tạo kế hoạch tuyển dụng ${profile.title} gồm chân dung ứng viên, JD tham khảo, tiêu chí sàng lọc, câu hỏi phỏng vấn, kênh tìm ứng viên và kế hoạch onboarding.`,
    158,
  );

  const keywords = uniqueStrings([
    `kế hoạch tuyển dụng ${profile.title}`,
    `JD ${profile.title}`,
    `tuyển ${profile.title}`,
    `phỏng vấn ${profile.title}`,
    `câu hỏi phỏng vấn ${profile.title}`,
    `mô tả công việc ${profile.title}`,
    profile.context.field,
  ]);

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    robots: {
      index: indexable,
      follow: true,
      googleBot: {
        index: indexable,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: "CareerInsight.vn",
      url: canonical,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).trimEnd()}…`;
}
