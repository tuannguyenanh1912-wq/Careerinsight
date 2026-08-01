import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import "@/styles/legal-pages.css";

const SITE_URL = "https://careerinsight.vn";
const PAGE_PATH = "/gioi-thieu";

export const metadata: Metadata = {
  title: 'Giới thiệu CareerInsight.vn | Hệ thống tri thức nghề nghiệp Việt Nam',
  description: 'Tìm hiểu mục tiêu, phạm vi nội dung và cách CareerInsight.vn giúp người Việt hiểu nghề, so sánh lựa chọn và xây dựng kế hoạch phát triển sự nghiệp.',
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: 'Giới thiệu CareerInsight.vn | Hệ thống tri thức nghề nghiệp Việt Nam',
    description: 'Tìm hiểu mục tiêu, phạm vi nội dung và cách CareerInsight.vn giúp người Việt hiểu nghề, so sánh lựa chọn và xây dựng kế hoạch phát triển sự nghiệp.',
    url: PAGE_PATH,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: 'Giới thiệu CareerInsight.vn | Hệ thống tri thức nghề nghiệp Việt Nam',
    description: 'Tìm hiểu mục tiêu, phạm vi nội dung và cách CareerInsight.vn giúp người Việt hiểu nghề, so sánh lựa chọn và xây dựng kế hoạch phát triển sự nghiệp.',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: 'Giới thiệu CareerInsight.vn',
  description: 'Tìm hiểu mục tiêu, phạm vi nội dung và cách CareerInsight.vn giúp người Việt hiểu nghề, so sánh lựa chọn và xây dựng kế hoạch phát triển sự nghiệp.',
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <LegalPage
        eyebrow='Giới thiệu'
        title='Giới thiệu CareerInsight.vn'
        description='Tìm hiểu mục tiêu, phạm vi nội dung và cách CareerInsight.vn giúp người Việt hiểu nghề, so sánh lựa chọn và xây dựng kế hoạch phát triển sự nghiệp.'
        sections={[
  {
    title: "Sứ mệnh của CareerInsight.vn",
    content: (
      <>
        <p>
          CareerInsight.vn được xây dựng nhằm giúp người Việt hiểu đúng về nghề
          nghiệp trước khi lựa chọn ngành học, ứng tuyển, phát triển hoặc chuyển
          hướng sự nghiệp.
        </p>

        <ul className="ci-check-list">
          <li>Hiểu bản chất công việc thay vì chỉ đọc mô tả tuyển dụng.</li>
          <li>So sánh nhiều nghề trên cùng một hệ tiêu chí.</li>
          <li>Lập kế hoạch phát triển nghề nghiệp theo từng giai đoạn.</li>
          <li>Đánh giá tác động của AI đối với từng nghề.</li>
          <li>Ra quyết định dựa trên dữ liệu thay vì cảm tính.</li>
        </ul>
      </>
    ),
  },

  {
    title: "CareerInsight.vn dành cho ai?",
    content: (
      <>
        <p>
          Website phù hợp với nhiều nhóm người dùng đang quan tâm đến học tập,
          việc làm và phát triển nghề nghiệp.
        </p>

        <ul className="ci-check-list">
          <li>Học sinh và phụ huynh tìm hiểu ngành học và nghề nghiệp.</li>
          <li>Sinh viên chuẩn bị thực tập hoặc tìm việc đầu tiên.</li>
          <li>Người đi làm muốn tăng thu nhập hoặc thăng tiến.</li>
          <li>Người muốn chuyển nghề hoặc mở rộng kỹ năng.</li>
          <li>Nhà quản lý và nhân sự cần hiểu đặc điểm từng nghề.</li>
          <li>Người muốn theo dõi tác động của AI lên thị trường lao động.</li>
        </ul>
      </>
    ),
  },

  {
    title: "CareerInsight.vn hiện cung cấp",
    content: (
      <>
        <p>
          CareerInsight.vn hướng tới việc trở thành thư viện dữ liệu nghề nghiệp
          dành cho thị trường lao động Việt Nam.
        </p>

        <ul className="ci-check-list">
          <li>Hồ sơ nghề nghiệp chi tiết.</li>
          <li>20 lĩnh vực nghề nghiệp.</li>
          <li>Công cụ so sánh nghề.</li>
          <li>Công cụ định hướng nghề nghiệp.</li>
          <li>Kế hoạch thăng tiến.</li>
          <li>Kế hoạch xin việc.</li>
          <li>Kế hoạch chuyển nghề.</li>
          <li>Kế hoạch tuyển dụng.</li>
          <li>Công cụ đánh giá tác động của AI.</li>
        </ul>
      </>
    ),
  },

  {
    title: "Nội dung được xây dựng như thế nào?",
    content: (
      <>
        <p>
          Nội dung trên CareerInsight.vn được tổng hợp và chuẩn hóa từ nhiều
          nguồn tham khảo nhằm giúp người dùng dễ tra cứu, so sánh và áp dụng.
        </p>

        <ul className="ci-check-list">
          <li>Dữ liệu công khai.</li>
          <li>Mô tả tuyển dụng thực tế.</li>
          <li>Tiêu chuẩn nghề nghiệp.</li>
          <li>Tài liệu đào tạo và chứng chỉ.</li>
          <li>Báo cáo thị trường lao động.</li>
          <li>Phân tích nội bộ từ dữ liệu nghề nghiệp.</li>
        </ul>

        <div className="ci-legal-note">
          Một số nội dung và công cụ có thể được AI hỗ trợ trong quá trình tổng
          hợp, phân tích và chuẩn hóa dữ liệu. Kết quả luôn mang tính tham khảo
          và không thay thế quyết định của người dùng.
        </div>
      </>
    ),
  },

  {
    title: "Nguyên tắc hoạt động",
    content: (
      <>
        <ul className="ci-check-list">
          <li>Ưu tiên tính chính xác và dễ hiểu.</li>
          <li>Trình bày cả cơ hội và rủi ro của từng nghề.</li>
          <li>Không hứa hẹn việc làm hoặc mức thu nhập.</li>
          <li>Không quảng bá trá hình cho doanh nghiệp hoặc trường học.</li>
          <li>Luôn cập nhật khi có thay đổi đáng tin cậy.</li>
          <li>Tôn trọng quyền riêng tư của người dùng.</li>
        </ul>
      </>
    ),
  },

  {
    title: "Tầm nhìn phát triển",
    content: (
      <>
        <p>
          CareerInsight.vn hướng tới việc xây dựng hệ sinh thái dữ liệu nghề
          nghiệp giúp người Việt đưa ra quyết định học tập và phát triển sự
          nghiệp dựa trên dữ liệu.
        </p>

        <ul className="ci-check-list">
          <li>Mở rộng thư viện nghề nghiệp.</li>
          <li>Bổ sung dữ liệu thị trường lao động.</li>
          <li>Phát triển thêm các công cụ AI hỗ trợ nghề nghiệp.</li>
          <li>Xây dựng dữ liệu kỹ năng và chứng chỉ.</li>
          <li>Kết nối giữa nghề nghiệp, kỹ năng và lộ trình học tập.</li>
        </ul>
      </>
    ),
  },

  {
    title: "Liên hệ",
    content: (
      <>
        <p>
          Chúng tôi luôn hoan nghênh mọi góp ý nhằm cải thiện chất lượng dữ liệu
          và trải nghiệm sử dụng.
        </p>

        <ul className="ci-check-list">
          <li>Báo lỗi nội dung.</li>
          <li>Đề xuất cập nhật thông tin nghề nghiệp.</li>
          <li>Góp ý về trải nghiệm website.</li>
          <li>Trao đổi về hợp tác nội dung hoặc dữ liệu.</li>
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
]}
      />
    </>
  );
}
