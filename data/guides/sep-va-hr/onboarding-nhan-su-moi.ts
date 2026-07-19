import type { GuideData } from "@/lib/guides/types";

export const onboardingNhanSuMoiGuide: GuideData = {
  slug: "onboarding-nhan-su-moi",
  hubSlug: "sep-va-hr",
  summary:
    "Onboarding tốt giúp người mới hiểu việc, hiểu kỳ vọng và sớm tạo ra kết quả. Trọng tâm không phải là giới thiệu thật nhiều, mà là cung cấp đúng thông tin, đúng người hỗ trợ và đúng mốc kiểm tra.",
  publishedAt: "2026-07-19",
  updatedAt: "2026-07-19",
  readingMinutes: 11,
  featured: true,
  entities: [
    { name: "Onboarding nhân sự mới", type: "Thing" },
    { name: "Hội nhập nhân sự", type: "Thing" },
    { name: "Quản trị nhân sự", type: "Thing" },
  ],
  seo: {
    title: "Onboarding nhân sự mới hiệu quả | CareerInsight.vn",
    description:
      "Hướng dẫn xây dựng quy trình onboarding nhân sự mới: chuẩn bị trước ngày đầu, giao việc, phản hồi và đánh giá trong 30–60–90 ngày.",
    keywords: [
      "onboarding nhân sự mới",
      "quy trình onboarding",
      "hội nhập nhân viên mới",
      "kế hoạch 30 60 90 ngày",
      "quản lý nhân sự mới",
    ],
    openGraphDescription:
      "Cách giúp nhân sự mới hiểu việc, hòa nhập và tạo kết quả trong 30–60–90 ngày đầu.",
    twitterDescription:
      "Quy trình onboarding thực tế cho quản lý, HR và doanh nghiệp nhỏ.",
  },
  title: "Onboarding nhân sự mới: giúp người mới sớm làm được việc",
  description:
    "Một quy trình onboarding tốt không chỉ giới thiệu công ty, mà phải giúp người mới hiểu nhiệm vụ, tiêu chuẩn kết quả, người cần phối hợp và cách nhận phản hồi trong giai đoạn đầu.",
  eyebrow: "Sếp & HR",
  hubHref: "/sep-va-hr",
  primaryAction: {
    label: "Tạo kế hoạch tuyển dụng",
    href: "/cong-cu/ke-hoach-tuyen-dung",
    icon: "hiring",
  },
  secondaryAction: {
    label: "Xem cách đánh giá hiệu suất",
    href: "/sep-va-hr/danh-gia-hieu-suat-nhan-su",
    icon: "performance",
  },
  checklistTitle: "4 nền tảng của onboarding",
  checklistItems: [
    "Kỳ vọng công việc rõ ràng",
    "Người hướng dẫn cụ thể",
    "Tài liệu và quyền truy cập đầy đủ",
    "Mốc phản hồi 30–60–90 ngày",
  ],
  summaryTitle: "Onboarding không chỉ là ngày đầu tiên",
  summaryDescription:
    "Quá trình hội nhập nên kéo dài đủ lâu để người mới hiểu việc, thực hành, nhận phản hồi và tăng dần mức tự chủ.",
  summaries: [
    {
      title: "Trước ngày nhận việc",
      description:
        "Chuẩn bị thiết bị, tài khoản, tài liệu, lịch gặp và người hỗ trợ.",
      icon: "checklist",
    },
    {
      title: "Tuần đầu",
      description:
        "Giúp người mới hiểu mục tiêu vai trò, cách phối hợp và tiêu chuẩn cơ bản.",
      icon: "onboarding",
    },
    {
      title: "30–60 ngày",
      description:
        "Giao nhiệm vụ tăng dần, kiểm tra chất lượng và xử lý điểm nghẽn.",
      icon: "growth",
    },
    {
      title: "90 ngày",
      description:
        "Đánh giá khả năng tự chủ, mức phù hợp và kế hoạch phát triển tiếp theo.",
      icon: "performance",
    },
  ],
  processTitle: "Quy trình onboarding 30–60–90 ngày",
  processDescription:
    "Mỗi giai đoạn cần có mục tiêu rõ, nhiệm vụ thực tế và mốc phản hồi cụ thể.",
  processSteps: [
    "Chuẩn bị tài khoản, thiết bị, tài liệu và lịch làm việc trước ngày đầu",
    "Giải thích vai trò, mục tiêu, tiêu chuẩn và mối liên hệ với đội ngũ",
    "Giao nhiệm vụ đầu tiên đủ nhỏ để người mới có thể hoàn thành và nhận phản hồi",
    "Tăng dần độ khó và mức tự chủ trong 30–60 ngày",
    "Đánh giá sau 90 ngày và thống nhất kế hoạch phát triển tiếp theo",
  ],
  contentTitle: "Những nội dung cần có trong onboarding",
  contentDescription:
    "Người mới cần hiểu cả công việc lẫn cách tổ chức vận hành để có thể phối hợp hiệu quả.",
  contentCards: [
    {
      title: "Mục tiêu vai trò",
      description:
        "Nhiệm vụ chính, phạm vi trách nhiệm và kết quả được kỳ vọng.",
      icon: "role",
    },
    {
      title: "Quy trình làm việc",
      description:
        "Cách nhận việc, báo cáo, xin hỗ trợ và xử lý thay đổi.",
      icon: "process",
    },
    {
      title: "Người cần phối hợp",
      description:
        "Ai quyết định, ai hỗ trợ và khi nào cần trao đổi với từng bộ phận.",
      icon: "people",
    },
    {
      title: "Công cụ và dữ liệu",
      description:
        "Tài khoản, hệ thống, thư mục, biểu mẫu và quy tắc bảo mật.",
      icon: "toolbox",
    },
    {
      title: "Tiêu chuẩn chất lượng",
      description:
        "Mức hoàn thành, thời hạn, lỗi cần tránh và cách kiểm tra đầu ra.",
      icon: "shield",
    },
    {
      title: "Cơ chế phản hồi",
      description:
        "Lịch 1:1, người góp ý và cách ghi nhận câu hỏi hoặc khó khăn.",
      icon: "team",
    },
  ],
  exampleTitle: "Cách giao việc cho người mới",
  exampleDescription:
    "Một nhiệm vụ tốt cần có mục tiêu, đầu ra, thời hạn, nguồn tham khảo và điểm kiểm tra.",
  examples: [
    {
      label: "Chưa tốt",
      title: "Giao việc mơ hồ",
      content:
        "Em xem tài liệu rồi làm quen công việc nhé.",
      tone: "bad",
    },
    {
      label: "Tốt hơn",
      title: "Giao việc có đầu ra",
      content:
        "Trong hai ngày đầu, em đọc tài liệu A và hoàn thành bản tóm tắt một trang gồm quy trình chính, ba câu hỏi còn chưa rõ và đề xuất bước tiếp theo.",
      tone: "good",
    },
    {
      label: "Chưa tốt",
      title: "Phản hồi muộn",
      content:
        "Cuối tháng anh sẽ xem tổng thể rồi góp ý.",
      tone: "bad",
    },
    {
      label: "Tốt hơn",
      title: "Phản hồi theo mốc",
      content:
        "Chúng ta sẽ kiểm tra sau ngày thứ ba, cuối tuần đầu và cuối tuần thứ hai để sửa sớm những điểm chưa đúng.",
      tone: "good",
    },
  ],
  mistakesTitle: "Những lỗi khiến onboarding thất bại",
  mistakesDescription:
    "Người mới dễ bị đánh giá sai khi tổ chức thiếu chuẩn bị hoặc kỳ vọng không rõ.",
  mistakes: [
    "Để người mới tự tìm tài khoản, thiết bị và tài liệu",
    "Giới thiệu quá nhiều nhưng không giao nhiệm vụ thực tế",
    "Không chỉ định một người hỗ trợ chính",
    "Giao việc lớn ngay khi chưa hiểu quy trình",
    "Chỉ phản hồi khi có lỗi nghiêm trọng",
    "Không thống nhất tiêu chí đánh giá thử việc",
    "Cho rằng người có kinh nghiệm không cần onboarding",
    "Đánh giá sự hòa nhập bằng mức độ hoạt náo thay vì kết quả công việc",
  ],
  finalChecklistTitle: "Checklist trước ngày nhân sự mới bắt đầu",
  finalChecklistDescription:
    "Chuẩn bị đủ các yếu tố sau để ngày đầu tiên không bị lãng phí.",
  finalChecklist: [
    {
      title: "Thiết bị và quyền truy cập",
      description:
        "Máy tính, email, phần mềm, thư mục và quyền dữ liệu đã sẵn sàng.",
      icon: "toolbox",
    },
    {
      title: "Lịch tuần đầu",
      description:
        "Có lịch gặp, đào tạo, nhiệm vụ và mốc kiểm tra cụ thể.",
      icon: "roadmap",
    },
    {
      title: "Người hỗ trợ",
      description:
        "Đã chỉ định quản lý, buddy hoặc đồng nghiệp chịu trách nhiệm hỗ trợ.",
      icon: "people",
    },
    {
      title: "Tiêu chí thử việc",
      description:
        "Người mới hiểu rõ kết quả nào cần đạt và cách được đánh giá.",
      icon: "performance",
    },
  ],
  faqTitle: "Câu hỏi thường gặp về onboarding",
  faqDescription:
    "Những băn khoăn phổ biến khi xây dựng quy trình hội nhập nhân sự mới.",
  faqs: [
    {
      title: "Onboarding nên kéo dài bao lâu?",
      description:
        "Tùy độ phức tạp của vai trò, nhưng nên có kế hoạch ít nhất 30–90 ngày thay vì chỉ tập trung vào ngày đầu tiên.",
    },
    {
      title: "Ai chịu trách nhiệm onboarding?",
      description:
        "HR chuẩn bị quy trình chung, nhưng quản lý trực tiếp phải chịu trách nhiệm về công việc, kỳ vọng và phản hồi chuyên môn.",
    },
    {
      title: "Có cần onboarding cho nhân sự nhiều kinh nghiệm không?",
      description:
        "Có. Họ có thể hiểu nghề nhưng vẫn cần hiểu hệ thống, quy trình, văn hóa và kỳ vọng của tổ chức mới.",
    },
    {
      title: "Nên giao việc thật từ khi nào?",
      description:
        "Có thể giao từ tuần đầu, nhưng nên bắt đầu bằng nhiệm vụ có phạm vi rõ, rủi ro thấp và có mốc kiểm tra.",
    },
    {
      title: "Buddy khác gì quản lý trực tiếp?",
      description:
        "Buddy hỗ trợ câu hỏi hằng ngày và hòa nhập; quản lý chịu trách nhiệm về mục tiêu, phân công và đánh giá kết quả.",
    },
    {
      title: "Làm sao biết onboarding hiệu quả?",
      description:
        "Theo dõi thời gian đạt mức tự chủ, chất lượng đầu ra, mức hiểu quy trình, số điểm nghẽn và phản hồi của người mới.",
    },
  ],
  related: [
    {
      title: "Đánh giá hiệu suất nhân sự",
      description:
        "Xây dựng tiêu chí, phản hồi và kế hoạch cải thiện công bằng hơn.",
      href: "/sep-va-hr/danh-gia-hieu-suat-nhan-su",
      icon: "performance",
      cta: "Xem hướng dẫn →",
    },
    {
      title: "Kế hoạch tuyển dụng",
      description:
        "Xác định rõ vị trí, tiêu chí và câu hỏi phỏng vấn trước khi tuyển.",
      href: "/cong-cu/ke-hoach-tuyen-dung",
      icon: "hiring",
      cta: "Tạo kế hoạch →",
    },
    {
      title: "Thư viện nghề",
      description:
        "Xem nhiệm vụ, kỹ năng và lộ trình của vị trí cần tuyển.",
      href: "/nghe-nghiep",
      icon: "library",
      cta: "Khám phá nghề →",
    },
  ],
  finalCta: {
    title: "Giúp người mới hiểu việc trước khi đánh giá họ",
    description:
      "Một kế hoạch onboarding rõ ràng giúp giảm thời gian làm quen, hạn chế sai lệch kỳ vọng và tăng khả năng giữ người phù hợp.",
    label: "Tạo kế hoạch tuyển dụng",
    href: "/cong-cu/ke-hoach-tuyen-dung",
    icon: "hiring",
  },
};
