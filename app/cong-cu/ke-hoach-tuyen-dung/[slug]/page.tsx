import type { Metadata } from "next";
import { notFound } from "next/navigation";

import HiringPlanCareerPage from "@/components/tools/hiring-plan/HiringPlanCareerPage";
import {
  getStaticHiringSlugs,
  loadStaticHiringCareer,
} from "@/lib/hiring-plan/static-loader";
import { buildHiringPlanMetadata } from "@/lib/hiring-plan/seo";
import { buildHiringPlanSchemas } from "@/lib/hiring-plan/schema";
import "@/styles/hiring-plan-tool.css";
import "@/styles/hiring-plan-seo.css";

export const dynamicParams = true;
export const revalidate = 86400;

export function generateStaticParams() {
  return getStaticHiringSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = loadStaticHiringCareer(slug);
  if (!data) return {};
  return buildHiringPlanMetadata(data);
}

export default async function HiringPlanCareerRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = loadStaticHiringCareer(slug);
  if (!data) notFound();

  const schemas = buildHiringPlanSchemas(data);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <HiringPlanCareerPage data={data} />
    </>
  );
}
