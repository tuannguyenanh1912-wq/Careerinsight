import type { ReactNode, SVGProps } from "react";

export type CareerChangeIconName =
  | "chevron"
  | "career"
  | "bridge"
  | "money"
  | "skill"
  | "risk"
  | "map"
  | "target";

const paths: Record<CareerChangeIconName, ReactNode> = {
  chevron: <path d="M6 9l6 6 6-6" />,
  career: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2" /><path d="M3 12h18" /></>,
  bridge: <><path d="M3 18h18" /><path d="M5 18c1-6 4-10 7-10s6 4 7 10" /><path d="M8 18v-4" /><path d="M12 18v-6" /><path d="M16 18v-4" /></>,
  money: <><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M6 9v.01M18 15v.01" /></>,
  skill: <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z" />,
  risk: <><path d="M12 3l10 18H2z" /><path d="M12 9v5" /><path d="M12 17h.01" /></>,
  map: <><path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z" /><path d="M9 3v15" /><path d="M15 6v15" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
};

export function CareerChangeIcon({ name, ...props }: { name: CareerChangeIconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      {paths[name]}
    </svg>
  );
}
