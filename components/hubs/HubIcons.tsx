import type { HubIcon } from "./hub-data";

export default function HubIconSvg({ icon }: { icon: HubIcon }) {
  switch (icon) {
    case "compass":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M16 8l-2.5 5.5L8 16l2.5-5.5L16 8z" />
        </svg>
      );
    case "library":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" />
        </svg>
      );
    case "compare":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 4H4v6" />
          <path d="M14 20h6v-6" />
          <path d="M20 4l-7 7" />
          <path d="M4 20l7-7" />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M9 9h6v6H9z" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" />
        </svg>
      );
    case "building":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 21V5a2 2 0 0 1 2-2h8v18" />
          <path d="M14 9h4a2 2 0 0 1 2 2v10" />
          <path d="M8 7h2M8 11h2M8 15h2M17 13h1M17 17h1" />
        </svg>
      );
    case "code":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16 18l6-6-6-6" />
          <path d="M8 6l-6 6 6 6" />
        </svg>
      );
    case "megaphone":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 11v2a2 2 0 0 0 2 2h2l4 5v-5h3l7 3V6l-7 3H5a2 2 0 0 0-2 2z" />
        </svg>
      );
    case "finance":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 19h16" />
          <path d="M6 17V9" />
          <path d="M12 17V5" />
          <path d="M18 17v-6" />
        </svg>
      );
    case "health":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21s-8-5.2-8-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.8-8 11-8 11z" />
        </svg>
      );
    case "school":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 8l9-5 9 5-9 5-9-5z" />
          <path d="M7 10v5c0 2 2 4 5 4s5-2 5-4v-5" />
        </svg>
      );

      case "skills":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z" />
    </svg>
  );

case "checklist":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 5h11" />
      <path d="M9 12h11" />
      <path d="M9 19h11" />
      <path d="M4 5l1 1 2-2" />
      <path d="M4 12l1 1 2-2" />
      <path d="M4 19l1 1 2-2" />
    </svg>
  );

case "briefcase":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5h6v2" />
      <path d="M3 12h18" />
    </svg>
  );

case "roadmap":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19V5" />
      <path d="M4 5h6v5H4" />
      <path d="M14 5h6v5h-6" />
      <path d="M14 14h6v5h-6" />
      <path d="M10 8h4" />
      <path d="M17 10v4" />
    </svg>
  );

case "cv":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 2h9l5 5v15H6z" />
      <path d="M14 2v6h6" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
      <path d="M9 9h2" />
    </svg>
  );

case "interview":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5h16v10H7l-3 3z" />
      <path d="M8 9h8" />
      <path d="M8 12h5" />
    </svg>
  );

case "company":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 21V5a2 2 0 0 1 2-2h8v18" />
      <path d="M14 9h4a2 2 0 0 1 2 2v10" />
      <path d="M8 7h2M8 11h2M8 15h2M17 13h1M17 17h1" />
    </svg>
  );


case "growth":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19h16" />
      <path d="M6 17V11" />
      <path d="M12 17V7" />
      <path d="M18 17V4" />
      <path d="M15 7l3-3 3 3" />
    </svg>
  );

case "salary":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M6 9v.01M18 15v.01" />
    </svg>
  );

case "role":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5h6v2" />
      <path d="M3 12h18" />
    </svg>
  );

case "transfer":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 7h11l-3-3" />
      <path d="M17 17H6l3 3" />
      <path d="M18 7l-3 3" />
      <path d="M6 17l3-3" />
    </svg>
  );

case "leader":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="7" r="4" />
      <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
      <path d="M18 8h3M3 8h3" />
    </svg>
  );

case "bridge":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 18h18" />
      <path d="M5 18c1-6 4-10 7-10s6 4 7 10" />
      <path d="M8 18v-4" />
      <path d="M12 18v-6" />
      <path d="M16 18v-4" />
    </svg>
  );

case "map":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z" />
      <path d="M9 3v15" />
      <path d="M15 6v15" />
    </svg>
  );

case "money":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M6 9v.01M18 15v.01" />
    </svg>
  );

case "learning":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" />
      <path d="M8 7h8" />
      <path d="M8 11h6" />
    </svg>
  );

case "risk":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3l10 18H2z" />
      <path d="M12 9v5" />
      <path d="M12 17h.01" />
    </svg>
  );

case "work":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5h6v2" />
      <path d="M3 12h18" />
    </svg>
  );

  case "people":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );

case "hiring":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5h6v2" />
      <path d="M3 12h18" />
      <path d="M12 15v2" />
    </svg>
  );

case "onboarding":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 5h11" />
      <path d="M9 12h11" />
      <path d="M9 19h11" />
      <path d="M4 5l1 1 2-2" />
      <path d="M4 12l1 1 2-2" />
      <path d="M4 19l1 1 2-2" />
    </svg>
  );

case "performance":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19h16" />
      <path d="M6 17V11" />
      <path d="M12 17V7" />
      <path d="M18 17V4" />
      <path d="M15 7l3-3 3 3" />
    </svg>
  );

case "retention":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s-8-5.2-8-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.8-8 11-8 11z" />
    </svg>
  );

case "team":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="7" r="4" />
      <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
      <path d="M18 8h3M3 8h3" />
    </svg>
  );

case "process":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19V5" />
      <path d="M4 5h6v5H4" />
      <path d="M14 5h6v5h-6" />
      <path d="M14 14h6v5h-6" />
      <path d="M10 8h4" />
      <path d="M17 10v4" />
    </svg>
  );

  case "scan":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7V5a1 1 0 0 1 1-1h2" />
      <path d="M17 4h2a1 1 0 0 1 1 1v2" />
      <path d="M20 17v2a1 1 0 0 1-1 1h-2" />
      <path d="M7 20H5a1 1 0 0 1-1-1v-2" />
      <path d="M7 12h10" />
      <path d="M12 7v10" />
    </svg>
  );

case "workflow":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h6v6H4z" />
      <path d="M14 12h6v6h-6z" />
      <path d="M10 9h4" />
      <path d="M17 9v3" />
    </svg>
  );

case "shield":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );

case "future":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 9-9" />
      <path d="M3 3v6h6" />
      <path d="M12 7v5l3 3" />
    </svg>
  );

case "human":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="7" r="4" />
      <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
    </svg>
  );

case "toolbox":
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5h6v2" />
      <path d="M3 12h18" />
    </svg>
  );

    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M8 12l2.5 2.5L16 9" />
        </svg>
      );
  }
}