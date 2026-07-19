type CareerIconProps = {
  id: string;
};

export default function CareerIcon({ id }: CareerIconProps) {
  return (
    <span className="ci-icon">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {id === "ci-icon-stability" && (
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        )}

        {id === "ci-icon-income" && (
          <>
            <path d="M3 17l6-6 4 4 8-8" />
            <path d="M14 7h7v7" />
          </>
        )}

        {id === "ci-icon-ai" && (
          <>
            <rect x="4" y="4" width="16" height="16" rx="4" />
            <path d="M9 9h6v6H9z" />
            <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" />
          </>
        )}

        {id === "ci-icon-competition" && (
          <>
            <path d="M12 2a10 10 0 1 0 10 10" />
            <path d="M12 6v6l4 2" />
            <path d="M19 5l2-2" />
            <path d="M5 5L3 3" />
            <path d="M8 21h8" />
          </>
        )}

        {id === "ci-icon-career-blocks" && (
          <>
            <rect x="3" y="15" width="5" height="5" rx="1" />
            <rect x="10" y="10" width="5" height="10" rx="1" />
            <rect x="17" y="5" width="5" height="15" rx="1" />
            <path d="M4 11l5-5 4 4 6-7" />
            <path d="M16 3h3v3" />
          </>
        )}

        {id === "ci-icon-user" && (
          <>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
          </>
        )}

        {id === "ci-icon-profile" && (
          <>
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 0 4 24V4.5A2.5 2.5 0 0 1 6.5 2z" />
          </>
        )}

        {id === "ci-icon-briefcase" && (
          <>
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
            <path d="M3 12h18" />
          </>
        )}

        {id === "ci-icon-skill" && (
          <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
        )}

        {id === "ci-icon-future" && (
          <>
            <path d="M3 12a9 9 0 1 0 9-9" />
            <path d="M3 3v6h6" />
            <path d="M12 7v5l3 3" />
          </>
        )}

        {id === "ci-icon-market" && (
          <>
            <path d="M3 21h18" />
            <path d="M5 21V9h4v12" />
            <path d="M10 21V3h4v18" />
            <path d="M15 21v-8h4v8" />
          </>
        )}

        {id === "ci-icon-warning" && (
          <>
            <path d="M12 2l10 18H2L12 2z" />
            <path d="M12 8v5" />
            <path d="M12 17h.01" />
          </>
        )}

        {id === "ci-icon-link" && (
          <>
            <path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93" />
            <path d="M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07" />
          </>
        )}
      </svg>
    </span>
  );
}