import { NextResponse } from "next/server";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

type GrowthYearPathItem = {
  key: string;
  years: string;
  title?: string;
  meaning?: string;
};

type GrowthYearCareer = {
  career: string;
  careerTitle?: string;
  field?: string;
  fieldSlug?: string;
  path: GrowthYearPathItem[];
};

type GrowthYearsFile = {
  version?: string;
  generatedAt?: string;
  careers: GrowthYearCareer[];
};

async function findCareerFile(dir: string, slug: string): Promise<string | null> {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isFile() && entry.name === `${slug}.json`) {
      return fullPath;
    }

    if (entry.isDirectory()) {
      const found = await findCareerFile(fullPath, slug);
      if (found) return found;
    }
  }

  return null;
}

function mergeGrowthYears(career: any, slug: string, growthYears: GrowthYearsFile) {
  const growthCareer = growthYears.careers.find((item) => item.career === slug);

  const yearMap = new Map(
    growthCareer?.path?.map((item) => [item.key, item.years]) ?? []
  );

  return {
    ...career,
    growthYearsMeta: growthCareer
      ? {
          career: growthCareer.career,
          field: growthCareer.field,
          fieldSlug: growthCareer.fieldSlug,
          source: "data/growth/growth-years-compact.json",
        }
      : null,
    path: Array.isArray(career.path)
      ? career.path.map((item: any) => ({
          ...item,
          years: yearMap.get(item.key) ?? item.years ?? "",
        }))
      : [],
  };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const careersRoot = path.join(process.cwd(), "data", "careers");
    const careerFile = await findCareerFile(careersRoot, slug);

    if (!careerFile) {
      return NextResponse.json(
        { error: "Không tìm thấy dữ liệu nghề.", slug, searchedIn: careersRoot },
        { status: 404 }
      );
    }

    const growthYearsPath = path.join(
      process.cwd(),
      "data",
      "growth",
      "growth-years-compact.json"
    );

    const [careerRaw, growthYearsRaw] = await Promise.all([
      readFile(careerFile, "utf8"),
      readFile(growthYearsPath, "utf8"),
    ]);

    const career = JSON.parse(careerRaw);
    const growthYears = JSON.parse(growthYearsRaw) as GrowthYearsFile;

    return NextResponse.json(mergeGrowthYears(career, slug, growthYears));
  } catch (error) {
    console.error("[career-growth] API error:", error);

    return NextResponse.json(
      { error: "Không thể đọc dữ liệu nghề hoặc dữ liệu thời gian.", slug },
      { status: 500 }
    );
  }
}
