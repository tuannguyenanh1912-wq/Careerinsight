"use client";

import { useState } from "react";

import { headerFieldLinks, headerToolLinks } from "@/data/navigation";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={`ci-header ${open ? "is-open" : ""}`}>
      <div className="ci-header-inner">
        <a className="ci-brand" href="/">
          <span className="ci-brand-main">CareerInsight.vn</span>
          <span className="ci-brand-sub">Dữ liệu nghề nghiệp Việt Nam</span>
        </a>

        <nav className="ci-nav">
          <a href="/nghe-nghiep">Nghề nghiệp</a>

          <div className="ci-nav-dropdown ci-field-dropdown">
            <a href="/linh-vuc" className="ci-nav-trigger">
              Lĩnh vực <span>▾</span>
            </a>

            <div className="ci-mega-menu ci-field-menu">
              {headerFieldLinks.map(({ label, href }) => (
                <a key={label} href={href}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="ci-nav-dropdown">
            <a href="/cong-cu" className="ci-nav-trigger">
              Công cụ <span>▾</span>
            </a>

            <div className="ci-mega-menu ci-tool-menu">
              {headerToolLinks.map(({ label, href }) => (
                <a key={label} href={href}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          <a href="/nghe-nghiep-va-ai">Nghề nghiệp &amp; AI</a>
        </nav>

        <a className="ci-header-cta" href="/cong-cu/dinh-huong-nghe-nghiep">
          Tìm nghề phù hợp
        </a>

        <button
          className="ci-mobile-toggle"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Đóng menu" : "Mở menu"}
        >
          {open ? "×" : "☰"}
        </button>
      </div>

      <div className="ci-mobile-menu">
        <a href="/nghe-nghiep">Nghề nghiệp</a>
        <a href="/linh-vuc">Lĩnh vực nghề nghiệp</a>
        <a href="/cong-cu">Công cụ nghề nghiệp</a>
        <a href="/nghe-nghiep-va-ai">Nghề nghiệp &amp; AI</a>
      </div>
    </header>
  );
}