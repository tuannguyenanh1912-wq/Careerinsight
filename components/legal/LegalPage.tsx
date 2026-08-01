import Link from "next/link";
import type { ReactNode } from "react";

export type LegalSection = {
  title: string;
  content: ReactNode;
};

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  updatedAt?: string;
  sections: LegalSection[];
};

export default function LegalPage({
  eyebrow,
  title,
  description,
  updatedAt,
  sections,
}: Props) {
  return (
    <main className="ci-legal-page">
      <section className="ci-legal-hero">
        <div className="ci-legal-container">
          <nav className="ci-legal-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Trang chủ</Link>
            <span aria-hidden="true">/</span>
            <span>{eyebrow}</span>
          </nav>
          <h1>{title}</h1>
          <p className="ci-legal-lead">{description}</p>
          {updatedAt ? (
            <p className="ci-legal-updated">
              Cập nhật lần cuối: <time dateTime={updatedAt}>{updatedAt}</time>
            </p>
          ) : null}
        </div>
      </section>

      <section className="ci-legal-content-wrap">
        <div className="ci-legal-container ci-legal-layout">
          <article className="ci-legal-article">
            {sections.map((section, index) => (
              <section className="ci-legal-section" key={`${index}-${section.title}`}>
                <h2>{section.title}</h2>
                <div className="ci-legal-body">{section.content}</div>
              </section>
            ))}
          </article>

          <aside className="ci-legal-sidebar">
            <div className="ci-legal-sidebar-card">
              <h2>Thông tin &amp; Pháp lý</h2>
              <nav>
                <Link href="/gioi-thieu">Giới thiệu</Link>
                <Link href="/lien-he">Liên hệ</Link>
                <Link href="/chinh-sach-bien-tap-noi-dung">Chính sách biên tập nội dung</Link>
                <Link href="/tuyen-bo-mien-tru-trach-nhiem">Tuyên bố miễn trừ trách nhiệm</Link>
                <Link href="/chinh-sach-quyen-rieng-tu">Chính sách quyền riêng tư</Link>
                <Link href="/dieu-khoan-su-dung">Điều khoản sử dụng</Link>
                <Link href="/chinh-sach-cookie">Chính sách cookie</Link>
              </nav>
            </div>

            <div className="ci-legal-sidebar-card ci-legal-contact">
              <h2>Cần trao đổi?</h2>
              <p>Gửi góp ý, báo lỗi nội dung hoặc yêu cầu liên quan đến quyền riêng tư.</p>
              <a href="mailto:contact@careerinsight.vn">contact@careerinsight.vn</a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
