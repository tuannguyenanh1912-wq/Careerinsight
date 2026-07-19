import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import CareerCompareTool from "@/components/tools/CareerCompareTool";
import CareerCompareTracker from "@/components/tools/CareerCompareTracker";
import CareerCompareFinalCta from "@/components/tools/CareerCompareFinalCta";
import CareerCompareShareActions from "@/components/tools/CareerCompareShareActions";
import { getCareerCompareData } from "@/lib/career-compare-data";
import {
  buildCompareDescription,
  buildCompareJsonLd,
  buildCompareTitle,
} from "@/lib/career-compare-seo";
import { getStaticCompareParams } from "@/lib/career-compare-seo-tier";
import { buildCompareExperienceContent } from "@/lib/career-compare-experience";
import { getCachedCareerComparePageData } from "@/lib/server/career-compare-cache";

const SITE_URL = "https://careerinsight.vn";

export const revalidate = 86400;
export const runtime = "nodejs";
export const dynamicParams = true;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getStaticCompareParams(getCareerCompareData());
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolved = await getCachedCareerComparePageData(slug);

  if (!resolved) {
    return {
      title: "So sánh nghề | CareerInsight.vn",
      robots: { index: false, follow: true },
    };
  }

  const { left, right, canonicalPath, seoDecision } = resolved;
  const title = buildCompareTitle(left, right);
  const description = buildCompareDescription(left, right);
  const canonical = `${SITE_URL}${canonicalPath}`;

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: seoDecision.index, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "CareerInsight.vn",
      locale: "vi_VN",
      type: "article",
      images: [
        {
          url: `${canonical}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${canonical}/opengraph-image`],
    },
  };
}

export default async function CareerComparePairPage({ params }: PageProps) {
  const { slug } = await params;
  const resolved = await getCachedCareerComparePageData(slug);
  if (!resolved) notFound();

  const {
    careers,
    fields,
    left,
    right,
    comparison,
    relatedPairs,
    canonicalPath,
    seoDecision,
  } = resolved;

  if (canonicalPath.split("/").filter(Boolean).at(-1) !== slug) {
    redirect(canonicalPath);
  }

  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const title = buildCompareTitle(left, right);
  const experience = buildCompareExperienceContent({ left, right, comparison });
  const schema = buildCompareJsonLd({
    siteUrl: SITE_URL,
    canonicalPath,
    left,
    right,
    comparison,
    relatedPairs,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <CareerCompareTracker
        leftSlug={left.slug}
        rightSlug={right.slug}
        canonicalPath={canonicalPath}
        tier={seoDecision.tier}
        seoScore={seoDecision.seoScore}
      />

      <CareerCompareTool
        careers={careers}
        fields={fields}
        initialLeftSlug={left.slug}
        initialRightSlug={right.slug}
        resultFirst
        footerSlot={
    <>
      <div className="ci-section-head">
        <span className="ci-final-kicker">Lưu kết quả</span>
        <p>Bạn có thể tải PDF hoặc chia sẻ báo cáo này để xem lại sau.</p>
      </div>

      <CareerCompareShareActions
        title={title}
        url={canonicalUrl}
        summary={experience.printSummary}
      />
      </>
      }
      />

           {relatedPairs.length ? (
        <section className="ci-compare-tool-related ci-related-comparisons-wrap">
          <div className="ci-popular-section ci-related-comparisons">
            <div className="ci-section-head">
              <h2>Các so sánh liên quan</h2>
              <p>
                Tiếp tục xem những cặp nghề gần với {left.title} hoặc{" "}
                {right.title} để nhìn rõ hơn các lựa chọn nghề nghiệp liền kề.
              </p>
            </div>

            <div className="ci-popular-grid">
              {relatedPairs.map((pair) => (
                <Link
                  className="ci-popular-card ci-popular-pair"
                  href={pair.href}
                  key={pair.href}
                >
                  <b>{pair.title}</b>
                  <small>{pair.reason}</small>
                  <span className="ci-related-score">{pair.scoreLabel}</span>
                  <span>So sánh →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CareerCompareTool
        careers={careers}
        fields={fields}
        initialLeftSlug={left.slug}
        initialRightSlug={right.slug}
        pickerOnly
      />

      <CareerCompareFinalCta
        title={experience.finalCtaTitle}
        text={experience.finalCtaText}
        leftTitle={left.title}
        leftUrl={left.url}
        rightTitle={right.title}
        rightUrl={right.url}
      />
    </>
  );
}
