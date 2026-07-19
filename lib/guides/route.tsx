import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuidePage from "@/components/guides/GuidePage";
import { getGuide, getGuidesByHub } from "./registry";
import { buildGuideMetadata } from "./seo";
import { buildGuideJsonLd } from "./schema";
import type { GuideHubSlug } from "./types";

export type GuideRoutePageProps = {
  params: Promise<{ slug: string }>;
};

export function createGuideRoute(hubSlug: GuideHubSlug) {
  function generateStaticParams() {
    return getGuidesByHub(hubSlug).map((guide) => ({ slug: guide.slug }));
  }

  async function generateMetadata({
    params,
  }: GuideRoutePageProps): Promise<Metadata> {
    const { slug } = await params;
    const guide = getGuide(hubSlug, slug);

    if (!guide) {
      return {
        title: "Không tìm thấy hướng dẫn | CareerInsight.vn",
        robots: { index: false, follow: false },
      };
    }

    return buildGuideMetadata(guide);
  }

  async function Page({ params }: GuideRoutePageProps) {
    const { slug } = await params;
    const guide = getGuide(hubSlug, slug);

    if (!guide) notFound();

    const jsonLd = buildGuideJsonLd(guide);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <GuidePage guide={guide} />
      </>
    );
  }

  return { generateStaticParams, generateMetadata, Page };
}
