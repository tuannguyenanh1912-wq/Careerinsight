"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import OrganizationChart, {
  type OrganizationChartNodeView,
} from "@/components/career-insights/OrganizationChart";

type Props = {
  articleTitle: string;
  articleHref: string;
  heading: string;
  description?: string;
  nodes: OrganizationChartNodeView[];
};

const MIN_SCALE = 0.6;
const MAX_SCALE = 1.6;
const SCALE_STEP = 0.1;

export default function OrganizationChartViewer({
  articleTitle,
  articleHref,
  heading,
  description,
  nodes,
}: Props) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const updateHeight = () => setContentHeight(content.scrollHeight * scale);
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(content);
    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [scale]);

  function clampScale(value: number) {
    return Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  }

  function fitWidth() {
    const stage = stageRef.current;
    const content = contentRef.current;
    if (!stage || !content) return;

    const availableWidth = stage.clientWidth - 32;
    const naturalWidth = content.scrollWidth;
    if (!naturalWidth) return;

    setScale(clampScale(availableWidth / naturalWidth));
    stage.scrollTo({ left: 0, top: 0, behavior: "smooth" });
  }

  async function openFullscreen() {
    const element = document.documentElement;
    if (!document.fullscreenElement) {
      await element.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  }

  return (
    <main id="ci-career-insights" className="ci-org-viewer-page">
      <header className="ci-org-viewer-header">
        <div>
          <Link className="ci-org-viewer-back" href={articleHref}>
            ← Quay lại bài viết
          </Link>
          <p className="ci-org-viewer-kicker">Sơ đồ tổ chức</p>
          <h1>{articleTitle}</h1>
          <p>{description ?? "Mô hình tổ chức mang tính tham khảo và có thể thay đổi theo quy mô doanh nghiệp."}</p>
        </div>

        <div className="ci-org-viewer-toolbar" aria-label="Điều khiển sơ đồ">
          <button
            type="button"
            onClick={() => setScale((value) => clampScale(value - SCALE_STEP))}
            aria-label="Thu nhỏ sơ đồ"
          >
            −
          </button>
          <span>{Math.round(scale * 100)}%</span>
          <button
            type="button"
            onClick={() => setScale((value) => clampScale(value + SCALE_STEP))}
            aria-label="Phóng to sơ đồ"
          >
            +
          </button>
          <button type="button" onClick={fitWidth}>Vừa chiều rộng</button>
          <button type="button" onClick={() => setScale(1)}>100%</button>
          <button type="button" onClick={openFullscreen}>Toàn màn hình</button>
        </div>
      </header>

      <p className="ci-org-viewer-mobile-note">
        Sơ đồ có nhiều tầng và phòng ban. Để quan sát trực quan hơn, nên xem trên máy tính hoặc xoay ngang màn hình.
      </p>

      <section
        ref={stageRef}
        className="ci-org-viewer-stage"
        aria-label={heading}
        style={{ minHeight: contentHeight ? `${contentHeight + 32}px` : undefined }}
      >
        <div
          ref={contentRef}
          className="ci-org-viewer-scale"
          style={{ transform: `scale(${scale})` }}
        >
          <OrganizationChart heading={heading} nodes={nodes} />
        </div>
      </section>
    </main>
  );
}
