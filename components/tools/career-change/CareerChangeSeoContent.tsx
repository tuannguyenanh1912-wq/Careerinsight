import Link from "next/link";

const popularRoutes = [
  ["Kế toán sang Data Analyst", "ke-toan-doanh-nghiep", "data-analyst"],
  ["Marketing sang Business Analyst", "digital-marketing", "business-analyst"],
  ["QA phần mềm sang Business Analyst", "qaqc-phan-mem", "business-analyst"],
  ["Chăm sóc khách hàng sang Customer Success", "cham-soc-khach-hang", "customer-success"],
];

export default function CareerChangeSeoContent() {
  return (
    <div className="ci-seo-content">
      <section><span className="ci-kicker">Tóm tắt</span><h2>Kế hoạch chuyển nghề là gì?</h2><p>Kế hoạch chuyển nghề là lộ trình giúp bạn chuyển từ nghề hiện tại sang nghề mục tiêu bằng các bước có thể thực hiện: xác định phần kinh nghiệm được tận dụng, kỹ năng còn thiếu, khối lượng học, dự án cần làm, mốc hoàn thiện hồ sơ và thời điểm bắt đầu ứng tuyển. Công cụ này không thay thế quyết định nghề nghiệp; nó giúp biến một lựa chọn đã có thành kế hoạch hành động cụ thể.</p></section>
      <section className="ci-seo-list-section"><h2>5 bước chuyển nghề ít rủi ro hơn</h2><ul><li>Kiểm tra yêu cầu thực tế của nghề mục tiêu qua mô tả tuyển dụng.</li><li>Đối chiếu kỹ năng hiện có với kỹ năng cần bù.</li><li>Học có trọng tâm và tạo đầu ra thực hành.</li><li>Hoàn thiện CV, portfolio hoặc case study trước khi rời nghề cũ.</li><li>Ứng tuyển có chọn lọc, thu thập phản hồi rồi điều chỉnh kế hoạch.</li></ul></section>
      <section className="ci-seo-popular-section"><h2>Một số hướng chuyển nghề phổ biến</h2><div className="ci-popular-grid">{popularRoutes.map(([label, from, to]) => <Link key={label} href={`/cong-cu/ke-hoach-chuyen-nghe?from=${from}&to=${to}`}>{label}<span>Tạo lộ trình cá nhân →</span></Link>)}</div></section>
      <section className="ci-seo-faq-section"><h2>Câu hỏi thường gặp</h2><div className="ci-faq"><details><summary>30 tuổi có chuyển nghề được không?</summary><p>Có. Điều quan trọng không phải chỉ là tuổi, mà là khoảng cách kỹ năng, khả năng tài chính, thời gian học và cách bạn chuyển đổi kinh nghiệm cũ thành giá trị cho nghề mới.</p></details><details><summary>Nên nghỉ việc trước hay học song song?</summary><p>Phần lớn trường hợp nên học và thử trước khi nghỉ việc, đặc biệt khi nghề mới khác xa nghề hiện tại hoặc bạn chỉ chịu được rủi ro tài chính thấp.</p></details><details><summary>Bao giờ nên bắt đầu ứng tuyển?</summary><p>Bạn không cần hoàn thành 100%. Có thể ứng tuyển có chọn lọc khi đã nắm kỹ năng cốt lõi, có ít nhất hai bằng chứng thực hành và trình bày được lý do chuyển nghề hợp lý.</p></details><details><summary>Kế hoạch có mất khi làm mới trang không?</summary><p>Không. Kế hoạch đã tạo và những việc bạn đã đánh dấu hoàn thành sẽ được giữ lại để bạn tiếp tục khi quay lại trang.</p></details></div></section>
      <section className="ci-seo-more-section"><h2>Khám phá thêm trên CareerInsight</h2><p>Trước khi lập kế hoạch, bạn có thể dùng <Link href="/cong-cu/so-sanh-nghe">So sánh nghề</Link> để chọn hướng phù hợp. Sau khi chuyển thành công, dùng <Link href="/cong-cu/ke-hoach-thang-tien">Kế hoạch thăng tiến</Link> để xác định bước phát triển tiếp theo.</p></section>
    </div>
  );
}
