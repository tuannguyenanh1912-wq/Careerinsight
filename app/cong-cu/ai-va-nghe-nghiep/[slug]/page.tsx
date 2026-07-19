import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AiCareerTool from "@/components/tools/ai-career/AiCareerTool";
import { findAiCareer, loadAiCareerFields, loadAllAiCareerProfiles } from "@/lib/ai-career/loaders";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return loadAiCareerFields().flatMap((f) => f.careers).map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const found = findAiCareer(slug); if (!found) return {};
  const title = `AI ảnh hưởng nghề ${found.career.title} như thế nào?`;
  const description = found.profile?.lead || `Đánh giá tác động của AI đến nghề ${found.career.title}, phần việc dễ tự động hóa và kỹ năng cần chuẩn bị.`;
  return { title: `${title} | CareerInsight.vn`, description, alternates: { canonical: `/cong-cu/ai-va-nghe-nghiep/${slug}` }, openGraph: { title, description, url: `/cong-cu/ai-va-nghe-nghiep/${slug}`, type: "article" } };
}
export default async function Page({ params }: Props) {
  const { slug } = await params; const found = findAiCareer(slug); if (!found) notFound();
  return <AiCareerTool fields={loadAiCareerFields()} profiles={loadAllAiCareerProfiles()} initialCareerSlug={slug} />;
}
