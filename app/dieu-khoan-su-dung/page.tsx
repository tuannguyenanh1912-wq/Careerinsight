import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import "@/styles/legal-pages.css";

const SITE_URL = "https://careerinsight.vn";
const PAGE_PATH = "/dieu-khoan-su-dung";

const PAGE_TITLE = "Điều khoản sử dụng | CareerInsight.vn";

const PAGE_DESCRIPTION =
  "Các điều kiện và quy tắc áp dụng khi truy cập, sử dụng nội dung và công cụ trên CareerInsight.vn.";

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
  "@type": "WebPage",
  name: "Điều khoản sử dụng",
  description: PAGE_DESCRIPTION,
  url: `${SITE_URL}${PAGE_PATH}`,
  isPartOf: {
    "@type": "WebSite",
    name: "CareerInsight.vn",
    url: SITE_URL,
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
        eyebrow="Điều khoản sử dụng"
        title="Điều khoản sử dụng"
        description={PAGE_DESCRIPTION}
        updatedAt="22/07/2026"
        sections={[
          {
            title: "1. Phạm vi dịch vụ",
            content: (
              <>
                <p>
                  CareerInsight.vn cung cấp nội dung và công cụ hỗ trợ người dùng
                  tìm hiểu, so sánh và lập kế hoạch nghề nghiệp.
                </p>

                <ul className="ci-check-list">
                  <li>Hồ sơ nghề nghiệp và dữ liệu lĩnh vực.</li>
                  <li>Nội dung hướng dẫn học tập và tìm việc.</li>
                  <li>Công cụ định hướng và so sánh nghề.</li>
                  <li>Kế hoạch thăng tiến, xin việc và chuyển nghề.</li>
                  <li>Kế hoạch tuyển dụng.</li>
                  <li>Thông tin về tác động của AI đối với nghề nghiệp.</li>
                </ul>

                <p>
                  CareerInsight.vn có thể điều chỉnh, bổ sung, tạm dừng hoặc thay
                  đổi một phần nội dung và chức năng khi cần thiết.
                </p>
              </>
            ),
          },

          {
            title: "2. Điều kiện sử dụng",
            content: (
              <>
                <p>
                  Khi sử dụng CareerInsight.vn, người dùng đồng ý tuân thủ các
                  nguyên tắc sử dụng hợp pháp và có trách nhiệm.
                </p>

                <ul className="ci-check-list">
                  <li>Sử dụng website cho mục đích hợp pháp.</li>
                  <li>Không phá hoại hoặc gây quá tải hệ thống.</li>
                  <li>
                    Không truy cập trái phép vào dữ liệu, tài khoản hoặc chức
                    năng.
                  </li>
                  <li>Không phát tán mã độc hoặc nội dung gây hại.</li>
                  <li>Không mạo danh CareerInsight.vn.</li>
                  <li>
                    Không sử dụng công cụ tự động ở quy mô gây ảnh hưởng đến
                    hoạt động của website.
                  </li>
                  <li>
                    Không sử dụng nội dung website để thực hiện hành vi vi phạm
                    pháp luật.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "3. Quyền sở hữu trí tuệ",
            content: (
              <>
                <p>
                  Nội dung, thiết kế, cấu trúc dữ liệu, mã nguồn, tên gọi và tài
                  sản nhận diện trên CareerInsight.vn thuộc CareerInsight.vn
                  hoặc bên cấp phép tương ứng.
                </p>

                <h3>Người dùng có thể</h3>

                <ul className="ci-check-list">
                  <li>Chia sẻ đường dẫn tới nội dung.</li>
                  <li>Trích dẫn ngắn với ghi nguồn phù hợp.</li>
                  <li>
                    Sử dụng nội dung cho mục đích cá nhân, học tập và phi thương
                    mại.
                  </li>
                </ul>

                <h3>Người dùng không được</h3>

                <ul className="ci-check-list">
                  <li>Sao chép số lượng lớn nội dung hoặc dữ liệu.</li>
                  <li>Xuất bản lại toàn bộ nội dung dưới tên khác.</li>
                  <li>Bán, cấp phép lại hoặc thương mại hóa nội dung.</li>
                  <li>Xóa hoặc che giấu thông tin nguồn.</li>
                  <li>
                    Sử dụng dữ liệu để xây dựng dịch vụ cạnh tranh khi chưa được
                    phép.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "4. Nội dung do người dùng gửi",
            content: (
              <>
                <p>
                  Khi gửi góp ý, phản hồi hoặc tài liệu tới CareerInsight.vn,
                  người dùng xác nhận mình có quyền cung cấp nội dung đó.
                </p>

                <ul className="ci-check-list">
                  <li>
                    Không gửi nội dung vi phạm quyền sở hữu trí tuệ của người
                    khác.
                  </li>
                  <li>Không gửi thông tin sai lệch có chủ ý.</li>
                  <li>
                    Không gửi dữ liệu nhạy cảm hoặc thông tin bí mật không cần
                    thiết.
                  </li>
                  <li>
                    Không gửi nội dung có tính chất đe dọa, quấy rối hoặc trái
                    pháp luật.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "5. Kết quả từ các công cụ",
            content: (
              <>
                <p>
                  Các kết quả được tạo từ dữ liệu có sẵn, quy tắc xử lý và thông
                  tin người dùng nhập.
                </p>

                <ul className="ci-check-list">
                  <li>Kết quả chỉ mang tính tham khảo.</li>
                  <li>Không phải kết luận tuyệt đối.</li>
                  <li>Không thay thế đánh giá của chuyên gia.</li>
                  <li>Không bảo đảm kết quả học tập, ứng tuyển hoặc thăng tiến.</li>
                  <li>
                    Có thể thay đổi khi dữ liệu hoặc phương pháp phân tích được
                    cập nhật.
                  </li>
                </ul>

                <div className="ci-legal-note">
                  Người dùng chịu trách nhiệm kiểm tra và điều chỉnh kết quả
                  trước khi áp dụng vào quyết định thực tế.
                </div>
              </>
            ),
          },

          {
            title: "6. Liên kết và dịch vụ bên thứ ba",
            content: (
              <>
                <p>
                  CareerInsight.vn có thể chứa liên kết tới website, tài liệu
                  hoặc dịch vụ của bên thứ ba.
                </p>

                <ul className="ci-check-list">
                  <li>
                    CareerInsight.vn không kiểm soát nội dung của website bên
                    thứ ba.
                  </li>
                  <li>
                    Không chịu trách nhiệm về độ chính xác hoặc tính cập nhật của
                    thông tin bên ngoài.
                  </li>
                  <li>
                    Không chịu trách nhiệm về chính sách quyền riêng tư của bên
                    thứ ba.
                  </li>
                  <li>
                    Việc truy cập hoặc giao dịch với bên thứ ba do người dùng tự
                    quyết định.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "7. Hành vi bị hạn chế",
            content: (
              <>
                <p>
                  CareerInsight.vn có quyền áp dụng biện pháp kỹ thuật hoặc hạn
                  chế truy cập khi phát hiện các hành vi sau:
                </p>

                <ul className="ci-check-list">
                  <li>Tấn công hoặc cố gắng xâm nhập hệ thống.</li>
                  <li>Thu thập dữ liệu tự động với tần suất quá mức.</li>
                  <li>Phát tán mã độc hoặc nội dung gây hại.</li>
                  <li>Can thiệp vào hoạt động bình thường của website.</li>
                  <li>Vi phạm quyền sở hữu trí tuệ.</li>
                  <li>Vi phạm pháp luật hoặc các điều khoản này.</li>
                </ul>
              </>
            ),
          },

          {
            title: "8. Tạm dừng hoặc chấm dứt quyền truy cập",
            content: (
              <>
                <p>
                  CareerInsight.vn có thể tạm dừng hoặc hạn chế quyền truy cập
                  trong trường hợp cần bảo vệ hệ thống, người dùng hoặc quyền lợi
                  hợp pháp.
                </p>

                <ul className="ci-check-list">
                  <li>Phát hiện hành vi gây hại.</li>
                  <li>Phát hiện hoạt động bất thường.</li>
                  <li>Có yêu cầu hợp pháp từ cơ quan có thẩm quyền.</li>
                  <li>
                    Cần bảo trì, nâng cấp hoặc xử lý sự cố nghiêm trọng.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "9. Miễn trừ và giới hạn trách nhiệm",
            content: (
              <>
                <p>
                  Việc sử dụng CareerInsight.vn chịu sự điều chỉnh thêm bởi{" "}
                  <a href="/tuyen-bo-mien-tru-trach-nhiem">
                    Tuyên bố miễn trừ trách nhiệm
                  </a>
                  .
                </p>

                <p>
                  Trong phạm vi pháp luật cho phép, CareerInsight.vn không chịu
                  trách nhiệm đối với thiệt hại phát sinh do người dùng dựa hoàn
                  toàn vào nội dung hoặc kết quả công cụ để đưa ra quyết định.
                </p>
              </>
            ),
          },

          {
            title: "10. Quyền riêng tư và dữ liệu cá nhân",
            content: (
              <>
                <p>
                  Việc thu thập và xử lý dữ liệu cá nhân được mô tả tại{" "}
                  <a href="/chinh-sach-quyen-rieng-tu">
                    Chính sách quyền riêng tư
                  </a>
                  .
                </p>

                <ul className="ci-check-list">
                  <li>
                    Người dùng không nên cung cấp dữ liệu nhạy cảm không cần
                    thiết.
                  </li>
                  <li>
                    Người dùng có thể gửi yêu cầu liên quan đến dữ liệu cá nhân.
                  </li>
                  <li>
                    Một số dữ liệu có thể được lưu trực tiếp trên thiết bị bằng
                    localStorage hoặc công nghệ tương tự.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "11. Luật áp dụng và giải quyết tranh chấp",
            content: (
              <>
                <p>
                  Các điều khoản này được giải thích theo pháp luật Việt Nam.
                </p>

                <ul className="ci-check-list">
                  <li>
                    Các bên ưu tiên giải quyết vấn đề thông qua trao đổi thiện
                    chí.
                  </li>
                  <li>
                    Nếu không thể giải quyết, tranh chấp có thể được đưa tới cơ
                    quan có thẩm quyền theo quy định.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "12. Thay đổi điều khoản",
            content: (
              <>
                <p>
                  CareerInsight.vn có thể cập nhật điều khoản khi:
                </p>

                <ul className="ci-check-list">
                  <li>Website bổ sung hoặc thay đổi chức năng.</li>
                  <li>Phương thức vận hành thay đổi.</li>
                  <li>Quy định pháp luật thay đổi.</li>
                  <li>Cần làm rõ quyền và trách nhiệm của người dùng.</li>
                </ul>

                <p>
                  Phiên bản cập nhật sẽ được công bố tại chính URL này cùng ngày
                  hiệu lực mới.
                </p>
              </>
            ),
          },

          {
            title: "13. Liên hệ",
            content: (
              <>
                <p>
                  Mọi câu hỏi về Điều khoản sử dụng có thể gửi tới:
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:contact@careerinsight.vn">
                    contact@careerinsight.vn
                  </a>
                </p>
              </>
            ),
          },
        ]}
      />
    </>
  );
}