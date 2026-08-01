import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import "@/styles/legal-pages.css";

const SITE_URL = "https://careerinsight.vn";
const PAGE_PATH = "/tuyen-bo-mien-tru-trach-nhiem";

const PAGE_TITLE =
  "Tuyên bố miễn trừ trách nhiệm | CareerInsight.vn";

const PAGE_DESCRIPTION =
  "Giới hạn trách nhiệm khi sử dụng dữ liệu nghề nghiệp, mức lương, đánh giá AI và các công cụ trên CareerInsight.vn.";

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
  name: "Tuyên bố miễn trừ trách nhiệm",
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
        eyebrow="Miễn trừ trách nhiệm"
        title="Tuyên bố miễn trừ trách nhiệm"
        description={PAGE_DESCRIPTION}
        updatedAt="22/07/2026"
        sections={[
          {
            title: "1. Nội dung chỉ mang tính tham khảo",
            content: (
              <>
                <p>
                  CareerInsight.vn cung cấp thông tin nhằm hỗ trợ người dùng
                  tìm hiểu nghề nghiệp và đưa ra quyết định có thêm dữ liệu
                  tham khảo.
                </p>

                <ul className="ci-check-list">
                  <li>Không phải tư vấn nghề nghiệp cá nhân.</li>
                  <li>Không phải cam kết tuyển dụng.</li>
                  <li>Không phải tư vấn tuyển sinh chính thức.</li>
                  <li>
                    Không phải tư vấn pháp lý, tài chính, thuế, y tế hoặc
                    tâm lý.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "2. Không bảo đảm kết quả",
            content: (
              <>
                <p>
                  CareerInsight.vn không bảo đảm người dùng sẽ đạt được kết
                  quả cụ thể sau khi tham khảo nội dung trên website.
                </p>

                <ul className="ci-check-list">
                  <li>Tìm được việc làm.</li>
                  <li>Đạt mức thu nhập được mô tả.</li>
                  <li>Được thăng tiến trong thời gian nhất định.</li>
                  <li>Chuyển nghề thành công.</li>
                  <li>Được tuyển dụng bởi bất kỳ doanh nghiệp nào.</li>
                </ul>
              </>
            ),
          },

          {
            title: "3. Độ chính xác của thông tin",
            content: (
              <>
                <p>
                  Chúng tôi cố gắng duy trì nội dung chính xác và cập nhật,
                  tuy nhiên thông tin có thể thay đổi theo thời gian.
                </p>

                <ul className="ci-check-list">
                  <li>Thị trường lao động.</li>
                  <li>Mức lương.</li>
                  <li>Quy định pháp luật.</li>
                  <li>Tiêu chuẩn tuyển dụng.</li>
                  <li>Công nghệ và xu hướng AI.</li>
                </ul>
              </>
            ),
          },

          {
            title: "4. Kết quả từ các công cụ",
            content: (
              <>
                <p>
                  Các công cụ trên CareerInsight.vn hoạt động dựa trên dữ
                  liệu, quy tắc đánh giá và thông tin người dùng cung cấp.
                </p>

                <ul className="ci-check-list">
                  <li>Kết quả chỉ mang tính gợi ý.</li>
                  <li>Không phải kết luận tuyệt đối.</li>
                  <li>Không thay thế đánh giá của chuyên gia.</li>
                  <li>
                    Có thể thay đổi khi dữ liệu hoặc phương pháp đánh giá
                    được cập nhật.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "5. Đánh giá tác động của AI",
            content: (
              <>
                <p>
                  Điểm AI trên CareerInsight.vn phản ánh mức độ một số nhiệm
                  vụ có thể được hỗ trợ hoặc tự động hóa.
                </p>

                <ul className="ci-check-list">
                  <li>Không dự báo chắc chắn nghề sẽ biến mất.</li>
                  <li>Không dự báo cá nhân sẽ mất việc.</li>
                  <li>
                    Không thay thế các nghiên cứu hoặc dự báo chính thức.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "6. Liên kết đến website khác",
            content: (
              <>
                <p>
                  Website có thể chứa liên kết đến các trang của bên thứ ba.
                </p>

                <ul className="ci-check-list">
                  <li>CareerInsight.vn không sở hữu các website đó.</li>
                  <li>
                    Không chịu trách nhiệm về nội dung hoặc dữ liệu của bên
                    thứ ba.
                  </li>
                  <li>
                    Người dùng cần tự đánh giá trước khi sử dụng các website
                    ngoài.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "7. Giới hạn trách nhiệm",
            content: (
              <>
                <p>
                  Trong phạm vi pháp luật cho phép, CareerInsight.vn không
                  chịu trách nhiệm đối với các thiệt hại phát sinh do việc
                  sử dụng hoặc phụ thuộc hoàn toàn vào nội dung trên website.
                </p>

                <div className="ci-legal-note">
                  Người dùng nên kết hợp nhiều nguồn thông tin và cân nhắc
                  hoàn cảnh thực tế trước khi đưa ra quyết định học tập,
                  nghề nghiệp hoặc tài chính.
                </div>
              </>
            ),
          },

          {
            title: "8. Trách nhiệm của người dùng",
            content: (
              <>
                <p>
                  Người dùng chịu trách nhiệm đối với các quyết định của
                  mình khi sử dụng thông tin trên CareerInsight.vn.
                </p>

                <ul className="ci-check-list">
                  <li>Kiểm tra thông tin từ nhiều nguồn.</li>
                  <li>Đánh giá hoàn cảnh cá nhân.</li>
                  <li>Tham khảo chuyên gia khi cần.</li>
                  <li>
                    Không xem kết quả công cụ là quyết định cuối cùng.
                  </li>
                </ul>
              </>
            ),
          },

          {
            title: "9. Liên hệ",
            content: (
              <>
                <p>
                  Nếu phát hiện nội dung chưa chính xác hoặc có câu hỏi về
                  tuyên bố miễn trừ trách nhiệm, vui lòng liên hệ:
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