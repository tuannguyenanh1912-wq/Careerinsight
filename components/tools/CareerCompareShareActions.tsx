"use client";

import { useMemo, useState } from "react";

export default function CareerCompareShareActions({
  title,
  url,
  summary,
  compact = false,
}: {
  title: string;
  url: string;
  summary: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const encoded = useMemo(
    () => ({
      title: encodeURIComponent(title),
      url: encodeURIComponent(url),
      summary: encodeURIComponent(summary),
    }),
    [summary, title, url],
  );

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  async function nativeShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text: summary, url });
        return;
      } catch {
        return;
      }
    }
    copyLink();
  }

  function printReport() {
    window.print();
  }

  return (
    <div
      className={`ci-compare-share-panel${compact ? " is-compact" : ""}`}
      aria-label="Chia sẻ báo cáo so sánh"
    >
      <button type="button" onClick={printReport} className="ci-share-action">
        <PrintIcon />
        <span>Tải PDF</span>
      </button>

      <button type="button" onClick={nativeShare} className="ci-share-action">
        <ShareIcon />
        <span>Chia sẻ</span>
      </button>

      <button type="button" onClick={copyLink} className="ci-share-action">
        <LinkIcon />
        <span>{copied ? "Đã sao chép" : "Sao chép link"}</span>
      </button>

      <a
        className="ci-share-action ci-share-social"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded.url}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <LinkedInIcon />
        <span>LinkedIn</span>
      </a>

      <a
        className="ci-share-action ci-share-social"
        href={`mailto:?subject=${encoded.title}&body=${encoded.summary}%0A%0A${encoded.url}`}
      >
        <MailIcon />
        <span>Email</span>
      </a>
    </div>
  );
}

function PrintIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 9V3h12v6" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <path d="M6 14h12v7H6z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="M8.6 10.7l6.8-4.4" />
      <path d="M8.6 13.3l6.8 4.4" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1" />
      <path d="M14 11a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9h4v11H4z" />
      <path d="M6 4.5v0" />
      <path d="M11 9h4v2c.6-1.2 1.8-2.2 3.6-2.2 3 0 4.4 2 4.4 5.4V20h-4v-5.2c0-1.5-.5-2.4-1.8-2.4-1.4 0-2.2 1-2.2 2.5V20h-4z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
