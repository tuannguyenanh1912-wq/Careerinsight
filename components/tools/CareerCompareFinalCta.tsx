import Link from "next/link";

export default function CareerCompareFinalCta({
  title,
  text,
  leftTitle,
  leftUrl,
  rightTitle,
  rightUrl,
}: {
  title: string;
  text: string;
  leftTitle: string;
  leftUrl: string;
  rightTitle: string;
  rightUrl: string;
}) {
  return (
    <section className="ci-compare-final-cta ci-compare-section-shell">
      <div className="ci-final-copy">
        <span className="ci-final-kicker">Bước tiếp theo</span>
        <h2>{title}</h2>
        <p>{text}</p>

        <div className="ci-final-career-links">
          <Link href={leftUrl}>Xem hồ sơ {leftTitle}</Link>
          <Link href={rightUrl}>Xem hồ sơ {rightTitle}</Link>
        </div>
      </div>

      <div className="ci-final-actions">
        <Link href="/cong-cu/dinh-huong-nghe-nghiep" className="ci-final-primary">
          Làm bài định hướng nghề
        </Link>
        <Link href="/cong-cu/so-sanh-nghe" className="ci-final-secondary">
          So sánh nghề khác
        </Link>
      </div>
    </section>
  );
}
