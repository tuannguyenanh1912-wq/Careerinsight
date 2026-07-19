import type { Metadata } from "next";
import { notFound } from "next/navigation";
import fieldsData from "@/data/fields.json";
import FieldDetailPage from "@/components/fields/FieldDetailPage";

const SITE_URL = "https://careerinsight.vn";

type CareerItem = {
  slug: string;
  title: string;
  careerUrl: string;
};

type FieldItem = {
  name: string;
  slug: string;
  url: string;
  count: number;
  careers: CareerItem[];
};

const fields = fieldsData as FieldItem[];

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return fields.map((field) => ({
    slug: field.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const field = fields.find((item) => item.slug === slug);

  if (!field) {
    return {
      title: "Không tìm thấy lĩnh vực | CareerInsight.vn",
    };
  }

  return {
    title: `${field.name} | Lĩnh vực nghề nghiệp CareerInsight.vn`,
    description: `Khám phá ${field.count} nghề thuộc lĩnh vực ${field.name}: mô tả nghề, lộ trình phát triển, kỹ năng cần có và định hướng chọn nghề.`,
    alternates: {
      canonical: `${SITE_URL}${field.url}`,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: `${field.name} | CareerInsight.vn`,
      description: `Danh sách nghề thuộc lĩnh vực ${field.name} trên CareerInsight.vn.`,
      url: `${SITE_URL}${field.url}`,
      siteName: "CareerInsight.vn",
      locale: "vi_VN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${field.name} | CareerInsight.vn`,
      description: `Khám phá các nghề thuộc lĩnh vực ${field.name}.`,
    },
  };
}

export default async function FieldPage({ params }: PageProps) {
  const { slug } = await params;
  const field = fields.find((item) => item.slug === slug);

  if (!field) notFound();

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: field.name,
      description: `Danh sách nghề thuộc lĩnh vực ${field.name}.`,
      url: `${SITE_URL}${field.url}`,
      inLanguage: "vi-VN",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: field.careers.length,
        itemListElement: field.careers.map((career, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: career.title,
          url: `${SITE_URL}${career.careerUrl}`,
        })),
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
          name: "Lĩnh vực nghề nghiệp",
          item: `${SITE_URL}/linh-vuc`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: field.name,
          item: `${SITE_URL}${field.url}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `Lĩnh vực ${field.name} có bao nhiêu nghề?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Lĩnh vực ${field.name} hiện có ${field.careers.length} nghề trong thư viện CareerInsight.vn.`,
          },
        },
        {
          "@type": "Question",
          name: `Nên bắt đầu từ nghề nào trong lĩnh vực ${field.name}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Bạn nên bắt đầu bằng cách xem danh sách nghề thuộc lĩnh vực ${field.name}, so sánh môi trường làm việc, kỹ năng cần có và lộ trình phát triển của từng nghề.`,
          },
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <FieldDetailPage field={field} />
    </>
  );
}