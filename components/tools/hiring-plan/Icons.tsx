"use client";

import type React from "react";

export type IconName =
  | "chevron"
  | "briefcase"
  | "target"
  | "people"
  | "file"
  | "search"
  | "chat"
  | "check"
  | "warning"
  | "growth"
  | "copy"
  | "building"
  | "level"
  | "company"
  | "list";

const ICON_PATHS: Record<IconName, React.ReactNode> = {
  chevron: <path d="M6 9l6 6 6-6" />,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2M3 12h18" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  file: <><path d="M6 2h9l5 5v15H6zM14 2v6h6M9 13h6M9 17h6" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>,
  chat: <><path d="M4 5h16v10H7l-3 3zM8 9h8M8 12h5" /></>,
  check: <path d="M20 6L9 17l-5-5" />,
  warning: <><path d="M12 3l10 18H2zM12 9v5M12 17h.01" /></>,
  growth: <><path d="M4 19h16M6 17l4-6 4 3 4-7M18 7h2v2" /></>,
  copy: <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></>,
  building: <><path d="M4 21V5a2 2 0 0 1 2-2h8v18M14 9h4a2 2 0 0 1 2 2v10M8 7h2M8 11h2M8 15h2M17 13h1M17 17h1" /></>,
  level: <path d="M4 19h16M7 16V9M12 16V5M17 16v-3" />,
  company: <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />,
  list: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
};

export function Icon({ name }: { name: IconName }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{ICON_PATHS[name]}</svg>;
}

export function Badge({ icon }: { icon: IconName }) {
  return <span className="ci-icon-badge"><Icon name={icon} /></span>;
}
