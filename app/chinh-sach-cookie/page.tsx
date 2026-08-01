import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import "@/styles/legal-pages.css";

const SITE_URL = "https://careerinsight.vn";
const PAGE_PATH = "/chinh-sach-cookie";

const PAGE_TITLE = "Chính sách cookie | CareerInsight.vn";

const PAGE_DESCRIPTION =
  "Cách CareerInsight.vn sử dụng cookie và công nghệ tương tự để duy trì chức năng, ghi nhớ tùy chọn và đo lường hiệu suất.";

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
  name: "Chính sách cookie",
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
        eyebrow="Chính sách cookie"
        title="Chính sách cookie"
        description={PAGE_DESCRIPTION}
        updatedAt="22/07/2026"
        sections={[
          {
            title: "1. Cookie là gì?",
            content: (
              <>
                <p>
                  Cookie là tệp dữ liệu nhỏ được trình duyệt lưu trên thiết bị
                  khi người dùng truy cập website.
                </p>

                <p>
                  CareerInsight.vn cũng có thể sử dụng các công nghệ tương tự
                  như localStorage hoặc session storage để lưu trạng thái và tùy
                  chọn sử dụng.
                </p>

                <ul className="ci-check-list">
                  <li>Ghi nhớ lựa chọn của người dùng.</li>
                  <li>Lưu trạng thái tạm thời của công cụ.</li>
                  <li>Duy trì một số chức năng cần thiết.</li>
                  <li>Hỗ trợ đo lường hiệu suất website.</li>
                </ul>
              </>
            ),
          },

          {
            title: "2. Cookie cần thiết",
            content: (
              <>
                <p>
                  Cookie cần thiết được sử dụng để website hoạt động đúng và an
                  toàn.
                </p>

                <ul className="ci-check-list">
                  <li>Duy trì chức năng cơ bản của website.</li>
                  <li>Hỗ trợ bảo mật và phát hiện hoạt động bất thường.</li>
                  <li>Ghi nhớ trạng thái cần thiết trong phiên sử dụng.</li>
                  <li>Đảm bảo các công cụ hoạt động ổn định.</li>
                </ul>

                <div className="ci-legal-note">
                  Một số chức năng có thể không hoạt động đầy đủ nếu cookie cần
                  thiết bị chặn.
                </div>
              </>
            ),
          },

          {
            title: "3. Cookie tùy chọn",
            content: (
              <>
                <p>
                  Cookie tùy chọn có thể được sử dụng để cải thiện trải nghiệm
                  và ghi nhớ lựa chọn của người dùng.
                </p>

                <ul className="ci-check-list">
                  <li>Ghi nhớ tùy chọn hiển thị.</li>
                  <li>Khôi phục trạng thái công cụ.</li>
                  <li>Lưu lựa chọn trước đó.</li>
                  <li>Giảm thao tác lặp lại khi quay lại website.</li>
                </ul>
              </>
            ),
          },

          {
            title: "4. LocalStorage và công nghệ tương tự",
            content: (
              <>
                <p>
                  Một số công cụ trên CareerInsight.vn có thể sử dụng
                  localStorage hoặc session storage thay cho cookie.
                </p>

                <ul className="ci-check-list">
                  <li>Lưu tiến độ checklist.</li>
                  <li>Lưu nghề hoặc lĩnh vực đã chọn.</li>
                  <li>Lưu trạng thái biểu mẫu.</li>
                  <li>Khôi phục dữ liệu sau khi tải lại trang.</li>
                </ul>

                <p>
                  Dữ liệu này thường được lưu trực tiếp trên thiết bị và có thể
                  bị xóa thông qua cài đặt trình duyệt.
                </p>
              </>
            ),
          },

          {
            title: "5. Cookie phân tích",
            content: (
              <>
                <p>
                  Nếu CareerInsight.vn triển khai công cụ phân tích, cookie phân
                  tích có thể được sử dụng để hiểu cách website được sử dụng.
                </p>

                <ul className="ci-check-list">
                  <li>Thống kê số lượt truy cập.</li>
                  <li>Xác định các trang được xem nhiều.</li>
                  <li>Đo thời gian sử dụng và hiệu suất.</li>
                  <li>Phát hiện lỗi hoặc trang hoạt động chưa tốt.</li>
                  <li>Cải thiện nội dung và trải nghiệm người dùng.</li>
                </ul>

                <div className="ci-legal-note">
                  Danh sách công cụ phân tích cụ thể sẽ được cập nhật khi
                  CareerInsight.vn thực sự triển khai các dịch vụ đó.
                </div>
              </>
            ),
          },

          {
            title: "6. Cookie quảng cáo",
            content: (
              <>
                <p>
                  CareerInsight.vn hiện không mặc định tuyên bố sử dụng cookie
                  quảng cáo hoặc remarketing.
                </p>

                <p>
                  Nếu website triển khai quảng cáo trong tương lai, chính sách
                  này sẽ được cập nhật để làm rõ:
                </p>

                <ul className="ci-check-list">
                  <li>Loại cookie quảng cáo được sử dụng.</li>
                  <li>Mục đích của hoạt động quảng cáo.</li>
                  <li>Nhà cung cấp quảng cáo liên quan.</li>
                  <li>Cách người dùng quản lý hoặc từ chối cookie.</li>
                </ul>
              </>
            ),
          },

          {
            title: "7. Cookie của bên thứ ba",
            content: (
              <>
                <p>
                  Một số dịch vụ bên thứ ba được tích hợp trên website có thể
                  đặt cookie theo chính sách riêng của họ.
                </p>

                <ul className="ci-check-list">
                  <li>Dịch vụ phân tích lưu lượng.</li>
                  <li>Dịch vụ giám sát hiệu suất và lỗi.</li>
                  <li>Dịch vụ lưu trữ hoặc phân phối nội dung.</li>
                  <li>Dịch vụ nhúng nội dung bên ngoài, nếu có.</li>
                </ul>

                <p>
                  CareerInsight.vn không kiểm soát hoàn toàn cookie do bên thứ
                  ba đặt và người dùng nên đọc chính sách của nhà cung cấp liên
                  quan.
                </p>
              </>
            ),
          },

          {
            title: "8. Quản lý và xóa cookie",
            content: (
              <>
                <p>
                  Người dùng có thể quản lý cookie thông qua cài đặt trình
                  duyệt.
                </p>

                <ul className="ci-check-list">
                  <li>Xem các cookie đang được lưu.</li>
                  <li>Xóa cookie theo từng website.</li>
                  <li>Chặn cookie của bên thứ ba.</li>
                  <li>Chặn toàn bộ cookie.</li>
                  <li>Xóa dữ liệu localStorage hoặc dữ liệu trang web.</li>
                </ul>

                <div className="ci-legal-note">
                  Việc chặn hoặc xóa cookie có thể khiến một số chức năng không
                  hoạt động đầy đủ hoặc làm mất trạng thái đã lưu.
                </div>
              </>
            ),
          },

          {
            title: "9. Sự đồng ý của người dùng",
            content: (
              <>
                <p>
                  Cookie cần thiết có thể được sử dụng để vận hành website mà
                  không cần lựa chọn riêng trong những trường hợp phù hợp.
                </p>

                <p>
                  Nếu CareerInsight.vn triển khai cookie phân tích, quảng cáo
                  hoặc cookie không thiết yếu, website có thể bổ sung cơ chế:
                </p>

                <ul className="ci-check-list">
                  <li>Thông báo việc sử dụng cookie.</li>
                  <li>Cho phép đồng ý hoặc từ chối.</li>
                  <li>Cho phép tùy chỉnh theo từng nhóm cookie.</li>
                  <li>Ghi nhớ lựa chọn của người dùng.</li>
                </ul>
              </>
            ),
          },

          {
            title: "10. Thay đổi chính sách",
            content: (
              <>
                <p>
                  Chính sách cookie có thể được cập nhật khi:
                </p>

                <ul className="ci-check-list">
                  <li>Website thay đổi cách sử dụng cookie.</li>
                  <li>Bổ sung công cụ phân tích.</li>
                  <li>Triển khai quảng cáo hoặc remarketing.</li>
                  <li>Thay đổi nhà cung cấp dịch vụ.</li>
                  <li>Có yêu cầu mới từ pháp luật.</li>
                </ul>

                <p>
                  Phiên bản mới sẽ được công bố tại chính URL này cùng ngày hiệu
                  lực mới.
                </p>
              </>
            ),
          },

          {
            title: "11. Liên hệ",
            content: (
              <>
                <p>
                  Nếu có câu hỏi về cookie hoặc cách CareerInsight.vn lưu dữ
                  liệu trên thiết bị, vui lòng liên hệ:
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