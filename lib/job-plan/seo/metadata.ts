import type { Metadata } from "next";
import type { JobPlanData } from "@/types/job-plan";

const SITE_URL = "https://careerinsight.vn";
const BASE_PATH = "/cong-cu/ke-hoach-xin-viec";

export function buildJobPlanMetadata(plan: JobPlanData): Metadata {
  const title = `Kế hoạch xin việc ${plan.careerTitle} | CareerInsight.vn`;
  const description =
    `Checklist xin việc ${plan.careerTitle}: CV, kỹ năng, bằng chứng năng lực, ` +
    `phỏng vấn, kênh ứng tuyển và lộ trình cá nhân hóa.`;
  const url = `${SITE_URL}${BASE_PATH}/${plan.careerSlug}`;
  const image = `${SITE_URL}/images/og/ke-hoach-xin-viec.jpg`;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: "CareerInsight.vn",
      locale: "vi_VN",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
