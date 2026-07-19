"use client";

import { useEffect, useRef } from "react";

export default function CareerCompareTracker({
  leftSlug,
  rightSlug,
  canonicalPath,
  tier,
  seoScore,
}: {
  leftSlug: string;
  rightSlug: string;
  canonicalPath: string;
  tier: string;
  seoScore: number;
}) {
  const sentView = useRef(false);

  useEffect(() => {
    if (sentView.current) return;
    sentView.current = true;

    sendCompareEvent({
      event: "view",
      leftSlug,
      rightSlug,
      path: canonicalPath,
      tier,
      seoScore,
    });
  }, [canonicalPath, leftSlug, rightSlug, seoScore, tier]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const control = target?.closest("a,button") as HTMLElement | null;
      if (!control) return;

      const text = (control.textContent || "").toLowerCase();
      const href = control instanceof HTMLAnchorElement ? control.href : "";

      let type = "";
      if (text.includes("xuất pdf") || text.includes("in / lưu pdf")) type = "pdf";
      else if (text.includes("chia sẻ") || text.includes("sao chép liên kết")) type = "share";
      else if (text.includes("làm bài định hướng")) type = "guidance_click";
      else if (href.includes("/cong-cu/so-sanh-nghe/") && text.includes("so sánh")) type = "related_click";

      if (!type) return;

      sendCompareEvent({
        event: type,
        leftSlug,
        rightSlug,
        path: canonicalPath,
        tier,
        seoScore,
      });
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [canonicalPath, leftSlug, rightSlug, seoScore, tier]);

  return null;
}

function sendCompareEvent(payload: {
  event: string;
  leftSlug: string;
  rightSlug: string;
  path: string;
  tier: string;
  seoScore: number;
}) {
  const body = JSON.stringify({ ...payload, source: "careerinsight-web" });

  if (typeof navigator !== "undefined" && "sendBeacon" in navigator) {
    const blob = new Blob([body], { type: "application/json" });
    navigator.sendBeacon("/api/career-compare-analytics", blob);
    return;
  }

  fetch("/api/career-compare-analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => undefined);
}
