import { NextResponse } from "next/server";

export const runtime = "nodejs";

type CompareAnalyticsEvent = {
  event?: string;
  leftSlug?: string;
  rightSlug?: string;
  path?: string;
  tier?: string;
  seoScore?: number;
  source?: string;
};

const ALLOWED_EVENTS = new Set([
  "view",
  "pdf",
  "share",
  "copy_link",
  "guidance_click",
  "related_click",
]);

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as CompareAnalyticsEvent;
    const event = String(payload.event || "");

    if (!ALLOWED_EVENTS.has(event)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    // Phase 2 chỉ ghi nhận event ở server log để không thêm dependency DB.
    // Sau này có thể thay bằng GA4, Plausible, PostHog, Supabase hoặc bảng riêng.
    console.info("[career-compare-event]", {
      event,
      leftSlug: payload.leftSlug || "",
      rightSlug: payload.rightSlug || "",
      path: payload.path || "",
      tier: payload.tier || "",
      seoScore: payload.seoScore ?? null,
      source: payload.source || "careerinsight-web",
      at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
