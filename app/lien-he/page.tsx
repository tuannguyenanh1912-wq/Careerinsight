import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import "@/styles/legal-pages.css";

const SITE_URL = "https://careerinsight.vn";
const PAGE_PATH = "/lien-he";

const PAGE_TITLE = "Liên hệ CareerInsight.vn";
const PAGE_DESCRIPTION =
  "Liên hệ CareerInsight.vn để góp ý nội dung, báo lỗi dữ liệu, yêu cầu hỗ trợ hoặc trao đổi về hợp tác.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_PATH,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: `${SITE_URL}${PAGE_PATH}`,
  isPartOf: {
    "@type": "WebSite",
    name: "CareerInsight.vn",
    url: SITE_URL,
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "contact@careerinsight.vn",
    contactType: "customer support",
    availableLanguage: "Vietnamese",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />

      <LegalPage
        eyebrow="Liên hệ"
        title="Liên hệ CareerInsight.vn"
        description={PAGE_DESCRIPTION}
        sections={[
          {
            title: "Bạn có thể liên hệ khi",
            content: (
              <>
                <p>
                  CareerInsight.vn tiếp nhận phản hồi liên quan đến nội dung, dữ
                  liệu, trải nghiệm sử dụng và hoạt động của website.
                </p>

                <ul className="ci-check-list">
                  <li>
                    Báo thông tin nghề nghiệp chưa chính xác hoặc đã lỗi thời.
                  </li>
                  <li>Báo link hỏng hoặc lỗi kỹ thuật.</li>
                  <li>Góp ý về trải nghiệm sử dụng.</li>
                  <li>
                    Yêu cầu kiểm tra nội dung có khả năng vi phạm quyền tác giả.
                  </li>
                  <li>Gửi yêu cầu liên quan đến dữ liệu cá nhân.</li>
                  <li>Trao đổi về hợp tác nội dung hoặc dữ liệu.</li>
                </ul>
              </>
            ),
          },

          {
            title: "Thông tin liên hệ",
            content: (
              <>
                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:contact@careerinsight.vn">
                    contact@careerinsight.vn
                  </a>
                </p>

                <p>
                  Email này được sử dụng cho góp ý nội dung, báo lỗi kỹ thuật,
                  yêu cầu về quyền riêng tư và các trao đổi chung liên quan đến
                  CareerInsight.vn.
                </p>
              </>
            ),
          },

          {
            title: "Khi gửi yêu cầu",
            content: (
              <>
                <p>
                  Để chúng tôi có thể kiểm tra và xử lý yêu cầu nhanh hơn, email
                  nên có các thông tin sau:
                </p>

                <ul className="ci-check-list">
                  <li>URL của trang hoặc công cụ liên quan.</li>
                  <li>Mô tả ngắn gọn vấn đề cần kiểm tra.</li>
                  <li>
                    Ảnh chụp màn hình nếu yêu cầu liên quan đến lỗi giao diện.
                  </li>
                  <li>
                    Nguồn đối chiếu nếu bạn đề nghị sửa thông tin hoặc dữ liệu.
                  </li>
                  <li>
                    Thông tin liên hệ nếu bạn muốn nhận phản hồi sau khi xử lý.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "Các yêu cầu về nội dung",
            content: (
              <>
                <p>
                  Khi phát hiện nội dung chưa phù hợp, bạn có thể đề nghị chúng
                  tôi kiểm tra các trường hợp sau:
                </p>

                <ul className="ci-check-list">
                  <li>Thông tin không còn chính xác hoặc đã lỗi thời.</li>
                  <li>Nội dung có thể gây hiểu nhầm.</li>
                  <li>Dữ liệu nghề nghiệp chưa nhất quán.</li>
                  <li>Liên kết nội bộ không hoạt động.</li>
                  <li>
                    Nội dung có dấu hiệu vi phạm quyền sở hữu trí tuệ.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "Yêu cầu về quyền riêng tư",
            content: (
              <>
                <p>
                  Người dùng có thể gửi yêu cầu liên quan đến dữ liệu cá nhân
                  hoặc quyền riêng tư qua địa chỉ email liên hệ chung.
                </p>

                <ul className="ci-check-list">
                  <li>Yêu cầu biết dữ liệu đang được xử lý.</li>
                  <li>Yêu cầu chỉnh sửa thông tin đã cung cấp.</li>
                  <li>Yêu cầu xóa dữ liệu trong trường hợp phù hợp.</li>
                  <li>Yêu cầu làm rõ mục đích sử dụng dữ liệu.</li>
                  <li>Phản ánh vấn đề liên quan đến bảo mật dữ liệu.</li>
                </ul>
              </>
            ),
          },

          {
            title: "Thời gian phản hồi",
            content: (
              <>
                <p>
                  CareerInsight.vn cố gắng xem xét các yêu cầu trong thời gian
                  hợp lý.
                </p>

                <p>
                  Thời gian xử lý thực tế phụ thuộc vào nội dung, mức độ phức
                  tạp, thông tin được cung cấp và khả năng xác minh của từng
                  trường hợp.
                </p>
              </>
            ),
          },

          {
            title: "Lưu ý",
            content: (
              <div className="ci-legal-note">
                CareerInsight.vn không cung cấp tư vấn nghề nghiệp cá nhân qua
                email và không đại diện cho nhà tuyển dụng, trường học, cơ sở đào
                tạo hoặc cơ quan quản lý nhà nước.
              </div>
            ),
          },
        ]}
      />
    </>
  );
}