"use client";

import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";

export type OrganizationChartNodeView = {
  id: string;
  title: string;
  parent?: string;
  description?: string;
  href?: string;
  tone?: "primary" | "secondary" | "neutral";
  badge?: string;
  icon?:
    | "briefcase"
    | "calculator"
    | "scale"
    | "users"
    | "building"
    | "file-check";
  metrics?: string[];
};

type Connector = {
  id: string;
  path: string;
};

type LeafRange = {
  start: number;
  end: number;
};

type Props = {
  heading: string;
  nodes: OrganizationChartNodeView[];
};

const ICON_PATHS = {
  briefcase:
    "M9 6V4.75C9 3.78 9.78 3 10.75 3h2.5C14.22 3 15 3.78 15 4.75V6h3.25A2.75 2.75 0 0 1 21 8.75v7.5A2.75 2.75 0 0 1 18.25 19H5.75A2.75 2.75 0 0 1 3 16.25v-7.5A2.75 2.75 0 0 1 5.75 6H9Zm1.5 0h3V4.75a.25.25 0 0 0-.25-.25h-2.5a.25.25 0 0 0-.25.25V6Zm-6 5.25v5c0 .69.56 1.25 1.25 1.25h12.5c.69 0 1.25-.56 1.25-1.25v-5c-1.95 1.02-4.5 1.6-7.5 1.6s-5.55-.58-7.5-1.6Zm0-1.72c1.7 1.13 4.25 1.82 7.5 1.82s5.8-.69 7.5-1.82v-.78c0-.69-.56-1.25-1.25-1.25H5.75c-.69 0-1.25.56-1.25 1.25v.78Z",
  calculator:
    "M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 1.5a.5.5 0 0 0-.5.5v14c0 .28.22.5.5.5h12a.5.5 0 0 0 .5-.5V5a.5.5 0 0 0-.5-.5H6Zm1.5 2h9v3h-9v-3Zm0 5h2v2h-2v-2Zm3.5 0h2v2h-2v-2Zm3.5 0h2v2h-2v-2Zm-7 3.5h2v2h-2v-2Zm3.5 0h2v2h-2v-2Zm3.5 0h2v2h-2v-2Z",
  scale:
    "M11.25 3.5a.75.75 0 0 1 1.5 0V5h5.5a.75.75 0 0 1 0 1.5h-.78l2.2 4.39a.75.75 0 0 1 .08.34 3.5 3.5 0 0 1-7 0 .75.75 0 0 1 .08-.34l2.2-4.39h-2.28V18h3.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5h3.5V6.5H8.97l2.2 4.39a.75.75 0 0 1 .08.34 3.5 3.5 0 0 1-7 0 .75.75 0 0 1 .08-.34l2.2-4.39h-.78a.75.75 0 0 1 0-1.5h5.5V3.5ZM5.94 10.5h3.62L7.75 6.88 5.94 10.5Zm8.5 0h3.62l-1.81-3.62-1.81 3.62Z",
  users:
    "M8.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7-1a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 19.25C3 15.8 5.8 13 9.25 13h.5C13.2 13 16 15.8 16 19.25V20H3v-.75Zm12.15-6.12A6.7 6.7 0 0 1 17.5 18v2H21v-.75c0-3.03-2.35-5.5-5.32-5.7-.17-.16-.35-.3-.53-.42Z",
  building:
    "M5 3.75A1.75 1.75 0 0 1 6.75 2h6.5A1.75 1.75 0 0 1 15 3.75V8h2.25A1.75 1.75 0 0 1 19 9.75V21H5V3.75Zm1.5-.25v16h2.75v-3.25h1.5v3.25h2.75v-16h-7Zm8.5 6v10h2.5v-10H15ZM8 5h1.5v1.5H8V5Zm3 0h1.5v1.5H11V5ZM8 8h1.5v1.5H8V8Zm3 0h1.5v1.5H11V8Zm-3 3h1.5v1.5H8V11Zm3 0h1.5v1.5H11V11Z",
  "file-check":
    "M6.75 2h7.19L19 7.06v12.19A1.75 1.75 0 0 1 17.25 21H6.75A1.75 1.75 0 0 1 5 19.25V3.75A1.75 1.75 0 0 1 6.75 2Zm6.5 1.5h-6.5a.25.25 0 0 0-.25.25v15.5c0 .14.11.25.25.25h10.5a.25.25 0 0 0 .25-.25V7.75h-3A1.25 1.25 0 0 1 13.25 6.5v-3Zm1.5 1.06V6.25h1.69l-1.69-1.69Zm-5.4 9.84 1.65 1.65 3.65-3.65 1.06 1.06-4.71 4.71-2.71-2.71 1.06-1.06Z",
} as const;

