import { NextResponse } from "next/server";
import { getCachedCareerComparisonBySlugs } from "@/lib/server/career-compare-cache";

export const runtime = "nodejs";
export const revalidate = 86400;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const left = searchParams.get("left") || "";
  const right = searchParams.get("right") || "";

  if (!left || !right) {
    return NextResponse.json(
      { error: "Missing left or right career slug." },
      { status: 400 },
    );
  }

  const comparison = await getCachedCareerComparisonBySlugs(left, right);

  if (!comparison) {
    return NextResponse.json(
      { error: "Invalid career comparison." },
      { status: 400 },
    );
  }

  return NextResponse.json(comparison, {
    headers: {
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
