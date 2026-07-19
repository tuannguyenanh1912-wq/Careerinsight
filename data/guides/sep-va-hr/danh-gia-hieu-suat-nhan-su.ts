import type { GuideData } from "@/lib/guides/types";

export const danhGiaHieuSuatNhanSuGuide: GuideData = {
  slug: "danh-gia-hieu-suat-nhan-su",
  hubSlug: "sep-va-hr",
  summary:
    "Đánh giá hiệu suất tốt phải dựa trên kỳ vọng đã thống nhất, kết quả có thể quan sát và bối cảnh làm việc. Mục tiêu không chỉ là xếp loại, mà là giúp nhân sự hiểu mình cần duy trì hoặc cải thiện điều gì.",
  publishedAt: "2026-07-19",
  updatedAt: "2026-07-19",
  readingMinutes: 12,
  featured: true,
  entities: [
    { name: "Đánh giá hiệu suất nhân sự", type: "Thing" },
    { name: "Quản trị hiệu suất", type: "Thing" },
    { name: "Phản hồi nhân sự", type: "Thing" },
  ],
  seo: {
    title: "Đánh giá hiệu suất nhân sự công bằng và rõ ràng | CareerInsight.vn",
    description:
      "Hướng dẫn xây dựng tiêu chí đánh giá hiệu suất, phân biệt nỗ lực và kết quả, phản hồi đúng cách và lập kế hoạch cải thiện.",
    keywords: [
      "đánh giá hiệu suất nhân sự",
      "đánh giá nhân viên",
      "quản trị hiệu suất",
      "KPI nhân sự",
      "phản hồi nhân viên",
    ],
    openGraphDescription:
      "Cách đánh giá kết quả công việc rõ ràng, giảm cảm tính và giúp nhân sự biết cần cải thiện gì.",
    twitterDescription:
      "Khung đánh giá hiệu suất cho quản lý, HR và doanh nghiệp nhỏ.",
  },
  title: "Đánh giá hiệu suất nhân sự: rõ tiêu chí, giảm cảm tính",
  description:
    "Đánh giá hiệu suất không nên dựa vào ấn tượng gần nhất hoặc mức độ bận rộn. Cần nhìn vào kết quả, chất lượng, phạm vi trách nhiệm và điều kiện thực tế của công việc.",
  eyebrow: "Sếp & HR",
  hubHref: "/sep-va-hr",
  primaryAction: {
    label: "Tạo kế hoạch tuyển dụng",
    href: "/cong-cu/ke-hoach-tuyen-dung",
    icon: "hiring",
  },
  secondaryAction: {
    label: "Xem quy trình onboarding",
    href: "/sep-va-hr/onboarding-nhan-su-moi",
    icon: "onboarding",
  },
  checklistTitle: "4 nền tảng của đánh giá công bằng",
  checklistItems: [
    "Kỳ vọng được thống nhất trước",
    "Kết quả có thể quan sát",
    "Bối cảnh và nguồn lực được xem xét",
    "Phản hồi đi kèm hành động tiếp theo",
  ],
  summaryTitle: "Đánh giá không chỉ để xếp loại",
  summaryDescription:
    "Một hệ thống tốt giúp tổ chức ra quyết định, đồng thời giúp nhân sự hiểu điểm mạnh, điểm yếu và hướng phát triển.",
  summaries: [
    {
      title: "Kết quả",
      description:
        "Mức hoàn thành mục tiêu, chất lượng, tiến độ và tác động thực tế.",
      icon: "performance",
    },
    {
      title: "Cách làm việc",
      description:
        "Mức tự chủ, phối hợp, trách nhiệm và khả năng xử lý vấn đề.",
      icon: "team",
    },
    {
      title: "Bối cảnh",
      description:
        "Nguồn lực, thay đổi mục tiêu, độ khó và các yếu tố ngoài kiểm soát.",
      icon: "risk",
    },
    {
      title: "Bước tiếp theo",
      description:
        "Kế hoạch duy trì, cải thiện, phát triển hoặc điều chỉnh vai trò.",
      icon: "roadmap",
    },
  ],
  processTitle: "Quy trình đánh giá hiệu suất",
  processDescription:
    "Đánh giá nên bắt đầu từ mục tiêu đã thống nhất và kết thúc bằng một kế hoạch hành động cụ thể.",
  processSteps: [
    "Xác định mục tiêu, tiêu chí và bằng chứng cần theo dõi từ đầu kỳ",
    "Ghi nhận kết quả và phản hồi trong suốt quá trình thay vì đợi cuối kỳ",
    "Tổng hợp dữ liệu, tự đánh giá và ý kiến của quản lý",
    "Trao đổi trực tiếp về kết quả, bối cảnh và điểm khác biệt trong nhận định",
    "Thống nhất hành động, người hỗ trợ và mốc kiểm tra tiếp theo",
  ],
  contentTitle: "Những tiêu chí nên xem xét",
  contentDescription:
    "Không phải vai trò nào cũng dùng cùng một bộ KPI. Hãy chọn tiêu chí phản ánh đúng bản chất công việc.",
  contentCards: [
    {
      title: "Mức hoàn thành mục tiêu",
      description:
        "Kết quả so với mục tiêu, phạm vi và thời hạn đã thống nhất.",
      icon: "growth",
    },
    {
      title: "Chất lượng đầu ra",
      description:
        "Độ chính xác, mức ổn định, số lỗi và khả năng đáp ứng tiêu chuẩn.",
      icon: "shield",
    },
    {
      title: "Hiệu quả sử dụng nguồn lực",
      description:
        "Thời gian, chi phí, công cụ và cách ưu tiên công việc.",
      icon: "process",
    },
    {
      title: "Khả năng phối hợp",
      description:
        "Mức rõ ràng khi giao tiếp, hỗ trợ đồng đội và xử lý phụ thuộc.",
      icon: "team",
    },
    {
      title: "Mức tự chủ",
      description:
        "Khả năng chủ động, ra quyết định phù hợp và chịu trách nhiệm.",
      icon: "leader",
    },
    {
      title: "Khả năng phát triển",
      description:
        "Tốc độ học, tiếp nhận phản hồi và thích nghi với yêu cầu mới.",
      icon: "learning",
    },
  ],
  exampleTitle: "Cách đưa phản hồi có thể hành động",
  exampleDescription:
    "Phản hồi tốt mô tả hành vi, tác động và kỳ vọng cụ thể thay vì gắn nhãn con người.",
  examples: [
    {
      label: "Chưa tốt",
      title: "Phản hồi gắn nhãn",
      content:
        "Em thiếu chủ động và chưa có tinh thần trách nhiệm.",
      tone: "bad",
    },
    {
      label: "Tốt hơn",
      title: "Phản hồi có hành vi cụ thể",
      content:
        "Trong ba dự án gần nhất, tiến độ chỉ được báo khi đã trễ. Từ tuần tới, anh cần em cập nhật rủi ro trước hạn ít nhất hai ngày và đề xuất phương án xử lý.",
      tone: "good",
    },
    {
      label: "Chưa tốt",
      title: "Khen chung chung",
      content:
        "Bạn làm tốt, cứ phát huy nhé.",
      tone: "bad",
    },
    {
      label: "Tốt hơn",
      title: "Ghi nhận có bằng chứng",
      content:
        "Bạn đã chuẩn hóa biểu mẫu bàn giao, giúp nhóm giảm lỗi và tiết kiệm thời gian kiểm tra. Đây là năng lực nên tiếp tục mở rộng ở các quy trình khác.",
      tone: "good",
    },
  ],
  mistakesTitle: "Những lỗi làm đánh giá mất công bằng",
  mistakesDescription:
    "Thiên kiến và dữ liệu thiếu có thể khiến kết luận sai, làm giảm động lực và niềm tin của đội ngũ.",
  mistakes: [
    "Chỉ nhớ những việc xảy ra gần kỳ đánh giá",
    "Đánh đồng bận rộn với hiệu quả",
    "Dùng cùng một tiêu chí cho các vai trò khác nhau",
    "Không tính đến thay đổi mục tiêu hoặc nguồn lực",
    "Đánh giá tính cách thay vì hành vi và kết quả",
    "Chỉ phản hồi tiêu cực trong buổi đánh giá cuối kỳ",
    "Không cho nhân sự cơ hội giải thích bối cảnh",
    "Kết thúc đánh giá mà không có kế hoạch cải thiện cụ thể",
  ],
  finalChecklistTitle: "Checklist trước buổi đánh giá",
  finalChecklistDescription:
    "Chuẩn bị đủ bằng chứng và cấu trúc trao đổi để buổi đánh giá tập trung vào công việc.",
  finalChecklist: [
    {
      title: "Có dữ liệu",
      description:
        "Đã tổng hợp mục tiêu, kết quả, ví dụ và phản hồi liên quan.",
      icon: "checklist",
    },
    {
      title: "Có bối cảnh",
      description:
        "Đã xem xét thay đổi mục tiêu, nguồn lực và các yếu tố ngoài kiểm soát.",
      icon: "risk",
    },
    {
      title: "Có phản hồi cân bằng",
      description:
        "Có cả điểm cần duy trì, điểm cần cải thiện và ví dụ cụ thể.",
      icon: "performance",
    },
    {
      title: "Có bước tiếp theo",
      description:
        "Đã chuẩn bị mục tiêu, hỗ trợ và mốc kiểm tra sau đánh giá.",
      icon: "roadmap",
    },
  ],
  faqTitle: "Câu hỏi thường gặp về đánh giá hiệu suất",
  faqDescription:
    "Những vấn đề phổ biến khi quản lý hoặc HR xây dựng quy trình đánh giá nhân sự.",
  faqs: [
    {
      title: "Bao lâu nên đánh giá hiệu suất một lần?",
      description:
        "Nên có phản hồi thường xuyên và các kỳ đánh giá chính thức theo quý, nửa năm hoặc năm tùy tính chất công việc.",
    },
    {
      title: "KPI có đủ để đánh giá nhân sự không?",
      description:
        "Không phải lúc nào cũng đủ. Cần xem thêm chất lượng, bối cảnh, mức tự chủ, phối hợp và phạm vi trách nhiệm.",
    },
    {
      title: "Có nên dùng xếp hạng nhân viên không?",
      description:
        "Xếp hạng có thể hỗ trợ một số quyết định nhưng dễ gây cạnh tranh không lành mạnh nếu tiêu chí mơ hồ hoặc buộc phân bố cứng.",
    },
    {
      title: "Nhân viên không đồng ý với đánh giá thì làm gì?",
      description:
        "Cần đối chiếu bằng chứng, làm rõ khác biệt về kỳ vọng và ghi nhận phần chưa thống nhất thay vì áp đặt kết luận.",
    },
    {
      title: "Làm sao phản hồi người có hiệu suất thấp?",
      description:
        "Nêu rõ hành vi hoặc kết quả, tác động, tiêu chuẩn cần đạt, hỗ trợ được cung cấp và mốc kiểm tra cụ thể.",
    },
    {
      title: "Đánh giá hiệu suất có nên gắn trực tiếp với lương thưởng?",
      description:
        "Có thể liên kết, nhưng không nên để mọi phản hồi chỉ xoay quanh tiền. Cần tách phần phát triển năng lực và phần quyết định đãi ngộ khi phù hợp.",
    },
  ],
  related: [
    {
      title: "Onboarding nhân sự mới",
      description:
        "Đảm bảo người mới hiểu kỳ vọng và được hỗ trợ đủ trước khi đánh giá.",
      href: "/sep-va-hr/onboarding-nhan-su-moi",
      icon: "onboarding",
      cta: "Xem hướng dẫn →",
    },
    {
      title: "Kế hoạch tuyển dụng",
      description:
        "Xác định nhiệm vụ và tiêu chí phù hợp ngay từ trước khi tuyển.",
      href: "/cong-cu/ke-hoach-tuyen-dung",
      icon: "hiring",
      cta: "Tạo kế hoạch →",
    },
    {
      title: "Thư viện nghề",
      description:
        "Tham khảo nhiệm vụ và yêu cầu phát triển của từng vai trò.",
      href: "/nghe-nghiep",
      icon: "library",
      cta: "Khám phá nghề →",
    },
  ],
  finalCta: {
    title: "Đánh giá để cải thiện, không chỉ để xếp loại",
    description:
      "Hãy xây tiêu chí rõ, phản hồi bằng ví dụ và kết thúc mỗi kỳ đánh giá bằng một kế hoạch hành động cụ thể.",
    label: "Tạo kế hoạch tuyển dụng",
    href: "/cong-cu/ke-hoach-tuyen-dung",
    icon: "hiring",
  },
};
