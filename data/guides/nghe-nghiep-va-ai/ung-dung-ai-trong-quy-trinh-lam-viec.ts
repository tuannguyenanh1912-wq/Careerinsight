import type { GuideData } from "@/lib/guides/types";

export const ungDungAiTrongQuyTrinhLamViecGuide: GuideData = {
  slug: "ung-dung-ai-trong-quy-trinh-lam-viec",
  hubSlug: "nghe-nghiep-va-ai",
  summary:
    "Đưa AI vào quy trình làm việc hiệu quả không phải là thay con người ở mọi bước. Hãy chọn đúng điểm nghẽn, thiết kế bước kiểm tra và đo hiệu quả trước khi mở rộng.",
  publishedAt: "2026-07-19",
  updatedAt: "2026-07-19",
  readingMinutes: 12,
  featured: true,
  entities: [
    { name: "Ứng dụng AI trong quy trình làm việc", type: "Thing" },
    { name: "Tự động hóa quy trình", type: "Thing" },
    { name: "Trí tuệ nhân tạo", alternateName: "AI", type: "Thing" },
  ],
  seo: {
    title: "Ứng dụng AI trong quy trình làm việc hiệu quả | CareerInsight.vn",
    description:
      "Hướng dẫn chọn bước phù hợp để ứng dụng AI, thiết kế kiểm soát chất lượng, bảo vệ dữ liệu và đo hiệu quả quy trình.",
    keywords: [
      "ứng dụng AI trong công việc",
      "AI trong quy trình làm việc",
      "tự động hóa công việc",
      "workflow AI",
      "AI cho doanh nghiệp",
    ],
    openGraphDescription:
      "Cách đưa AI vào đúng bước của quy trình, giảm việc lặp lại và vẫn giữ kiểm soát chất lượng.",
    twitterDescription:
      "Khung triển khai AI theo quy trình cho người đi làm và đội nhóm.",
  },
  title: "Ứng dụng AI trong quy trình làm việc: bắt đầu từ đâu?",
  description:
    "Giá trị lớn nhất của AI không nằm ở một câu trả lời riêng lẻ, mà ở việc được đặt vào đúng bước của quy trình để giảm thời gian, tăng chất lượng và hỗ trợ con người ra quyết định tốt hơn.",
  eyebrow: "Nghề nghiệp & AI",
  hubHref: "/nghe-nghiep-va-ai",
  primaryAction: {
    label: "Kiểm tra AI ảnh hưởng nghề của bạn",
    href: "/cong-cu/ai-va-nghe-nghiep",
    icon: "scan",
  },
  secondaryAction: {
    label: "Xem kỹ năng AI cần có",
    href: "/nghe-nghiep-va-ai/ky-nang-ai-cho-cong-viec",
    icon: "skills",
  },
  checklistTitle: "4 câu hỏi trước khi triển khai",
  checklistItems: [
    "Bước nào đang tốn thời gian hoặc dễ lỗi?",
    "AI được phép xử lý dữ liệu nào?",
    "Ai sẽ kiểm tra đầu ra?",
    "Hiệu quả sẽ được đo bằng tiêu chí gì?",
  ],
  summaryTitle: "Đừng bắt đầu bằng câu hỏi nên mua công cụ nào",
  summaryDescription:
    "Hãy bắt đầu từ điểm nghẽn của quy trình, dữ liệu đang có và mức rủi ro có thể chấp nhận.",
  summaries: [
    {
      title: "Chọn điểm nghẽn",
      description:
        "Ưu tiên việc lặp lại, tốn thời gian, có đầu vào và tiêu chuẩn rõ.",
      icon: "process",
    },
    {
      title: "Thiết kế kiểm soát",
      description:
        "Xác định người rà soát, điều kiện dừng và cách xử lý khi AI sai.",
      icon: "shield",
    },
    {
      title: "Thử nghiệm nhỏ",
      description:
        "Chạy thử trên phạm vi hẹp trước khi đưa vào toàn bộ đội nhóm.",
      icon: "scan",
    },
    {
      title: "Đo hiệu quả",
      description:
        "Theo dõi thời gian, chất lượng, chi phí và rủi ro sau triển khai.",
      icon: "performance",
    },
  ],
  processTitle: "Quy trình đưa AI vào công việc",
  processDescription:
    "Một triển khai tốt cần bắt đầu nhỏ, có người chịu trách nhiệm và có tiêu chí đánh giá rõ.",
  processSteps: [
    "Vẽ lại quy trình hiện tại và xác định bước đang tốn thời gian hoặc dễ lỗi",
    "Chọn phần việc có dữ liệu đầu vào, tiêu chuẩn và mức rủi ro phù hợp",
    "Thiết kế cách AI hỗ trợ cùng bước kiểm tra của con người",
    "Thử nghiệm với một nhóm nhỏ hoặc một loại nhiệm vụ",
    "Đo hiệu quả, cập nhật hướng dẫn và chỉ mở rộng khi kết quả ổn định",
  ],
  contentTitle: "Những bước AI thường có thể hỗ trợ",
  contentDescription:
    "Mức phù hợp phụ thuộc vào dữ liệu và quy định của từng tổ chức, nhưng các nhóm dưới đây thường là điểm bắt đầu thực tế.",
  contentCards: [
    {
      title: "Tổng hợp thông tin",
      description:
        "Tóm tắt tài liệu, nhóm ý kiến, so sánh phương án và chuẩn bị bản nháp.",
      icon: "scan",
    },
    {
      title: "Soạn thảo nội dung",
      description:
        "Tạo cấu trúc, phiên bản đầu và điều chỉnh theo từng đối tượng.",
      icon: "ai",
    },
    {
      title: "Phân loại yêu cầu",
      description:
        "Gắn nhãn email, ticket, phản hồi hoặc hồ sơ theo quy tắc định sẵn.",
      icon: "workflow",
    },
    {
      title: "Kiểm tra sơ bộ",
      description:
        "Phát hiện điểm thiếu, lỗi định dạng, bất thường hoặc nội dung cần rà soát.",
      icon: "shield",
    },
    {
      title: "Chuẩn bị báo cáo",
      description:
        "Chuyển dữ liệu thành tóm tắt, biểu mẫu hoặc danh sách hành động ban đầu.",
      icon: "performance",
    },
    {
      title: "Hỗ trợ đào tạo",
      description:
        "Tạo câu hỏi, mô phỏng tình huống và giải thích kiến thức theo cấp độ.",
      icon: "learning",
    },
  ],
  exampleTitle: "Chuyển từ dùng AI ngẫu hứng sang quy trình có kiểm soát",
  exampleDescription:
    "Quy trình tốt cần có đầu vào, hướng dẫn, người kiểm tra và nơi lưu kết quả.",
  examples: [
    {
      label: "Chưa tốt",
      title: "Dùng AI không có quy trình",
      content:
        "Ai cũng tự dùng công cụ mình thích để viết nội dung và gửi thẳng cho khách hàng.",
      tone: "bad",
    },
    {
      label: "Tốt hơn",
      title: "Quy trình có kiểm soát",
      content:
        "Nhóm dùng một mẫu yêu cầu chung để tạo bản nháp, kiểm tra số liệu theo nguồn nội bộ, chỉnh giọng điệu và cần người phụ trách duyệt trước khi gửi.",
      tone: "good",
    },
    {
      label: "Chưa tốt",
      title: "Đo hiệu quả bằng cảm giác",
      content:
        "Mọi người thấy AI nhanh nên chắc chắn quy trình đã tốt hơn.",
      tone: "bad",
    },
    {
      label: "Tốt hơn",
      title: "Đo hiệu quả bằng dữ liệu",
      content:
        "Nhóm so sánh thời gian xử lý, tỷ lệ phải sửa, số lỗi và mức hài lòng trước và sau thử nghiệm trong bốn tuần.",
      tone: "good",
    },
  ],
  mistakesTitle: "Những lỗi khi đưa AI vào quy trình",
  mistakesDescription:
    "Triển khai quá nhanh hoặc thiếu người chịu trách nhiệm có thể tạo thêm rủi ro thay vì giảm công việc.",
  mistakes: [
    "Chọn công cụ trước khi xác định vấn đề cần giải quyết",
    "Tự động hóa cả quy trình khi chưa thử nghiệm từng bước",
    "Không quy định dữ liệu nào được phép sử dụng",
    "Không có người kiểm tra và chịu trách nhiệm đầu ra",
    "Đánh giá thành công chỉ bằng thời gian tiết kiệm",
    "Không ghi lại mẫu yêu cầu và cách xử lý ngoại lệ",
    "Mở rộng cho toàn tổ chức khi thử nghiệm chưa ổn định",
    "Bỏ qua phản hồi của người trực tiếp làm công việc",
  ],
  finalChecklistTitle: "Checklist trước khi mở rộng quy trình AI",
  finalChecklistDescription:
    "Chỉ nên mở rộng khi quy trình đã ổn định và các rủi ro chính được kiểm soát.",
  finalChecklist: [
    {
      title: "Có hướng dẫn rõ",
      description:
        "Đầu vào, bước xử lý, mẫu yêu cầu và điều kiện sử dụng đã được ghi lại.",
      icon: "checklist",
    },
    {
      title: "Có kiểm soát dữ liệu",
      description:
        "Biết dữ liệu nào được phép dùng, nơi lưu và ai có quyền truy cập.",
      icon: "shield",
    },
    {
      title: "Có người chịu trách nhiệm",
      description:
        "Mỗi đầu ra quan trọng đều có người kiểm tra và phê duyệt.",
      icon: "human",
    },
    {
      title: "Có số liệu hiệu quả",
      description:
        "Đã đo thời gian, chất lượng, chi phí và rủi ro trên phạm vi thử nghiệm.",
      icon: "performance",
    },
  ],
  faqTitle: "Câu hỏi thường gặp về ứng dụng AI trong quy trình",
  faqDescription:
    "Những vấn đề phổ biến khi cá nhân hoặc đội nhóm muốn đưa AI vào công việc hằng ngày.",
  faqs: [
    {
      title: "Nên bắt đầu tự động hóa từ bước nào?",
      description:
        "Ưu tiên bước lặp lại, tốn thời gian, có dữ liệu rõ và rủi ro thấp. Tránh bắt đầu từ quyết định quan trọng hoặc dữ liệu nhạy cảm.",
    },
    {
      title: "Có nên dùng nhiều công cụ AI cùng lúc?",
      description:
        "Không nên ở giai đoạn đầu. Hãy ổn định một quy trình và cách kiểm tra trước khi thêm công cụ mới.",
    },
    {
      title: "AI có thể tự động hoàn toàn quy trình không?",
      description:
        "Một số quy trình có thể tự động hóa cao, nhưng phần kiểm soát, xử lý ngoại lệ và chịu trách nhiệm vẫn cần con người.",
    },
    {
      title: "Làm sao đo hiệu quả của AI?",
      description:
        "So sánh thời gian, chất lượng, số lỗi, chi phí, mức độ phải sửa và trải nghiệm của người dùng trước và sau triển khai.",
    },
    {
      title: "Doanh nghiệp nhỏ có nên ứng dụng AI không?",
      description:
        "Có thể, nếu bắt đầu từ vấn đề cụ thể và giải pháp đơn giản. Không cần triển khai hệ thống lớn ngay từ đầu.",
    },
    {
      title: "Khi nào nên dừng một thử nghiệm AI?",
      description:
        "Nên dừng hoặc điều chỉnh khi chất lượng không ổn định, rủi ro dữ liệu cao, chi phí kiểm tra lớn hơn lợi ích hoặc người dùng không thể kiểm soát đầu ra.",
    },
  ],
  related: [
    {
      title: "Kỹ năng AI cho công việc",
      description:
        "Nâng khả năng đặt yêu cầu, kiểm tra đầu ra và sử dụng AI có trách nhiệm.",
      href: "/nghe-nghiep-va-ai/ky-nang-ai-cho-cong-viec",
      icon: "skills",
      cta: "Xem kỹ năng →",
    },
    {
      title: "AI ảnh hưởng nghề của bạn",
      description:
        "Xem phần việc nào có thể được AI hỗ trợ hoặc tự động hóa.",
      href: "/cong-cu/ai-va-nghe-nghiep",
      icon: "scan",
      cta: "Kiểm tra ngay →",
    },
    {
      title: "Thư viện nghề",
      description:
        "Phân tích nhiệm vụ của từng nghề trước khi chọn bước ứng dụng AI.",
      href: "/nghe-nghiep",
      icon: "library",
      cta: "Khám phá nghề →",
    },
  ],
  finalCta: {
    title: "Bắt đầu từ một điểm nghẽn nhỏ",
    description:
      "Chọn một bước có đầu vào và tiêu chuẩn rõ, thử nghiệm có kiểm soát rồi mới mở rộng AI sang phần còn lại của quy trình.",
    label: "Kiểm tra AI ảnh hưởng nghề của bạn",
    href: "/cong-cu/ai-va-nghe-nghiep",
    icon: "scan",
  },
};
