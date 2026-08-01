import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import { getCareerBySlug } from "./career-registry";
import { CAREER_INSIGHT_TOOLS } from "./tool-registry";
import type { ArticleLinkState } from "./types";

const TOKEN_PATTERN =
  /\[\[(career|tool):([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;

export function createArticleLinkState(): ArticleLinkState {
  return {
    linkedCareerSlugs: new Set<string>(),
    linkedToolKeys: new Set<string>(),
  };
}

export function renderCareerReference(
  slug: string,
  state: ArticleLinkState,
  label?: string,
): ReactNode {
  const career = getCareerBySlug(slug);
  const text = label ?? career?.name ?? slug.replaceAll("-", " ");

  if (!career || state.linkedCareerSlugs.has(slug)) {
    return <span>{text}</span>;
  }

  state.linkedCareerSlugs.add(slug);
  return <Link href={career.href}>{text}</Link>;
}

export function renderToolReference(
  key: string,
  state: ArticleLinkState,
  label?: string,
): ReactNode {
  const tool = CAREER_INSIGHT_TOOLS[key];
  const text = label ?? tool?.name ?? key.replaceAll("-", " ");

  if (!tool || state.linkedToolKeys.has(key)) {
    return <span>{text}</span>;
  }

  state.linkedToolKeys.add(key);
  return <Link href={tool.href}>{text}</Link>;
}

export function renderInlineReferences(
  text: string,
  state: ArticleLinkState,
): ReactNode[] {
  const output: ReactNode[] = [];
  let lastIndex = 0;
  let tokenIndex = 0;
  let match: RegExpExecArray | null;

  TOKEN_PATTERN.lastIndex = 0;

  while ((match = TOKEN_PATTERN.exec(text)) !== null) {
    const [token, kind, key, label] = match;
    const start = match.index;

    if (start > lastIndex) {
      output.push(
        <Fragment key={`text-${lastIndex}-${start}`}>
          {text.slice(lastIndex, start)}
        </Fragment>,
      );
    }

    const reference =
      kind === "career"
        ? renderCareerReference(key, state, label)
        : renderToolReference(key, state, label);

    output.push(
      <Fragment key={`${kind}-${key}-${start}-${tokenIndex}`}>
        {reference}
      </Fragment>,
    );

    tokenIndex += 1;
    lastIndex = start + token.length;
  }

  if (lastIndex < text.length) {
    output.push(
      <Fragment key={`text-${lastIndex}-${text.length}`}>
        {text.slice(lastIndex)}
      </Fragment>,
    );
  }

  return output;
}
