import { footerSections } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="ci-footer">
      <div className="ci-footer-inner">
        <div className="ci-footer-brand">
          <strong>CareerInsight.vn</strong>
          <p>
            Nền tảng dữ liệu nghề nghiệp, định hướng học tập và phát triển sự nghiệp
            dành cho thị trường Việt Nam.
          </p>
          <p className="ci-footer-email">contact@careerinsight.vn</p>
        </div>

        {footerSections.map((section) => (
          <div className="ci-footer-col" key={section.title}>
            <h4>{section.title}</h4>
            {section.links.map(({ label, href }) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="ci-footer-disclaimer">
        CareerInsight.vn cung cấp thông tin nghề nghiệp nhằm mục đích tham khảo,
        hỗ trợ định hướng học tập và phát triển nghề nghiệp. Nội dung không thay thế
        cho tư vấn giáo dục, tư vấn nghề nghiệp hoặc quyết định tuyển dụng chuyên môn.
      </div>

      <div className="ci-footer-bottom">
        © 2026 CareerInsight.vn
      </div>
    </footer>
  );
}