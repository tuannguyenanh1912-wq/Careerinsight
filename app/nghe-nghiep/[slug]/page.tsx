import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CareerPageClient from "@/components/career/CareerPageClient";
import { getAllCareerSlugs, getCareerBySlug } from "@/lib/careers";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const SITE_URL = "https://careerinsight.vn";
const SITE_NAME = "CareerInsight.vn";

export function generateStaticParams() {
  return getAllCareerSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const career = getCareerBySlug(slug);

  if (!career) {
    return {
      title: `Không tìm thấy nghề | ${SITE_NAME}`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const url = `${SITE_URL}/nghe-nghiep/${slug}`;
  const title = `${career.title} là gì? Lộ trình, kỹ năng, thu nhập và tác động AI`;
  const description =
    career.lead ||
    `Tìm hiểu nghề ${career.title}: vị trí việc làm, kỹ năng, chứng chỉ, lộ trình thăng tiến, thị trường lao động và tác động của AI.`;

  return {
    title,
    description,
    keywords: [
      career.title,
      `nghề ${career.title}`,
      `lộ trình nghề ${career.title}`,
      `kỹ năng ${career.title}`,
      `thu nhập ${career.title}`,
      `AI ảnh hưởng nghề ${career.title}`,
      career.context?.field || "",
      "CareerInsight.vn",
      "định hướng nghề nghiệp",
      "dữ liệu nghề nghiệp Việt Nam",
    ].filter(Boolean),
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "vi_VN",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CareerPage({ params }: PageProps) {
  const { slug } = await params;
  const career = getCareerBySlug(slug);

  if (!career) notFound();

  const url = `${SITE_URL}/nghe-nghiep/${slug}`;
  const fieldUrl = career.context?.fieldUrl
    ? `${SITE_URL}${career.context.fieldUrl}`
    : undefined;

  const description =
    career.lead ||
    `Tìm hiểu nghề ${career.title}: vị trí việc làm, kỹ năng, chứng chỉ, lộ trình thăng tiến, thị trường lao động và tác động của AI.`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Occupation",
      name: career.title,
      description,
      occupationalCategory: career.context?.field,
      url,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Trang chủ",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Nghề nghiệp",
          item: `${SITE_URL}/nghe-nghiep`,
        },
        ...(career.context?.field
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: career.context.field,
                item: fieldUrl || `${SITE_URL}/linh-vuc`,
              },
              {
                "@type": "ListItem",
                position: 4,
                name: career.title,
                item: url,
              },
            ]
          : [
              {
                "@type": "ListItem",
                position: 3,
                name: career.title,
                item: url,
              },
            ]),
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: (career.faq || []).map((item) => ({
        "@type": "Question",
        name: item[0],
        acceptedAnswer: {
          "@type": "Answer",
          text: item[1],
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `${career.title}: lộ trình thăng tiến, vị trí việc làm, kỹ năng và tương lai nghề nghiệp`,
      description,
      inLanguage: "vi-VN",
      url,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
      author: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
      about: [
        {
          "@type": "Thing",
          name: career.title,
        },
        ...(career.context?.field
          ? [
              {
                "@type": "Thing",
                name: career.context.field,
                url: fieldUrl,
              },
            ]
          : []),
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <CareerPageClient career={career} />
    </>
  );
}