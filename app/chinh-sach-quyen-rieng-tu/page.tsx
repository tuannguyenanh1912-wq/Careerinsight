import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import "@/styles/legal-pages.css";

const SITE_URL = "https://careerinsight.vn";
const PAGE_PATH = "/chinh-sach-quyen-rieng-tu";

const PAGE_TITLE = "Chính sách quyền riêng tư | CareerInsight.vn";

const PAGE_DESCRIPTION =
  "Cách CareerInsight.vn thu thập, sử dụng, lưu trữ và bảo vệ dữ liệu khi người dùng truy cập website và sử dụng các công cụ.";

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
  name: "Chính sách quyền riêng tư",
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
        eyebrow="Quyền riêng tư"
        title="Chính sách quyền riêng tư"
        description={PAGE_DESCRIPTION}
        updatedAt="22/07/2026"
        sections={[
          {
            title: "1. Phạm vi áp dụng",
            content: (
              <>
                <p>
                  Chính sách này áp dụng đối với việc truy cập và sử dụng các
                  nội dung, công cụ và chức năng do CareerInsight.vn cung cấp.
                </p>

                <ul className="ci-check-list">
                  <li>Website CareerInsight.vn.</li>
                  <li>Các trang hồ sơ nghề nghiệp và lĩnh vực.</li>
                  <li>Các công cụ nghề nghiệp.</li>
                  <li>Biểu mẫu liên hệ và phản hồi.</li>
                  <li>
                    Các dịch vụ trực tuyến khác do CareerInsight.vn vận hành.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "2. Dữ liệu có thể được xử lý",
            content: (
              <>
                <h3>Dữ liệu người dùng chủ động cung cấp</h3>

                <ul className="ci-check-list">
                  <li>Nội dung gửi qua email hoặc biểu mẫu liên hệ.</li>
                  <li>
                    Nghề nghiệp, kinh nghiệm, kỹ năng hoặc mục tiêu nhập vào
                    công cụ.
                  </li>
                  <li>Lựa chọn và câu trả lời tự đánh giá.</li>
                  <li>Phản hồi về nội dung, dữ liệu hoặc lỗi website.</li>
                </ul>

                <h3>Dữ liệu kỹ thuật</h3>

                <ul className="ci-check-list">
                  <li>Địa chỉ IP.</li>
                  <li>Loại thiết bị, trình duyệt và hệ điều hành.</li>
                  <li>Thời điểm truy cập.</li>
                  <li>Trang được xem và trang giới thiệu.</li>
                  <li>Dữ liệu hiệu suất và lỗi kỹ thuật.</li>
                  <li>Vị trí địa lý ở mức gần đúng, nếu có.</li>
                </ul>

                <h3>Dữ liệu lưu trên thiết bị</h3>

                <p>
                  Một số công cụ có thể sử dụng localStorage, session storage
                  hoặc công nghệ tương tự để lưu trạng thái trực tiếp trên thiết
                  bị của người dùng.
                </p>

                <ul className="ci-check-list">
                  <li>Lựa chọn tạm thời.</li>
                  <li>Tiến độ checklist.</li>
                  <li>Trạng thái công cụ.</li>
                  <li>Tùy chọn sử dụng.</li>
                </ul>

                <div className="ci-legal-note">
                  Người dùng không nên nhập số căn cước, thông tin tài chính,
                  dữ liệu sức khỏe hoặc dữ liệu nhạy cảm khác nếu công cụ không
                  yêu cầu.
                </div>
              </>
            ),
          },

          {
            title: "3. Mục đích xử lý dữ liệu",
            content: (
              <>
                <p>
                  Dữ liệu có thể được xử lý nhằm duy trì hoạt động và cải thiện
                  chất lượng của CareerInsight.vn.
                </p>

                <ul className="ci-check-list">
                  <li>Cung cấp chức năng của website.</li>
                  <li>Tạo kết quả từ các công cụ nghề nghiệp.</li>
                  <li>Ghi nhớ trạng thái hoặc tiến độ sử dụng.</li>
                  <li>Phân tích hiệu suất và cách website được sử dụng.</li>
                  <li>Phát hiện lỗi hoặc vấn đề bảo mật.</li>
                  <li>Cải thiện nội dung và trải nghiệm.</li>
                  <li>Trả lời yêu cầu liên hệ và phản hồi.</li>
                  <li>Tuân thủ yêu cầu pháp luật hợp lệ.</li>
                </ul>
              </>
            ),
          },

          {
            title: "4. Cơ sở xử lý dữ liệu",
            content: (
              <>
                <p>
                  Tùy từng trường hợp, hoạt động xử lý dữ liệu có thể dựa trên:
                </p>

                <ul className="ci-check-list">
                  <li>Sự đồng ý của người dùng.</li>
                  <li>
                    Yêu cầu cần thiết để cung cấp chức năng mà người dùng chủ
                    động sử dụng.
                  </li>
                  <li>
                    Lợi ích hợp pháp trong việc vận hành, bảo mật và cải thiện
                    website.
                  </li>
                  <li>Nghĩa vụ pháp lý áp dụng.</li>
                </ul>
              </>
            ),
          },

          {
            title: "5. Cookie và công nghệ tương tự",
            content: (
              <>
                <p>
                  CareerInsight.vn có thể sử dụng cookie hoặc công nghệ tương tự
                  cho các mục đích cần thiết và đo lường hiệu suất.
                </p>

                <ul className="ci-check-list">
                  <li>Duy trì chức năng cơ bản của website.</li>
                  <li>Ghi nhớ tùy chọn của người dùng.</li>
                  <li>Đo lường lưu lượng và hiệu suất.</li>
                  <li>Phát hiện lỗi hoặc hành vi bất thường.</li>
                </ul>

                <p>
                  Người dùng có thể điều chỉnh hoặc xóa cookie trong cài đặt
                  trình duyệt. Việc tắt một số cookie có thể làm một số chức
                  năng hoạt động không đầy đủ.
                </p>
              </>
            ),
          },

          {
            title: "6. Chia sẻ dữ liệu",
            content: (
              <>
                <p>
                  CareerInsight.vn không bán dữ liệu cá nhân của người dùng.
                </p>

                <p>Dữ liệu chỉ có thể được chia sẻ trong các trường hợp:</p>

                <ul className="ci-check-list">
                  <li>
                    Với nhà cung cấp dịch vụ cần thiết để vận hành website.
                  </li>
                  <li>Khi người dùng đã đồng ý.</li>
                  <li>Khi có yêu cầu hợp pháp từ cơ quan có thẩm quyền.</li>
                  <li>
                    Khi cần bảo vệ quyền, tài sản, an toàn hoặc bảo mật của
                    website và người dùng.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "7. Nhà cung cấp dịch vụ",
            content: (
              <>
                <p>
                  CareerInsight.vn có thể sử dụng các nhà cung cấp bên thứ ba
                  để hỗ trợ vận hành website.
                </p>

                <ul className="ci-check-list">
                  <li>Lưu trữ và phân phối website.</li>
                  <li>Phân tích lưu lượng truy cập.</li>
                  <li>Theo dõi hiệu suất và lỗi.</li>
                  <li>Chống spam hoặc tấn công.</li>
                  <li>Quản lý email và phản hồi.</li>
                </ul>

                <div className="ci-legal-note">
                  Danh sách nhà cung cấp cụ thể sẽ được cập nhật khi các dịch vụ
                  đó thực sự được triển khai trên CareerInsight.vn.
                </div>
              </>
            ),
          },

          {
            title: "8. Thời gian lưu trữ",
            content: (
              <>
                <p>
                  Dữ liệu được lưu trong thời gian cần thiết cho mục đích xử lý
                  hoặc theo yêu cầu pháp luật.
                </p>

                <ul className="ci-check-list">
                  <li>
                    Dữ liệu kỹ thuật được lưu theo chu kỳ của hệ thống hoặc nhà
                    cung cấp hạ tầng.
                  </li>
                  <li>
                    Nội dung liên hệ được lưu trong thời gian cần thiết để xử lý
                    yêu cầu.
                  </li>
                  <li>
                    Dữ liệu trong localStorage tồn tại cho đến khi người dùng
                    xóa hoặc website thay đổi cơ chế lưu.
                  </li>
                  <li>
                    Dữ liệu phân tích được lưu theo cấu hình của dịch vụ được
                    sử dụng.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "9. Bảo vệ dữ liệu",
            content: (
              <>
                <p>
                  CareerInsight.vn áp dụng các biện pháp kỹ thuật và tổ chức hợp
                  lý để hạn chế:
                </p>

                <ul className="ci-check-list">
                  <li>Truy cập trái phép.</li>
                  <li>Mất mát hoặc phá hủy dữ liệu.</li>
                  <li>Sử dụng sai mục đích.</li>
                  <li>Thay đổi hoặc tiết lộ không được phép.</li>
                </ul>

                <div className="ci-legal-note">
                  Không có phương thức truyền hoặc lưu trữ dữ liệu trên Internet
                  nào bảo đảm an toàn tuyệt đối.
                </div>
              </>
            ),
          },

          {
            title: "10. Quyền của người dùng",
            content: (
              <>
                <p>
                  Tùy trường hợp và quy định áp dụng, người dùng có thể có các
                  quyền sau:
                </p>

                <ul className="ci-check-list">
                  <li>Biết về hoạt động xử lý dữ liệu.</li>
                  <li>Truy cập dữ liệu cá nhân.</li>
                  <li>Yêu cầu chỉnh sửa dữ liệu.</li>
                  <li>Yêu cầu xóa dữ liệu.</li>
                  <li>Yêu cầu hạn chế hoặc phản đối xử lý.</li>
                  <li>Rút lại sự đồng ý.</li>
                  <li>Khiếu nại theo quy định.</li>
                </ul>
              </>
            ),
          },

          {
            title: "11. Dữ liệu của trẻ em",
            content: (
              <>
                <p>
                  CareerInsight.vn có nội dung có thể hữu ích cho học sinh và
                  phụ huynh.
                </p>

                <ul className="ci-check-list">
                  <li>
                    Người chưa đủ tuổi tự quyết định việc cung cấp dữ liệu nên
                    sử dụng website dưới sự hướng dẫn của cha mẹ hoặc người
                    giám hộ.
                  </li>
                  <li>
                    CareerInsight.vn không chủ động yêu cầu trẻ em cung cấp dữ
                    liệu nhạy cảm.
                  </li>
                  <li>
                    Cha mẹ hoặc người giám hộ có thể liên hệ để yêu cầu kiểm tra
                    hoặc xóa dữ liệu không phù hợp.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "12. Liên kết bên thứ ba",
            content: (
              <p>
                Website có thể chứa liên kết tới các trang bên ngoài. Chính sách
                này không điều chỉnh cách bên thứ ba thu thập hoặc sử dụng dữ
                liệu. Người dùng nên đọc chính sách quyền riêng tư của website
                bên thứ ba trước khi cung cấp thông tin.
              </p>
            ),
          },

          {
            title: "13. Liên hệ về quyền riêng tư",
            content: (
              <>
                <p>
                  Người dùng có thể gửi yêu cầu liên quan đến dữ liệu cá nhân
                  hoặc quyền riêng tư tới:
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:contact@careerinsight.vn">
                    contact@careerinsight.vn
                  </a>
                </p>

                <p>
                  Yêu cầu nên mô tả rõ dữ liệu liên quan và nội dung cần xử lý.
                  CareerInsight.vn có thể yêu cầu xác minh hợp lý trước khi thực
                  hiện yêu cầu.
                </p>
              </>
            ),
          },

          {
            title: "14. Thay đổi chính sách",
            content: (
              <>
                <p>
                  Chính sách quyền riêng tư có thể được cập nhật khi:
                </p>

                <ul className="ci-check-list">
                  <li>Website bổ sung chức năng.</li>
                  <li>Thay đổi nhà cung cấp dịch vụ.</li>
                  <li>Thay đổi cách xử lý dữ liệu.</li>
                  <li>Có yêu cầu mới từ pháp luật.</li>
                </ul>

                <p>
                  Phiên bản cập nhật sẽ được công bố tại chính URL này cùng ngày
                  hiệu lực mới.
                </p>
              </>
            ),
          },
        ]}
      />
    </>
  );
}