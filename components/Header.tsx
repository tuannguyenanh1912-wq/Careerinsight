"use client";

import Link from "next/link";
import { useState } from "react";

import { headerFieldLinks, headerToolLinks } from "@/data/navigation";

export default function Header() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className={`ci-header ${open ? "is-open" : ""}`}>
      <div className="ci-header-inner">
        <Link className="ci-brand" href="/" onClick={closeMenu}>
          <span className="ci-brand-main">CareerInsight.vn</span>
          <span className="ci-brand-sub">
            Hiểu nghề • Rõ hướng • Tiến xa
          </span>
        </Link>

        <nav className="ci-nav" aria-label="Điều hướng chính">
          <Link href="/nghe-nghiep">Nghề nghiệp</Link>

          <div className="ci-nav-dropdown ci-field-dropdown">
            <Link href="/linh-vuc" className="ci-nav-trigger">
              Lĩnh vực <span aria-hidden="true">▾</span>
            </Link>

            <div className="ci-mega-menu ci-field-menu">
              {headerFieldLinks.map(({ label, href }) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="ci-nav-dropdown">
            <Link href="/cong-cu" className="ci-nav-trigger">
              Công cụ <span aria-hidden="true">▾</span>
            </Link>

            <div className="ci-mega-menu ci-tool-menu">
              {headerToolLinks.map(({ label, href }) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/nghe-nghiep-va-ai">
            Nghề nghiệp &amp; AI
          </Link>

          <Link href="/kien-thuc-nghe-nghiep">
            Kiến thức nghề nghiệp
          </Link>

        </nav>

        <Link
          className="ci-header-cta"
          href="/cong-cu/dinh-huong-nghe-nghiep"
        >
          Tìm nghề phù hợp
        </Link>

        <button
          className="ci-mobile-toggle"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="ci-mobile-menu"
          aria-label={open ? "Đóng menu" : "Mở menu"}
        >
          {open ? "×" : "☰"}
        </button>
      </div>

      <div id="ci-mobile-menu" className="ci-mobile-menu">
        <Link href="/nghe-nghiep" onClick={closeMenu}>
          Nghề nghiệp
        </Link>

        <Link href="/linh-vuc" onClick={closeMenu}>
          Lĩnh vực nghề nghiệp
        </Link>

        <Link href="/cong-cu" onClick={closeMenu}>
          Công cụ nghề nghiệp
        </Link>

        <Link href="/nghe-nghiep-va-ai" onClick={closeMenu}>
          Nghề nghiệp &amp; AI
        </Link>
      </div>
    </header>
  );
}