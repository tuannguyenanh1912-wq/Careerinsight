import Link from "next/link";
import type { ReactNode } from "react";
import HubIconSvg from "@/components/hubs/HubIcons";
import type { GuideCard, GuideData, GuideExample } from "@/lib/guides/types";

function toAnchor(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function GuidePage({ guide }: { guide: GuideData }) {
  return (
    <main id="ci-guide">
      <nav className="ci-guide-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Trang chủ</Link>
        <span aria-hidden="true">/</span>
        <Link href={guide.hubHref}>{guide.eyebrow}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{guide.title}</span>
      </nav>

      <section className="ci-guide-hero" aria-labelledby="guide-title">
        <div className="ci-guide-hero-left">
          <span className="ci-guide-eyebrow">{guide.eyebrow}</span>
          <h1 id="guide-title">{guide.title}</h1>
          <p>{guide.description}</p>

          <div className="ci-guide-actions">
            <Link href={guide.primaryAction.href} className="ci-guide-main-btn">
              <HubIconSvg icon={guide.primaryAction.icon} />
              {guide.primaryAction.label}
            </Link>
            <Link href={guide.secondaryAction.href} className="ci-guide-sub-btn">
              <HubIconSvg icon={guide.secondaryAction.icon} />
              {guide.secondaryAction.label}
            </Link>
          </div>
        </div>

        <div className="ci-guide-check-card">
          <div className="ci-guide-check-head">
            <span>{guide.checklistTitle}</span>
            <b>{guide.checklistItems.length} bước</b>
          </div>
          {guide.checklistItems.map((item, index) => (
            <div className="ci-guide-check-row" key={item}>
              <i>{index + 1}</i>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <GuideSection title={guide.processTitle} description={guide.processDescription} className="ci-guide-soft-section ci-guide-process-section">
        <div className="ci-guide-process">
          {guide.processSteps.map((step, index) => (
            <div className="ci-guide-process-item" key={step}>
              <i>{index + 1}</i>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </GuideSection>

      <GuideSection title={guide.contentTitle} description={guide.contentDescription}>
        <div className="ci-guide-card-grid">
          {guide.contentCards.map((card) => <GuideCardView key={card.title} card={card} />)}
        </div>
      </GuideSection>

      <GuideSection title={guide.exampleTitle} description={guide.exampleDescription} className="ci-guide-soft-section ci-guide-example-section">
        <div className="ci-guide-example-grid">
          {guide.examples.map((example, index) => <ExampleCard key={`${example.title}-${index}`} example={example} />)}
        </div>
      </GuideSection>

      <GuideSection title={guide.mistakesTitle} description={guide.mistakesDescription} className="ci-guide-mistakes-section">
        <div className="ci-guide-mistake-box">
          {guide.mistakes.map((mistake) => (
            <div className="ci-guide-mistake" key={mistake}>
              <span aria-hidden="true">×</span>
              <p>{mistake}</p>
            </div>
          ))}
        </div>
      </GuideSection>

      <GuideSection title={guide.finalChecklistTitle} description={guide.finalChecklistDescription} className="ci-guide-soft-section ci-guide-checklist-section">
        <div className="ci-guide-checklist-grid">
          {guide.finalChecklist.map((card) => <GuideCardView key={card.title} card={card} checklist />)}
        </div>
      </GuideSection>

      <GuideSection title={guide.faqTitle} description={guide.faqDescription} className="ci-guide-faq-section">
        <div className="ci-guide-faq-grid">
          {guide.faqs.map((faq) => (
            <article className="ci-guide-faq-card" id={toAnchor(faq.title)} key={faq.title}>
              <h3>{faq.title}</h3>
              <p>{faq.description}</p>
            </article>
          ))}
        </div>
      </GuideSection>

      <section className="ci-guide-section ci-guide-related-section ci-guide-related-grid" aria-label="Nội dung liên quan">
        {guide.related.map((item) => (
          <Link href={item.href} className="ci-guide-related-card" key={item.href}>
            <span className="ci-guide-icon"><HubIconSvg icon={item.icon} /></span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <small>{item.cta}</small>
          </Link>
        ))}
      </section>

      <section className="ci-guide-section ci-guide-final-cta">
        <h2>{guide.finalCta.title}</h2>
        <p>{guide.finalCta.description}</p>
        <Link href={guide.finalCta.href}>
          <HubIconSvg icon={guide.finalCta.icon} />
          {guide.finalCta.label}
        </Link>
      </section>
    </main>
  );
}

function GuideSection({ title, description, className = "", children }: { title: string; description: string; className?: string; children: ReactNode }) {
  const id = toAnchor(title);
  return (
    <section id={id} className={`ci-guide-section ${className}`.trim()} aria-labelledby={`${id}-title`}>
      <div className="ci-guide-section-head">
        <h2 id={`${id}-title`}>{title}</h2>
        <p>{description}</p>
      </div>
      {children}
    </section>
  );
}

function GuideCardView({ card, checklist = false }: { card: GuideCard; checklist?: boolean }) {
  return (
    <article className={checklist ? "ci-guide-checklist-card" : "ci-guide-card"}>
      <span className="ci-guide-icon"><HubIconSvg icon={card.icon || "checklist"} /></span>
      <div>
        <h3>{card.title}</h3>
        <p>{card.description}</p>
      </div>
    </article>
  );
}

function ExampleCard({ example }: { example: GuideExample }) {
  return (
    <article className={`ci-guide-example ci-guide-example-${example.tone}`}>
      <span>{example.label}</span>
      <h3>{example.title}</h3>
      <p>{example.content}</p>
    </article>
  );
}