function NodeIcon({
  name,
}: {
  name: NonNullable<OrganizationChartNodeView["icon"]>;
}) {
  return (
    <svg
      className="ci-org-v3-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name]} fill="currentColor" />
    </svg>
  );
}

function NodeCard({
  node,
  nodeRef,
}: {
  node: OrganizationChartNodeView;
  nodeRef?: (element: HTMLDivElement | null) => void;
}) {
  return (
    <div
      ref={nodeRef}
      className={`ci-org-v3-card ci-org-v3-card--${
        node.tone ?? "neutral"
      }`}
      data-node-id={node.id}
    >
      <div className="ci-org-v3-card__top">
        {node.icon ? (
          <span className="ci-org-v3-icon-wrap">
            <NodeIcon name={node.icon} />
          </span>
        ) : null}

        <div className="ci-org-v3-card__title-wrap">
          {node.badge ? (
            <span className="ci-org-v3-badge">{node.badge}</span>
          ) : null}

          <h3>
            {node.href ? (
              <Link href={node.href}>{node.title}</Link>
            ) : (
              node.title
            )}
          </h3>
        </div>
      </div>

      {node.description ? (
        <p className="ci-org-v3-card__description">
          {node.description}
        </p>
      ) : null}

      {node.metrics?.length ? (
        <ul className="ci-org-v3-metrics">
          {node.metrics.map((metric, index) => (
            <li key={`${node.id}-metric-${index}`}>{metric}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export default function OrganizationChart({
  heading,
  nodes,
}: Props) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef(new Map<string, HTMLDivElement>());
  const [connectors, setConnectors] = useState<Connector[]>([]);

  const nodeMap = useMemo(
    () => new Map(nodes.map((node) => [node.id, node])),
    [nodes],
  );

  const childrenMap = useMemo(() => {
    const map = new Map<string, OrganizationChartNodeView[]>();

    for (const node of nodes) {
      if (!node.parent || !nodeMap.has(node.parent)) continue;
      const siblings = map.get(node.parent) ?? [];
      siblings.push(node);
      map.set(node.parent, siblings);
    }

    return map;
  }, [nodeMap, nodes]);

  const roots = useMemo(
    () =>
      nodes.filter(
        (node) => !node.parent || !nodeMap.has(node.parent),
      ),
    [nodeMap, nodes],
  );

  const layout = useMemo(() => {
    const ranges = new Map<string, LeafRange>();
    const depths = new Map<string, number>();
    let leafCursor = 1;

    const visit = (
      node: OrganizationChartNodeView,
      depth: number,
      visiting: Set<string>,
    ): LeafRange => {
      depths.set(node.id, depth);

      if (visiting.has(node.id)) {
        const range = { start: leafCursor, end: leafCursor };
        leafCursor += 1;
        ranges.set(node.id, range);
        return range;
      }

      const nextVisiting = new Set(visiting);
      nextVisiting.add(node.id);

      const children = childrenMap.get(node.id) ?? [];

      if (children.length === 0) {
        const range = { start: leafCursor, end: leafCursor };
        leafCursor += 1;
        ranges.set(node.id, range);
        return range;
      }

      const childRanges = children.map((child) =>
        visit(child, depth + 1, nextVisiting),
      );

      const range = {
        start: Math.min(...childRanges.map((item) => item.start)),
        end: Math.max(...childRanges.map((item) => item.end)),
      };

      ranges.set(node.id, range);
      return range;
    };

    for (const root of roots) {
      visit(root, 0, new Set<string>());
    }

    const disconnected = nodes.filter((node) => !ranges.has(node.id));
    for (const node of disconnected) {
      visit(node, 0, new Set<string>());
    }

    const levels = new Map<number, OrganizationChartNodeView[]>();

    for (const node of nodes) {
      const depth = depths.get(node.id) ?? 0;
      const levelNodes = levels.get(depth) ?? [];
      levelNodes.push(node);
      levels.set(depth, levelNodes);
    }

    return {
      leafCount: Math.max(1, leafCursor - 1),
      ranges,
      levels: [...levels.entries()]
        .sort(([a], [b]) => a - b)
        .map(([depth, levelNodes]) => ({
          depth,
          nodes: levelNodes.sort((a, b) => {
            const rangeA = ranges.get(a.id);
            const rangeB = ranges.get(b.id);
            return (rangeA?.start ?? 0) - (rangeB?.start ?? 0);
          }),
        })),
    };
  }, [childrenMap, nodes, roots]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateConnectors = () => {
      if (window.matchMedia("(max-width: 700px)").matches) {
        setConnectors([]);
        return;
      }

      const viewportRect = viewport.getBoundingClientRect();
      const next: Connector[] = [];

      for (const parent of nodes) {
        const children = childrenMap.get(parent.id) ?? [];
        if (children.length === 0) continue;

        const parentElement = nodeRefs.current.get(parent.id);
        if (!parentElement) continue;

        const parentRect = parentElement.getBoundingClientRect();
        const startX =
          parentRect.left - viewportRect.left + parentRect.width / 2;
        const startY = parentRect.bottom - viewportRect.top;

        const childPoints = children
          .map((child) => {
            const element = nodeRefs.current.get(child.id);
            if (!element) return null;
            const rect = element.getBoundingClientRect();

            return {
              id: child.id,
              x: rect.left - viewportRect.left + rect.width / 2,
              y: rect.top - viewportRect.top,
            };
          })
          .filter(
            (
              point,
            ): point is {
              id: string;
              x: number;
              y: number;
            } => Boolean(point),
          );

        if (childPoints.length === 0) continue;

        if (childPoints.length === 1) {
          const child = childPoints[0];
          next.push({
            id: `${parent.id}-${child.id}`,
            path: `M ${startX} ${startY} V ${child.y}`,
          });
          continue;
        }

        const topChildY = Math.min(
          ...childPoints.map((point) => point.y),
        );
        const busY = startY + Math.max(28, (topChildY - startY) / 2);
        const minX = Math.min(...childPoints.map((point) => point.x));
        const maxX = Math.max(...childPoints.map((point) => point.x));

        next.push({
          id: `${parent.id}-stem`,
          path: `M ${startX} ${startY} V ${busY}`,
        });

        next.push({
          id: `${parent.id}-bus`,
          path: `M ${minX} ${busY} H ${maxX}`,
        });

        for (const child of childPoints) {
          next.push({
            id: `${parent.id}-${child.id}`,
            path: `M ${child.x} ${busY} V ${child.y}`,
          });
        }
      }

      setConnectors(next);
    };

    const frame = requestAnimationFrame(updateConnectors);
    const resizeObserver = new ResizeObserver(updateConnectors);
    resizeObserver.observe(viewport);

    for (const element of nodeRefs.current.values()) {
      resizeObserver.observe(element);
    }

    window.addEventListener("resize", updateConnectors);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateConnectors);
    };
  }, [childrenMap, nodes]);

  function renderMobileBranch(
    node: OrganizationChartNodeView,
    depth = 0,
  ) {
    const children = childrenMap.get(node.id) ?? [];

    return (
      <li
        className="ci-org-v3-mobile-item"
        key={node.id}
        style={{ "--ci-org-depth": depth } as CSSProperties}
      >
        <NodeCard node={node} />

        {children.length ? (
          <ul className="ci-org-v3-mobile-children">
            {children.map((child) =>
              renderMobileBranch(child, depth + 1),
            )}
          </ul>
        ) : null}
      </li>
    );
  }

  return (
    <>
      <div
        ref={viewportRef}
        className="ci-org-v3-viewport"
        role="region"
        aria-label={heading}
        tabIndex={0}
      >
        <div
          className="ci-org-v3-canvas"
          style={{
            "--ci-org-leaf-count": layout.leafCount,
          } as CSSProperties}
        >
          <svg
            className="ci-org-v3-connectors"
            aria-hidden="true"
          >
            {connectors.map((connector) => (
              <path
                key={connector.id}
                d={connector.path}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          <div className="ci-org-v3-levels">
            {layout.levels.map((level) => (
              <div
                className="ci-org-v3-level"
                key={`level-${level.depth}`}
              >
                {level.nodes.map((node) => {
                  const range = layout.ranges.get(node.id) ?? {
                    start: 1,
                    end: 1,
                  };

                  return (
                    <div
                      className="ci-org-v3-slot"
                      key={node.id}
                      style={{
                        gridColumn: `${range.start} / ${range.end + 1}`,
                      }}
                    >
                      <NodeCard
                        node={node}
                        nodeRef={(element) => {
                          if (element) {
                            nodeRefs.current.set(node.id, element);
                          } else {
                            nodeRefs.current.delete(node.id);
                          }
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <ul className="ci-org-v3-mobile-tree">
        {roots.map((root) => renderMobileBranch(root))}
      </ul>
    </>
  );
}
