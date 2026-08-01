import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import "@/styles/legal-pages.css";

const SITE_URL = "https://careerinsight.vn";
const PAGE_PATH = "/chinh-sach-bien-tap-noi-dung";

const PAGE_TITLE = "Chính sách biên tập nội dung | CareerInsight.vn";
const PAGE_DESCRIPTION =
  "Nguyên tắc lựa chọn nguồn, xây dựng, kiểm tra, cập nhật và hiệu chỉnh nội dung trên CareerInsight.vn.";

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
  name: "Chính sách biên tập nội dung",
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
        eyebrow="Chính sách biên tập"
        title="Chính sách biên tập nội dung"
        description={PAGE_DESCRIPTION}
        updatedAt="22/07/2026"
        sections={[
          {
            title: "1. Mục tiêu nội dung",
            content: (
              <>
                <p>
                  Nội dung trên CareerInsight.vn được xây dựng nhằm giúp người
                  dùng hiểu nghề rõ hơn và đưa ra quyết định dựa trên dữ liệu.
                </p>

                <ul className="ci-check-list">
                  <li>Giúp người đọc hiểu rõ bản chất công việc.</li>
                  <li>Hỗ trợ so sánh các lựa chọn nghề nghiệp.</li>
                  <li>
                    Giải thích kỹ năng, thu nhập, áp lực và lộ trình phát triển.
                  </li>
                  <li>Phân tích tác động của AI và tự động hóa.</li>
                  <li>
                    Hỗ trợ người dùng đặt câu hỏi tốt hơn trước khi quyết định.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "2. Nguồn tham khảo",
            content: (
              <>
                <p>
                  CareerInsight.vn có thể tổng hợp và đối chiếu thông tin từ
                  nhiều nhóm nguồn khác nhau.
                </p>

                <ul className="ci-check-list">
                  <li>Văn bản và dữ liệu công khai.</li>
                  <li>Mô tả công việc và yêu cầu tuyển dụng.</li>
                  <li>Tài liệu nghề nghiệp, đào tạo và chứng chỉ.</li>
                  <li>Báo cáo thị trường lao động.</li>
                  <li>
                    Thông tin từ doanh nghiệp, trường học và tổ chức nghề nghiệp.
                  </li>
                  <li>Phân tích nội bộ dựa trên dữ liệu có cấu trúc.</li>
                </ul>
              </>
            ),
          },

          {
            title: "3. Nguyên tắc biên tập",
            content: (
              <>
                <p>
                  Nội dung được biên tập theo hướng rõ ràng, cân bằng và có thể
                  kiểm tra.
                </p>

                <ul className="ci-check-list">
                  <li>Rõ ràng và dễ hiểu.</li>
                  <li>Phân biệt dữ kiện với nhận định.</li>
                  <li>Trình bày cả cơ hội và hạn chế.</li>
                  <li>Không hứa hẹn thu nhập hoặc việc làm.</li>
                  <li>Không quảng bá trá hình.</li>
                  <li>
                    Không xem một nghề là phù hợp với tất cả mọi người.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "4. Nội dung được hỗ trợ bởi AI",
            content: (
              <>
                <p>
                  AI có thể được sử dụng để hỗ trợ tổ chức, tóm tắt, chuẩn hóa
                  hoặc phát triển bản nháp nội dung.
                </p>

                <ul className="ci-check-list">
                  <li>
                    Nội dung được hỗ trợ bởi AI vẫn phải tuân theo tiêu chuẩn
                    biên tập chung.
                  </li>
                  <li>
                    Kết quả tự động không được xem là đánh giá chuyên môn tuyệt
                    đối.
                  </li>
                  <li>
                    Người dùng cần tự đối chiếu trước khi áp dụng vào quyết định
                    quan trọng.
                  </li>
                </ul>

                <div className="ci-legal-note">
                  CareerInsight.vn không xem nội dung do AI hỗ trợ là nguồn duy
                  nhất để đưa ra kết luận về nghề nghiệp hoặc năng lực cá nhân.
                </div>
              </>
            ),
          },

          {
            title: "5. Thu nhập và dữ liệu thị trường",
            content: (
              <>
                <p>
                  Các mức thu nhập và dữ liệu thị trường trên website chỉ mang
                  tính tham khảo.
                </p>

                <ul className="ci-check-list">
                  <li>Kinh nghiệm và năng lực.</li>
                  <li>Vị trí và phạm vi trách nhiệm.</li>
                  <li>Khu vực làm việc.</li>
                  <li>Quy mô và loại hình doanh nghiệp.</li>
                  <li>Ngoại ngữ, chứng chỉ và kỹ năng chuyên môn.</li>
                  <li>Điều kiện thị trường tại từng thời điểm.</li>
                </ul>
              </>
            ),
          },

          {
            title: "6. Nội dung về AI",
            content: (
              <>
                <p>
                  Điểm tác động AI phản ánh khả năng một số nhiệm vụ được hỗ trợ,
                  thay đổi hoặc tự động hóa.
                </p>

                <ul className="ci-check-list">
                  <li>
                    Điểm cao không đồng nghĩa một nghề chắc chắn biến mất.
                  </li>
                  <li>
                    AI có thể làm thay đổi cách thực hiện công việc.
                  </li>
                  <li>
                    Tiêu chuẩn năng suất và phạm vi trách nhiệm có thể thay đổi.
                  </li>
                  <li>
                    Người lao động có thể cần nâng cấp kỹ năng để duy trì giá trị.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "7. Hiệu chỉnh và cập nhật",
            content: (
              <>
                <p>
                  Nội dung có thể được cập nhật khi xuất hiện thông tin mới hoặc
                  phát hiện dữ liệu chưa còn phù hợp.
                </p>

                <ul className="ci-check-list">
                  <li>Thị trường lao động thay đổi.</li>
                  <li>Quy định hoặc tiêu chuẩn nghề thay đổi.</li>
                  <li>Phát hiện lỗi dữ liệu.</li>
                  <li>Nhận được phản hồi có căn cứ.</li>
                  <li>Phương pháp phân tích được cải tiến.</li>
                </ul>
              </>
            ),
          },

          {
            title: "8. Báo lỗi nội dung",
            content: (
              <>
                <p>
                  Khi phát hiện thông tin chưa chính xác, người dùng nên gửi:
                </p>

                <ul className="ci-check-list">
                  <li>URL của trang liên quan.</li>
                  <li>Nội dung cần kiểm tra.</li>
                  <li>Lý do đề nghị hiệu chỉnh.</li>
                  <li>Nguồn đối chiếu nếu có.</li>
                </ul>

                <p>
                  Email:{" "}
                  <a href="mailto:contact@careerinsight.vn">
                    contact@careerinsight.vn
                  </a>
                </p>
              </>
            ),
          },

          {
            title: "9. Nội dung tài trợ",
            content: (
              <>
                <p>
                  Nếu website có nội dung tài trợ hoặc hợp tác thương mại, nội
                  dung đó cần được nhận diện rõ.
                </p>

                <ul className="ci-check-list">
                  <li>Không trình bày nội dung tài trợ như đánh giá độc lập.</li>
                  <li>Không che giấu mối quan hệ hợp tác thương mại.</li>
                  <li>
                    Không để yếu tố tài trợ làm thay đổi nguyên tắc biên tập cốt
                    lõi.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "10. Thay đổi chính sách",
            content: (
              <p>
                Chính sách có thể được cập nhật khi hoạt động của website, cách
                xây dựng nội dung hoặc quy định pháp luật thay đổi. Phiên bản mới
                sẽ được công bố tại chính URL này.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}