import { NextResponse } from "next/server";
import { getCareerGrowthData } from "@/lib/career-growth/loader";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const career = await getCareerGrowthData(slug);

    if (!career) {
      return NextResponse.json(
        { error: "Không tìm thấy dữ liệu nghề.", slug },
        { status: 404 }
      );
    }

    return NextResponse.json(career);
  } catch (error) {
    console.error("[career-growth] API error:", error);

    return NextResponse.json(
      { error: "Không thể đọc dữ liệu nghề.", slug },
      { status: 500 }
    );
  }
}