import Link from "next/link";
import HubIconSvg from "./HubIcons";
import type { HubData, HubCard } from "./hub-data";

export default function HubPage({ hub }: { hub: HubData }) {
  return (
    <main id="ci-hub">
      <section className="ci-hub-hero">
        <div className="ci-hub-hero-left">
          <h1>{hub.title}</h1>

          <p>{hub.description}</p>

          <div className="ci-hero-actions">
            <Link href={hub.heroPrimaryButton.href} className="ci-main-btn">
              <HubIconSvg icon={hub.heroPrimaryButton.icon} />
              {hub.heroPrimaryButton.label}
            </Link>

            <Link href={hub.heroSecondaryButton.href} className="ci-sub-btn">
              <HubIconSvg icon={hub.heroSecondaryButton.icon} />
              {hub.heroSecondaryButton.label}
            </Link>
          </div>
        </div>

        <div className="ci-hub-hero-right">
          <div className="ci-decision-card">
            <div className="ci-decision-head">
              <span>{hub.heroCardTitle}</span>
              <b>{hub.heroSteps.length} bước</b>
            </div>

            {hub.heroSteps.map((step, index) => (
              <div className="ci-step" key={step}>
                <i>{index + 1}</i>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ci-hub-section ci-main-tool">
        <div className="ci-section-head">
          <h2>{hub.mainSectionTitle}</h2>
          <p>{hub.mainSectionDescription}</p>
        </div>

        <div className="ci-tool-highlight">
          <div>
            <h3>
              <span className="ci-title-icon">
                <HubIconSvg icon={hub.mainTool.icon || "compass"} />
              </span>
              <span>{hub.mainTool.title}</span>
            </h3>

            <p>{hub.mainTool.description}</p>
          </div>

          {hub.mainTool.href && (
            <Link href={hub.mainTool.href}>{hub.mainTool.cta}</Link>
          )}
        </div>
      </section>

      <section className="ci-hub-section">
        <div className="ci-section-head">
          <h2>{hub.situationSectionTitle}</h2>
          <p>{hub.situationSectionDescription}</p>
        </div>

        <div className="ci-card-grid">
          {hub.situations.map((card) => (
            <InfoCard key={card.title} card={card} />
          ))}
        </div>
      </section>

      {hub.fields.length > 0 && (
        <section className="ci-hub-section">
          <div className="ci-section-head">
            <h2>{hub.fieldSectionTitle}</h2>
            <p>{hub.fieldSectionDescription}</p>
          </div>

          <div className="ci-field-grid">
            {hub.fields.map((field) => (
              <Link key={field.href} href={field.href}>
                <HubIconSvg icon={field.icon} />
                {field.title}
              </Link>
            ))}
          </div>

          <div className="ci-field-more">
            <Link href="/linh-vuc">Xem tất cả 20 lĩnh vực →</Link>
          </div>
        </section>
      )}

      {hub.readiness && (
        <section className="ci-hub-section ci-readiness-section">
          <div className="ci-section-head">
            <h2>{hub.readiness.title}</h2>
            <p>{hub.readiness.description}</p>
          </div>

          <div className="ci-readiness-grid">
            {hub.readiness.items.map((item) => (
              <div className="ci-readiness-card" key={item.title}>
                <span className="ci-card-icon">
                  <HubIconSvg icon={item.icon || "briefcase"} />
                </span>

                <div>
                  <b>{item.title}</b>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="ci-hub-section">
        <div className="ci-section-head">
          <h2>{hub.questionSectionTitle}</h2>
          <p>{hub.questionSectionDescription}</p>
        </div>

        <div className="ci-question-grid">
          {hub.questions.map((question) => (
            <div className="ci-question-card" key={question.title}>
              <b>{question.title}</b>
              <p>{question.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ci-hub-section ci-tools-row">
        {hub.tools.map((card) => (
          <InfoCard key={card.title} card={card} variant="tool" />
        ))}
      </section>

      <section className="ci-hub-section ci-final-cta">
        <h2>{hub.finalCta.title}</h2>
        <p>{hub.finalCta.description}</p>

        <Link href={hub.finalCta.href}>
          <HubIconSvg icon={hub.finalCta.icon} />
          {hub.finalCta.label}
        </Link>
      </section>
    </main>
  );
}

function InfoCard({
  card,
  variant = "info",
}: {
  card: HubCard;
  variant?: "info" | "tool";
}) {
  const className = variant === "tool" ? "ci-tool-card" : "ci-info-card";

  const content = (
    <>
      <b>
        <span className="ci-card-icon">
          <HubIconSvg icon={card.icon || "compass"} />
        </span>
        <span>{card.title}</span>
      </b>

      <p>{card.description}</p>

      {card.cta && <small>{card.cta}</small>}
    </>
  );

  if (!card.href) {
    return <div className={className}>{content}</div>;
  }

  return (
    <Link className={className} href={card.href}>
      {content}
    </Link>
  );
}