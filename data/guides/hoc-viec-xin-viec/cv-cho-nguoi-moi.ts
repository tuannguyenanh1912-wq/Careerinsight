import type { GuideData } from "@/lib/guides/types";

export const cvChoNguoiMoiGuide: GuideData = {
  slug: "cv-cho-nguoi-moi",
  hubSlug: "hoc-viec-xin-viec",
  summary: "CV của người mới nên gói gọn trong một trang, ưu tiên trải nghiệm liên quan và dùng bằng chứng cụ thể thay cho các tính từ chung chung.",
  publishedAt: "2026-07-19",
  updatedAt: "2026-07-19",
  readingMinutes: 9,
  featured: true,
  entities: [
    { name: "Curriculum vitae", alternateName: "CV", type: "Thing" },
    { name: "Hồ sơ ứng tuyển", type: "Thing" },
    { name: "Tuyển dụng", type: "Thing" },
  ],
  seo: {
    keywords: ["CV cho người mới", "CV chưa có kinh nghiệm", "CV sinh viên mới ra trường", "cách viết CV"],
    title: "CV cho người mới ra trường & chưa có kinh nghiệm | CareerInsight.vn",
    description: "Hướng dẫn viết CV cho sinh viên, người mới ra trường và người chưa có kinh nghiệm: cấu trúc, ví dụ, lỗi thường gặp và checklist trước khi gửi.",
    openGraphDescription: "Cách viết CV rõ ràng, có bằng chứng và phù hợp với vị trí ứng tuyển cho người mới.",
    twitterDescription: "Hướng dẫn cấu trúc CV, cách viết dự án, kỹ năng và checklist trước khi gửi.",
  },
  eyebrow: "Học việc & Xin việc",
  hubHref: "/hoc-viec-xin-viec",
  title: "CV cho người mới ra trường và chưa có kinh nghiệm",
  description:
    "Một CV tốt không cần chứng minh bạn đã làm việc nhiều năm. CV cần giúp nhà tuyển dụng nhìn thấy hướng nghề rõ ràng, năng lực có thể kiểm chứng và khả năng học việc của bạn.",
  primaryAction: {
    label: "Tạo kế hoạch xin việc",
    href: "/cong-cu/ke-hoach-xin-viec",
    icon: "roadmap",
  },
  secondaryAction: {
    label: "Chuẩn bị phỏng vấn",
    href: "/hoc-viec-xin-viec/chuan-bi-phong-van",
    icon: "interview",
  },
  checklistTitle: "5 bước hoàn thiện CV",
  checklistItems: [
    "Xác định vị trí mục tiêu",
    "Chọn trải nghiệm liên quan",
    "Viết nội dung có bằng chứng",
    "Rút gọn còn 1 trang",
    "Xuất PDF và kiểm tra lại",
  ],
  summaryTitle: "Tóm tắt nhanh trước khi bắt đầu",
  summaryDescription:
    "Đây là những nguyên tắc cơ bản giúp CV của người mới rõ ràng, dễ đọc và phù hợp hơn với cách nhà tuyển dụng sàng lọc hồ sơ.",
  summaries: [
    { title: "Độ dài", description: "Ưu tiên 1 trang. Chỉ dùng 2 trang khi có nhiều dự án hoặc kinh nghiệm thật sự liên quan.", icon: "cv" },
    { title: "Định dạng", description: "Gửi bản PDF để giữ nguyên bố cục. Tên file nên có họ tên và vị trí ứng tuyển.", icon: "checklist" },
    { title: "Kinh nghiệm", description: "Có thể dùng đồ án, dự án cá nhân, hoạt động, thực tập và công việc bán thời gian.", icon: "briefcase" },
    { title: "Mức độ phù hợp", description: "Mỗi CV nên điều chỉnh theo mô tả công việc thay vì dùng một bản cho mọi vị trí.", icon: "skills" },
  ],
  processTitle: "Quy trình viết CV không bị lan man",
  processDescription:
    "Hãy đi từ vị trí mục tiêu đến bằng chứng năng lực. Cách này giúp bạn tránh liệt kê quá nhiều thông tin nhưng vẫn không cho thấy mình phù hợp ở đâu.",
  processSteps: [
    "Đọc kỹ mô tả công việc và đánh dấu các yêu cầu quan trọng",
    "Liệt kê trải nghiệm học tập, dự án và hoạt động liên quan",
    "Chuyển mỗi trải nghiệm thành hành động và kết quả cụ thể",
    "Sắp xếp nội dung theo mức độ liên quan với vị trí",
    "Kiểm tra từ khóa, lỗi chính tả và khả năng đọc nhanh",
  ],
  contentTitle: "Cấu trúc CV nên có",
  contentDescription:
    "Không phải mục nào cũng cần dài. Mỗi phần chỉ nên giữ lại thông tin giúp nhà tuyển dụng hiểu bạn là ai, đã làm được gì và có thể đảm nhận điều gì.",
  contentCards: [
    { title: "Thông tin cá nhân", description: "Họ tên, số điện thoại, email chuyên nghiệp, nơi ở hiện tại và liên kết hồ sơ phù hợp.", icon: "human" },
    { title: "Mục tiêu nghề nghiệp", description: "Nêu vị trí muốn theo đuổi, năng lực bạn đang phát triển và giá trị muốn đóng góp.", icon: "compass" },
    { title: "Học vấn", description: "Trường, chuyên ngành, thời gian học, GPA nếu nổi bật và môn học liên quan khi thực sự cần.", icon: "school" },
    { title: "Dự án", description: "Cho biết mục tiêu, vai trò, công cụ đã dùng, phần việc bạn thực hiện và kết quả đạt được.", icon: "work" },
    { title: "Kỹ năng", description: "Ưu tiên kỹ năng có liên quan trực tiếp đến vị trí và có thể chứng minh qua dự án hoặc hoạt động.", icon: "skills" },
    { title: "Chứng chỉ & hoạt động", description: "Chỉ giữ những chứng chỉ, cuộc thi, câu lạc bộ hoặc hoạt động có giá trị với công việc.", icon: "learning" },
  ],
  exampleTitle: "Viết bằng bằng chứng, không chỉ bằng tính từ",
  exampleDescription:
    "Nhà tuyển dụng khó đánh giá các mô tả chung chung. Một câu tốt nên cho thấy bạn đã làm gì, trong bối cảnh nào và tạo ra kết quả gì.",
  examples: [
    { label: "Chưa tốt", title: "Mục tiêu nghề nghiệp", content: "Là người năng động, chăm chỉ, ham học hỏi và mong muốn làm việc trong môi trường chuyên nghiệp.", tone: "bad" },
    { label: "Tốt hơn", title: "Mục tiêu nghề nghiệp", content: "Ứng tuyển vị trí Marketing Intern để phát triển kỹ năng nội dung và phân tích hiệu quả chiến dịch; có kinh nghiệm triển khai nội dung cho dự án sinh viên và sử dụng Canva, Google Sheets.", tone: "good" },
    { label: "Chưa tốt", title: "Mô tả dự án", content: "Tham gia làm website bán hàng cùng nhóm và hỗ trợ các công việc được giao.", tone: "bad" },
    { label: "Tốt hơn", title: "Mô tả dự án", content: "Phụ trách nghiên cứu nhu cầu người dùng, viết nội dung cho 12 trang sản phẩm và phối hợp kiểm thử trước khi nhóm trình bày sản phẩm cuối kỳ.", tone: "good" },
  ],
  mistakesTitle: "Những lỗi làm CV của người mới yếu đi",
  mistakesDescription:
    "Phần lớn CV không bị loại vì thiếu kinh nghiệm, mà vì thông tin khó đọc, thiếu trọng tâm hoặc không cho thấy mức độ phù hợp với vị trí.",
  mistakes: [
    "Dùng một CV giống nhau cho mọi công việc",
    "Viết mục tiêu nghề nghiệp quá chung chung",
    "Liệt kê nhiệm vụ nhưng không nói vai trò hoặc kết quả",
    "Đưa quá nhiều kỹ năng nhưng không có bằng chứng",
    "Dùng email, ảnh hoặc tên file thiếu chuyên nghiệp",
    "Thiết kế quá phức tạp khiến nội dung khó đọc",
    "Sai chính tả, lỗi căn lề hoặc ngày tháng không thống nhất",
    "Ghi thông tin không trung thực hoặc phóng đại quá mức",
  ],
  finalChecklistTitle: "Checklist trước khi gửi CV",
  finalChecklistDescription:
    "Dành vài phút kiểm tra lại các điểm sau trước mỗi lần ứng tuyển. Đây là bước nhỏ nhưng có thể loại bỏ nhiều lỗi đáng tiếc.",
  finalChecklist: [
    { title: "Đúng vị trí", description: "Tiêu đề, mục tiêu và nội dung chính đều hướng đến công việc đang ứng tuyển.", icon: "role" },
    { title: "Dễ đọc", description: "Font chữ, khoảng cách, thứ tự thông tin và tiêu đề phần nhất quán trên toàn CV.", icon: "cv" },
    { title: "Có bằng chứng", description: "Các kỹ năng quan trọng được thể hiện qua dự án, kết quả hoặc trải nghiệm cụ thể.", icon: "checklist" },
    { title: "File hoàn chỉnh", description: "Đã xuất PDF, mở thử trên điện thoại và máy tính, đặt tên file rõ ràng.", icon: "shield" },
  ],
  faqTitle: "Câu hỏi thường gặp khi viết CV",
  faqDescription: "Các băn khoăn phổ biến nhất của sinh viên và người mới ra trường khi chuẩn bị hồ sơ ứng tuyển.",
  faqs: [
    { title: "Chưa có kinh nghiệm thì viết gì?", description: "Hãy dùng đồ án, dự án cá nhân, hoạt động câu lạc bộ, công việc bán thời gian, thực tập và những trải nghiệm cho thấy kỹ năng liên quan." },
    { title: "Có nên ghi GPA không?", description: "Nên ghi khi GPA tốt, nhà tuyển dụng yêu cầu hoặc vị trí coi trọng nền tảng học thuật. Nếu không nổi bật, có thể bỏ." },
    { title: "CV có cần ảnh không?", description: "Không bắt buộc với nhiều vị trí. Nếu dùng ảnh, chọn ảnh rõ mặt, ánh sáng tốt, trang phục phù hợp và nền đơn giản." },
    { title: "Có nên dùng Canva?", description: "Có thể, nhưng nên chọn mẫu đơn giản, dễ đọc, ít cột và tránh dùng quá nhiều biểu đồ kỹ năng hoặc yếu tố trang trí." },
    { title: "Có cần viết CV bằng tiếng Anh?", description: "Chỉ nên dùng khi tin tuyển dụng, môi trường làm việc hoặc nhà tuyển dụng yêu cầu. Nội dung chính xác quan trọng hơn việc cố dùng từ phức tạp." },
    { title: "Mỗi lần ứng tuyển có phải sửa CV không?", description: "Có. Bạn không cần viết lại toàn bộ, nhưng nên điều chỉnh mục tiêu, thứ tự trải nghiệm và từ khóa theo từng vị trí." },
  ],
  related: [
    { title: "Chuẩn bị phỏng vấn", description: "Biến nội dung trong CV thành câu trả lời rõ ràng, có ví dụ và phù hợp với vị trí.", href: "/hoc-viec-xin-viec/chuan-bi-phong-van", icon: "interview", cta: "Xem hướng dẫn →" },
    { title: "Kế hoạch xin việc", description: "Xác định nghề mục tiêu, kỹ năng còn thiếu và thứ tự các bước cần chuẩn bị.", href: "/cong-cu/ke-hoach-xin-viec", icon: "roadmap", cta: "Tạo kế hoạch →" },
    { title: "Thư viện nghề", description: "Đọc nhiệm vụ, kỹ năng và lộ trình của nghề trước khi điều chỉnh CV.", href: "/nghe-nghiep", icon: "library", cta: "Khám phá nghề →" },
  ],
  finalCta: {
    title: "Đừng chỉ sửa CV rồi nộp hàng loạt",
    description: "Một CV tốt bắt đầu từ việc hiểu vị trí mục tiêu. Hãy xác định nghề, kỹ năng còn thiếu và lộ trình ứng tuyển trước khi gửi hồ sơ.",
    label: "Tạo kế hoạch xin việc",
    href: "/cong-cu/ke-hoach-xin-viec",
    icon: "roadmap",
  },
};
