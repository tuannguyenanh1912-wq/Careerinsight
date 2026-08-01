"use client";

import { usePathname } from "next/navigation";

export default function OrganizationChartOpenButton() {
  const pathname = usePathname();
  const href = `${pathname.replace(/\/$/, "")}/so-do-to-chuc`;

  return (
    <a
      className="ci-org-chart-open-button"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Mở sơ đồ tổ chức trong cửa sổ mới"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M14 4h6v6m0-6-8 8M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>Xem sơ đồ riêng</span>
    </a>
  );
}
