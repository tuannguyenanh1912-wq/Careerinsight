import Link from "next/link";

import { footerSections } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="ci-footer">
      <div className="ci-footer-inner">
        <div className="ci-footer-brand">
          <strong>CareerInsight.vn</strong>

          <span className="ci-brand-sub">
            Hiểu nghề • Rõ hướng • Tiến xa
          </span>

          <p>
            Hệ thống tri thức nghề nghiệp chuyên sâu, hỗ trợ định hướng,
            thích nghi và phát triển sự nghiệp cho người Việt.
          </p>

          <a
            className="ci-footer-email"
            href="mailto:contact@careerinsight.vn"
            aria-label="Gửi email tới CareerInsight.vn"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M4.75 5h14.5A2.75 2.75 0 0 1 22 7.75v8.5A2.75 2.75 0 0 1 19.25 19H4.75A2.75 2.75 0 0 1 2 16.25v-8.5A2.75 2.75 0 0 1 4.75 5Zm0 1.5c-.2 0-.39.04-.56.12L12 12.2l7.81-5.58a1.2 1.2 0 0 0-.56-.12H4.75Zm15.75 1.55-8.06 5.76a.75.75 0 0 1-.88 0L3.5 8.05v8.2c0 .69.56 1.25 1.25 1.25h14.5c.69 0 1.25-.56 1.25-1.25v-8.2Z"
              />
            </svg>

            <span>contact@careerinsight.vn</span>
          </a>
        </div>

        {footerSections.map((section) => (
          <div
            className="ci-footer-col"
            key={section.title}
          >
            <h4>{section.title}</h4>

            {section.links.map(({ label, href }) => (
              <Link
                key={`${section.title}-${href}`}
                href={href}
              >
                {label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <div className="ci-footer-disclaimer">
        <p>
          Thông tin trên CareerInsight.vn được xây dựng nhằm hỗ trợ quá trình
          tìm hiểu nghề nghiệp, định hướng học tập, chuẩn bị kỹ năng, phát
          triển sự nghiệp và thích nghi với những thay đổi của thị trường lao
          động. Nội dung được cung cấp cho mục đích thông tin và tham khảo,
          không thay thế tư vấn giáo dục, tư vấn nghề nghiệp, tư vấn pháp lý
          hoặc đánh giá chuyên môn trong tuyển dụng. Người sử dụng nên cân
          nhắc hoàn cảnh cá nhân, mục tiêu nghề nghiệp và các nguồn thông tin
          phù hợp trước khi đưa ra quyết định.
        </p>
      </div>

      <div className="ci-footer-bottom">
        <span>
          © 2026 CareerInsight.vn. Bảo lưu mọi quyền.
        </span>

        <nav
          className="ci-footer-bottom-links"
          aria-label="Liên kết pháp lý cuối trang"
        >
          <Link href="/chinh-sach-bien-tap-noi-dung">
            Chính sách biên tập
          </Link>

          <Link href="/chinh-sach-quyen-rieng-tu">
            Quyền riêng tư
          </Link>

          <Link href="/dieu-khoan-su-dung">
            Điều khoản sử dụng
          </Link>
        </nav>
      </div>
    </footer>
  );
}