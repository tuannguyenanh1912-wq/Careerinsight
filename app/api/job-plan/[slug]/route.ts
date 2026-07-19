import { NextResponse } from "next/server";
import { getJobPlanBySlug } from "@/lib/job-plan/loader";


export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const plan = getJobPlanBySlug(slug);

  if (!plan) {
    return NextResponse.json(
      { error: "Không tìm thấy dữ liệu kế hoạch xin việc cho nghề này." },
      { status: 404 },
    );
  }

  return NextResponse.json(plan, {
    headers: {
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
