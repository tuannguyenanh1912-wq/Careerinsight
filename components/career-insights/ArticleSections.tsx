import Link from "next/link";
import type { ReactNode } from "react";

import OrganizationChart, {
  type OrganizationChartNodeView,
} from "@/components/career-insights/OrganizationChart";
import OrganizationChartOpenButton from "@/components/career-insights/OrganizationChartOpenButton";
import { getCareerBySlug } from "@/lib/career-insights/career-registry";
import { renderInlineReferences } from "@/lib/career-insights/linking";
import type {
  ArticleLinkState,
  CareerInsightSection,
} from "@/lib/career-insights/types";

type Props = {
  section: CareerInsightSection;
  linkState: ArticleLinkState;
};

function Heading({ children }: { children: ReactNode }) {
  return <h2>{children}</h2>;
}

export default function ArticleSection({
  section,
  linkState,
}: Props) {
  if (section.type === "rich-text") {
    return (
      <section id={section.id} className="ci-knowledge-section">
        <Heading>{section.heading}</Heading>

        <div className="ci-knowledge-rich-text">
          {section.content.map((block, index) => {
            if (block.type === "paragraph") {
              return (
                <p key={`${section.id}-p-${index}`}>
                  {renderInlineReferences(block.text, linkState)}
                </p>
              );
            }

            const ListTag =
              block.type === "numbered-list" ? "ol" : "ul";

            return (
              <ListTag key={`${section.id}-list-${index}`}>
                {block.items.map((item, itemIndex) => (
                  <li key={`${section.id}-${index}-${itemIndex}`}>
                    {renderInlineReferences(item, linkState)}
                  </li>
                ))}
              </ListTag>
            );
          })}
        </div>
      </section>
    );
  }

  if (section.type === "organization-map") {
    return (
      <section id={section.id} className="ci-knowledge-section">
        <Heading>{section.heading}</Heading>

        <div className="ci-knowledge-department-list">
          {section.groups.map((group, index) => (
            <article
              className="ci-knowledge-department"
              key={`${group.name}-${index}`}
            >
              <div className="ci-knowledge-department__number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="ci-knowledge-department__content">
                <h3>{group.name}</h3>
                <p>{group.description}</p>

                {group.responsibilities?.length ? (
                  <ul>
                    {group.responsibilities.map(
                      (responsibility, responsibilityIndex) => (
                        <li
                          key={`${group.name}-${responsibilityIndex}`}
                        >
                          {responsibility}
                        </li>
                      ),
                    )}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === "career-list") {
    return (
      <section id={section.id} className="ci-knowledge-section">
        <Heading>{section.heading}</Heading>

        <ul className="ci-knowledge-position-list">
          {section.items.map((item, index) => {
            const career = item.careerSlug
              ? getCareerBySlug(item.careerSlug)
              : null;

            const title =
              item.title ??
              career?.name ??
              `Vị trí ${index + 1}`;

            return (
              <li
                className="ci-knowledge-position-item"
                key={`${title}-${index}`}
              >
                <span
                  className="ci-knowledge-position-bullet"
                  aria-hidden="true"
                />

                <div>
                  <h3>{title}</h3>
                  <p>{item.note}</p>

                  {career ? (
                    <p className="ci-knowledge-position-link-note">
                      Để xem mô tả nghề, yêu cầu năng lực, lộ trình phát
                      triển và các vị trí liên quan, truy cập hồ sơ nghề{" "}
                      <Link href={career.href}>
                        {career.name}
                      </Link>
                      .
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  if (section.type === "steps") {
    return (
      <section id={section.id} className="ci-knowledge-section">
        <Heading>{section.heading}</Heading>

        <ol className="ci-knowledge-steps">
          {section.items.map((item, index) => (
            <li key={`${item.title}-${index}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (section.type === "organization-chart") {
    const validNodeIds = new Set(
      section.nodes.map((node) => node.id),
    );

    const nodes: OrganizationChartNodeView[] = section.nodes.map(
      (node) => {
        const career = node.careerSlug
          ? getCareerBySlug(node.careerSlug)
          : null;

        return {
          ...node,
          parent:
            node.parent && validNodeIds.has(node.parent)
              ? node.parent
              : undefined,
          href: career?.href,
        };
      },
    );

    return (
      <section
        id={section.id}
        className="ci-knowledge-section ci-knowledge-section--chart"
      >
        <div className="ci-org-chart-section-head">
          <Heading>{section.heading}</Heading>
          <OrganizationChartOpenButton />
        </div>

        {section.description ? (
          <p className="ci-org-v3-description">
            {section.description}
          </p>
        ) : null}

        <p className="ci-org-v3-mobile-note">
          Để quan sát đầy đủ mối quan hệ giữa các bộ phận và cấp bậc,
          nên xem sơ đồ tổ chức trên máy tính hoặc màn hình lớn.
        </p>

        <OrganizationChart
          heading={section.heading}
          nodes={nodes}
        />
      </section>
    );
  }

  if (section.type === "comparison-table") {
    return (
      <section
        id={section.id}
        className="ci-knowledge-section ci-knowledge-section--table"
      >
        <Heading>{section.heading}</Heading>

        <div className="ci-knowledge-table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Tiêu chí</th>

                {section.columns.map((column) => (
                  <th scope="col" key={column}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {section.rows.map((row, rowIndex) => (
                <tr key={`${row.label}-${rowIndex}`}>
                  <th scope="row">{row.label}</th>

                  {row.values.map((value, index) => (
                    <td key={`${row.label}-${index}`}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  return (
    <aside
      id={section.id}
      className={`ci-knowledge-callout ci-knowledge-callout--${
        section.tone ?? "note"
      }`}
    >
      <div>
        {section.heading ? <h2>{section.heading}</h2> : null}
        <p>{renderInlineReferences(section.content, linkState)}</p>
      </div>
    </aside>
  );
}
