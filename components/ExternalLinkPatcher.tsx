// components/ExternalLinkPatcher.tsx
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function looksLikeDomain(href: string) {
  return /^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(href);
}

export default function ExternalLinkPatcher() {
  const pathname = usePathname();

  useEffect(() => {
    document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((link) => {
      const rawHref = link.getAttribute("href");
      if (!rawHref) return;

      if (rawHref.startsWith("/") || rawHref.startsWith("#")) return;
      if (rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return;

      const href = looksLikeDomain(rawHref)
        ? `https://${rawHref}`
        : rawHref;

      const url = new URL(href, window.location.origin);

      if (url.origin !== window.location.origin) {
        link.href = url.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
    });
  }, [pathname]);

  return null;
}