export function Icon({ id }: { id: string }) {
  return (
    <svg aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

export function CareerGrowthIcons() {
  return (
    <svg style={{ display: "none" }} aria-hidden="true">
      <symbol id="ci-icon-briefcase" viewBox="0 0 24 24">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5h6v2" />
        <path d="M3 12h18" />
      </symbol>
      <symbol id="ci-icon-grid" viewBox="0 0 24 24">
        <rect x="4" y="4" width="7" height="7" rx="1" />
        <rect x="13" y="4" width="7" height="7" rx="1" />
        <rect x="4" y="13" width="7" height="7" rx="1" />
        <rect x="13" y="13" width="7" height="7" rx="1" />
      </symbol>
      <symbol id="ci-icon-road" viewBox="0 0 24 24">
        <path d="M4 19V5" />
        <path d="M4 5h6v5H4" />
        <path d="M14 5h6v5h-6" />
        <path d="M14 14h6v5h-6" />
        <path d="M10 8h4" />
        <path d="M17 10v4" />
      </symbol>
      <symbol id="ci-icon-target" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </symbol>
      <symbol id="ci-icon-skill" viewBox="0 0 24 24">
        <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z" />
      </symbol>
      <symbol id="ci-icon-money" viewBox="0 0 24 24">
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <circle cx="12" cy="12" r="3" />
        <path d="M6 9v.01M18 15v.01" />
      </symbol>
      <symbol id="ci-icon-check" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" /></symbol>
      <symbol id="ci-icon-user" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" /><path d="M5.5 21a6.5 6.5 0 0 1 13 0" /></symbol>
      <symbol id="ci-icon-file" viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z" /><path d="M14 2v6h6" /><path d="M9 13h6" /><path d="M9 17h6" /></symbol>
      <symbol id="ci-icon-compare" viewBox="0 0 24 24"><path d="M10 4H4v6" /><path d="M14 20h6v-6" /><path d="M20 4l-7 7" /><path d="M4 20l7-7" /></symbol>
      <symbol id="ci-icon-chevron" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></symbol>
    </svg>
  );
}
