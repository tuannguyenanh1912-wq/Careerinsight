export type HubIcon =
  | "compass"
  | "library"
  | "compare"
  | "ai"
  | "building"
  | "code"
  | "megaphone"
  | "finance"
  | "health"
  | "school"
  | "briefcase"
  | "roadmap"
  | "cv"
  | "interview"
  | "company"
  | "skills"
  | "checklist"
  | "growth"
  | "salary"
  | "role"
  | "transfer"
  | "leader"
  | "bridge"
  | "map"
  | "money"
  | "learning"
  | "risk"
  | "work"
  | "people"
  | "hiring"
  | "onboarding"
  | "performance"
  | "retention"
  | "team"
  | "process"
  | "scan"
  | "workflow"
  | "shield"
  | "future"
  | "human"
  | "toolbox";

export type HubCard = {
  title: string;
  description: string;
  href?: string;
  icon?: HubIcon;
  cta?: string;
};

export type HubData = {
  title: string;
  url: string;
  description: string;

  heroCardTitle: string;
  heroSteps: string[];

  heroPrimaryButton: {
    label: string;
    href: string;
    icon: HubIcon;
  };

  heroSecondaryButton: {
    label: string;
    href: string;
    icon: HubIcon;
  };

  mainSectionTitle: string;
  mainSectionDescription: string;
  mainTool: HubCard;

  situationSectionTitle: string;
  situationSectionDescription: string;
  situations: HubCard[];

  fieldSectionTitle: string;
  fieldSectionDescription: string;
  fields: {
    title: string;
    href: string;
    icon: HubIcon;
  }[];

  readiness?: {
    title: string;
    description: string;
    items: HubCard[];
  };

  questionSectionTitle: string;
  questionSectionDescription: string;
  questions: {
    title: string;
    description: string;
  }[];

  tools: HubCard[];

  finalCta: {
    title: string;
    description: string;
    href: string;
    label: string;
    icon: HubIcon;
  };
};

export const chooseCareerHub: HubData = {
  title: "Chọn nghề & Chọn trường",
  url: "/chon-nghe-chon-truong",
  description:
    "Bắt đầu từ việc hiểu bản thân, sau đó dùng dữ liệu nghề nghiệp để chọn hướng đi phù hợp: bạn hợp với nhóm nghề nào, nên học ngành gì, chọn trường ra sao và nghề đó có còn triển vọng trong tương lai hay không.",
  heroCardTitle: "Lộ trình chọn nghề",
  heroSteps: [
    "Hiểu bản thân",
    "Nhận gợi ý nghề phù hợp",
    "Xem hồ sơ nghề chi tiết",
    "Chọn ngành, chọn trường",
  ],
  heroPrimaryButton: {
    label: "Tìm nghề phù hợp với bạn",
    href: "/cong-cu/dinh-huong-nghe-nghiep",
    icon: "compass",
  },
  heroSecondaryButton: {
    label: "Khám phá thư viện nghề",
    href: "/nghe-nghiep",
    icon: "library",
  },
  mainSectionTitle: "Chưa biết mình hợp nghề gì?",
  mainSectionDescription:
    "Làm bài định hướng để xem những nghề phù hợp với tính cách, năng lực, sở thích và môi trường làm việc bạn mong muốn.",
  mainTool: {
    title: "Nghề phù hợp với bạn",
    description:
      "Trả lời một số câu hỏi ngắn, sau đó CareerInsight sẽ gợi ý các nghề có mức độ phù hợp cao để bạn tiếp tục khám phá trong thư viện hồ sơ nghề.",
    href: "/cong-cu/dinh-huong-nghe-nghiep",
    icon: "compass",
    cta: "Làm bài định hướng nghề",
  },
  situationSectionTitle: "Bạn đang ở tình huống nào?",
  situationSectionDescription:
    "Mỗi người có một điểm bắt đầu khác nhau. Hãy chọn hướng phù hợp với tình trạng hiện tại của bạn.",
  situations: [
    {
      title: "Chưa biết hợp nghề gì",
      description:
        "Làm bài định hướng để nhận danh sách nghề phù hợp với tính cách, năng lực và mong muốn cá nhân.",
      href: "/cong-cu/dinh-huong-nghe-nghiep",
      icon: "compass",
      cta: "Bắt đầu tại đây →",
    },
    {
      title: "Đang phân vân giữa 2 nghề",
      description:
        "So sánh hai nghề theo thu nhập, độ ổn định, áp lực, AI ảnh hưởng và cơ hội phát triển.",
      href: "/cong-cu/so-sanh-nghe",
      icon: "compare",
      cta: "So sánh nghề →",
    },
    {
      title: "Đã biết nghề muốn tìm",
      description:
        "Đi thẳng đến thư viện hồ sơ nghề nếu bạn đã có sẵn một nghề cụ thể trong đầu.",
      href: "/nghe-nghiep",
      icon: "library",
      cta: "Mở thư viện nghề →",
    },
  ],
  fieldSectionTitle: "Bắt đầu từ lĩnh vực bạn quan tâm",
  fieldSectionDescription:
    "Nếu chưa sẵn sàng làm bài định hướng, bạn có thể khám phá trước một nhóm lĩnh vực, sau đó đi tiếp đến các nghề cụ thể trong lĩnh vực đó.",
  fields: [
    {
      title: "Xây dựng – Kiến trúc – Nội thất",
      href: "/linh-vuc/xay-dung-kien-truc-noi-that",
      icon: "building",
    },
    {
      title: "Công nghệ thông tin – Dữ liệu – AI",
      href: "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai",
      icon: "code",
    },
    {
      title: "Marketing – Kinh tế số",
      href: "/linh-vuc/marketing-kinh-te-so",
      icon: "megaphone",
    },
    {
      title: "Tài chính – Kế toán – Ngân hàng",
      href: "/linh-vuc/tai-chinh-ke-toan-ngan-hang",
      icon: "finance",
    },
    {
      title: "Y tế – Dược – Chăm sóc sức khỏe",
      href: "/linh-vuc/y-te-duoc-cham-soc-suc-khoe",
      icon: "health",
    },
    {
      title: "Giáo dục – Đào tạo",
      href: "/linh-vuc/giao-duc-dao-tao",
      icon: "school",
    },
  ],
  questionSectionTitle: "Những câu hỏi nên trả lời trước khi chọn ngành",
  questionSectionDescription:
    "Một lựa chọn tốt không chỉ dựa vào ngành đang “hot”, mà còn cần xét đến sự phù hợp, áp lực, cơ hội phát triển và tác động của công nghệ.",
  questions: [
    {
      title: "Nghề này có hợp tính cách không?",
      description:
        "Một nghề tốt vẫn có thể không phù hợp nếu môi trường, áp lực và cách làm việc trái với tính cách của bạn.",
    },
    {
      title: "Nghề này có ổn định không?",
      description:
        "Đừng chỉ nhìn lương khởi điểm. Hãy xem nhu cầu dài hạn, mức cạnh tranh và khả năng phát triển.",
    },
    {
      title: "AI có ảnh hưởng đến nghề này không?",
      description:
        "Nên hiểu phần việc nào dễ bị tự động hóa và kỹ năng nào giúp bạn tồn tại lâu dài.",
    },
    {
      title: "Muốn lên cấp cần học gì?",
      description:
        "Nghề tốt cần có lộ trình rõ: từ người mới, nhân viên, chuyên viên đến quản lý hoặc chuyên gia.",
    },
  ],
  tools: [
    {
      title: "Nghề phù hợp với bạn",
      description:
        "Làm bài định hướng để nhận gợi ý nghề phù hợp với bản thân.",
      href: "/cong-cu/dinh-huong-nghe-nghiep",
      icon: "compass",
      cta: "Làm ngay →",
    },
    {
      title: "So sánh nghề",
      description:
        "Phù hợp khi bạn đang phân vân giữa hai lựa chọn nghề nghiệp.",
      href: "/cong-cu/so-sanh-nghe",
      icon: "compare",
      cta: "Mở công cụ →",
    },
    {
      title: "Nghề nghiệp & AI",
      description:
        "Hiểu nghề nào đang thay đổi mạnh và cần chuẩn bị kỹ năng gì.",
      href: "/nghe-nghiep-va-ai",
      icon: "ai",
      cta: "Khám phá →",
    },
  ],
  finalCta: {
    title: "Bắt đầu bằng bài định hướng nghề",
    description:
      "Nếu bạn chưa chắc nên chọn nghề nào, đừng bắt đầu bằng một danh sách nghề quá dài. Hãy trả lời vài câu hỏi định hướng trước, sau đó xem các nghề phù hợp và khám phá sâu từng hồ sơ nghề.",
    href: "/cong-cu/dinh-huong-nghe-nghiep",
    label: "Tìm nghề phù hợp với bạn",
    icon: "compass",
  },
};

export const jobReadyHub: HubData = {
  title: "Học việc & Xin việc",
  url: "/hoc-viec-xin-viec",
  description:
    "Dành cho sinh viên, người mới ra trường và người chuẩn bị đi làm. Bắt đầu từ việc hiểu nghề mình theo đuổi, sau đó chuẩn bị CV, phỏng vấn, kỹ năng học việc và cách thích nghi với môi trường làm việc thực tế.",
  heroCardTitle: "Lộ trình sẵn sàng đi làm",
  heroSteps: [
    "Hiểu nghề và vị trí mục tiêu",
    "Chuẩn bị CV và hồ sơ ứng tuyển",
    "Luyện phỏng vấn và kỹ năng làm việc",
    "Thích nghi với môi trường làm việc",
  ],
  heroPrimaryButton: {
    label: "Tạo kế hoạch xin việc",
    href: "/cong-cu/ke-hoach-xin-viec",
    icon: "roadmap",
  },
  heroSecondaryButton: {
    label: "Xem nghề bạn đang theo đuổi",
    href: "/nghe-nghiep",
    icon: "library",
  },
  mainSectionTitle: "Bạn đã sẵn sàng bước vào thị trường lao động chưa?",
  mainSectionDescription:
    "Thay vì chỉ nộp CV theo cảm tính, hãy xác định nghề mục tiêu, kỹ năng còn thiếu, loại môi trường phù hợp và những việc cần chuẩn bị trước khi ứng tuyển.",
  mainTool: {
    title: "Kế hoạch xin việc cho người mới",
    description:
      "Công cụ này giúp bạn biến mục tiêu “muốn đi làm” thành một lộ trình cụ thể: nên ứng tuyển vị trí nào, cần bổ sung kỹ năng gì, chuẩn bị CV ra sao và nên ưu tiên bước nào trước.",
    href: "/cong-cu/ke-hoach-xin-viec",
    icon: "roadmap",
    cta: "Tạo kế hoạch xin việc",
  },
  situationSectionTitle: "Bạn đang vướng ở bước nào?",
  situationSectionDescription:
    "Người mới đi làm thường không thiếu cố gắng, mà thiếu một điểm bắt đầu rõ ràng. Hãy chọn phần đang khiến bạn lúng túng nhất.",
  situations: [
    {
      title: "Chưa biết cần chuẩn bị gì",
      description:
        "Xác định nghề mục tiêu, kỹ năng còn thiếu, môi trường phù hợp và các bước cần làm trước khi ứng tuyển.",
      href: "/cong-cu/ke-hoach-xin-viec",
      icon: "roadmap",
      cta: "Bắt đầu tại đây →",
    },
    {
      title: "Chưa biết viết CV ra sao",
      description:
        "Học cách trình bày CV cho người mới, viết mục tiêu nghề nghiệp, đưa kinh nghiệm học tập, dự án và kỹ năng vào hồ sơ.",
      href: "/hoc-viec-xin-viec/cv-cho-nguoi-moi",
      icon: "cv",
      cta: "Xem hướng dẫn CV →",
    },
    {
      title: "Sắp đi phỏng vấn",
      description:
        "Chuẩn bị cách giới thiệu bản thân, trả lời câu hỏi thường gặp, nói về điểm mạnh, điểm yếu và lý do phù hợp với vị trí.",
      href: "/hoc-viec-xin-viec/chuan-bi-phong-van",
      icon: "interview",
      cta: "Chuẩn bị phỏng vấn →",
    },
  ],
  fieldSectionTitle: "",
  fieldSectionDescription: "",
  fields: [],
  readiness: {
    title: "Những năng lực cần có trước khi đi làm",
    description:
      "Đi làm khác với đi học ở chỗ bạn phải hiểu kỳ vọng công việc, phối hợp với người khác, chịu trách nhiệm với kết quả và học nhanh từ phản hồi.",
    items: [
      {
        title: "Hiểu vị trí mình ứng tuyển",
        description:
          "Biết công việc hằng ngày là gì, cần kỹ năng nào và nhà tuyển dụng kỳ vọng điều gì ở người mới.",
        icon: "briefcase",
      },
      {
        title: "Biết trình bày năng lực trong CV",
        description:
          "Không chỉ liệt kê thông tin cá nhân, mà cần cho thấy năng lực học hỏi, dự án, kỹ năng và sự phù hợp.",
        icon: "cv",
      },
      {
        title: "Biết nói về bản thân khi phỏng vấn",
        description:
          "Trả lời rõ ràng, trung thực, có ví dụ cụ thể và biết kết nối trải nghiệm của mình với vị trí ứng tuyển.",
        icon: "interview",
      },
      {
        title: "Hiểu văn hóa và kỷ luật công việc",
        description:
          "Biết đúng giờ, theo quy trình, giao tiếp với đồng nghiệp và thích nghi với cách vận hành của tổ chức.",
        icon: "company",
      },
    ],
  },
  questionSectionTitle: "Những điều nên hiểu trước khi đi làm",
  questionSectionDescription:
    "Người mới thường sốc không phải vì công việc quá khó, mà vì chưa quen với kỳ vọng, nhịp làm việc, cách giao tiếp và trách nhiệm trong môi trường thật.",
  questions: [
    {
      title: "Mình đã hiểu nghề này làm gì chưa?",
      description:
        "Trước khi nộp CV, hãy đọc kỹ hồ sơ nghề, vị trí việc làm, nhiệm vụ hằng ngày và kỹ năng thường được yêu cầu.",
    },
    {
      title: "CV của mình có nói đúng năng lực không?",
      description:
        "CV của người mới không cần quá dài, nhưng phải cho thấy khả năng học hỏi, trải nghiệm liên quan và lý do phù hợp với vị trí.",
    },
    {
      title: "Nhà tuyển dụng đang tìm điều gì?",
      description:
        "Ngoài bằng cấp, họ thường quan tâm đến thái độ, khả năng học việc, giao tiếp và mức độ phù hợp với đội nhóm.",
    },
    {
      title: "Mình đã sẵn sàng làm việc trong tổ chức chưa?",
      description:
        "Đi làm đòi hỏi đúng hạn, trách nhiệm, giao tiếp rõ ràng, hiểu quy trình và biết phối hợp với người khác.",
    },
  ],
  tools: [
    {
      title: "Kế hoạch xin việc",
      description:
        "Tạo lộ trình chuẩn bị ứng tuyển theo nghề, kỹ năng và mục tiêu cá nhân.",
      href: "/cong-cu/ke-hoach-xin-viec",
      icon: "roadmap",
      cta: "Tạo kế hoạch →",
    },
    {
      title: "CV cho người mới",
      description:
        "Hướng dẫn cách viết CV khi bạn chưa có nhiều kinh nghiệm làm việc chính thức.",
      href: "/hoc-viec-xin-viec/cv-cho-nguoi-moi",
      icon: "cv",
      cta: "Xem hướng dẫn →",
    },
    {
      title: "Chuẩn bị phỏng vấn",
      description:
        "Học cách trả lời câu hỏi phổ biến và thể hiện sự phù hợp với vị trí ứng tuyển.",
      href: "/hoc-viec-xin-viec/chuan-bi-phong-van",
      icon: "interview",
      cta: "Xem hướng dẫn →",
    },
  ],
  finalCta: {
    title: "Bắt đầu bằng một kế hoạch xin việc rõ ràng",
    description:
      "Nếu bạn chưa biết nên chuẩn bị từ đâu, đừng chỉ sửa CV rồi nộp hàng loạt. Hãy xác định nghề mục tiêu, kỹ năng còn thiếu và các bước cần làm trước khi ứng tuyển.",
    href: "/cong-cu/ke-hoach-xin-viec",
    label: "Tạo kế hoạch xin việc",
    icon: "roadmap",
  },
};

export const careerGrowthHub: HubData = {
  title: "Phát triển & Thăng tiến",
  url: "/phat-trien-nghe-nghiep",
  description:
    "Dành cho người đã đi làm và muốn phát triển xa hơn trong nghề: tăng năng lực, tăng thu nhập, chuyển vị trí tốt hơn, thăng tiến lên vai trò cao hơn hoặc tìm một môi trường làm việc phù hợp hơn.",
  heroCardTitle: "Lộ trình phát triển nghề nghiệp",
  heroSteps: [
    "Đánh giá vị trí hiện tại",
    "Xác định cấp độ tiếp theo",
    "Bổ sung kỹ năng và kết quả cần có",
    "Chọn hướng thăng tiến hoặc chuyển vị trí",
  ],
  heroPrimaryButton: {
    label: "Tạo kế hoạch thăng tiến",
    href: "/cong-cu/ke-hoach-thang-tien",
    icon: "roadmap",
  },
  heroSecondaryButton: {
    label: "Xem hồ sơ nghề hiện tại",
    href: "/nghe-nghiep",
    icon: "library",
  },
  mainSectionTitle: "Bạn muốn đi xa hơn trong nghề hiện tại?",
  mainSectionDescription:
    "Thăng tiến không chỉ là làm lâu năm hơn. Bạn cần biết cấp độ tiếp theo yêu cầu gì, kỹ năng nào còn thiếu, kết quả nào cần chứng minh và khi nào nên tiếp tục, chuyển vị trí hoặc đổi môi trường.",
  mainTool: {
    title: "Kế hoạch thăng tiến cá nhân",
    description:
      "Công cụ giúp bạn nhìn lại vị trí hiện tại, xác định cấp độ tiếp theo, lập danh sách kỹ năng cần bổ sung và chọn hướng phát triển phù hợp với nghề đang theo đuổi.",
    href: "/cong-cu/ke-hoach-thang-tien",
    icon: "roadmap",
    cta: "Tạo kế hoạch thăng tiến",
  },
  situationSectionTitle: "Bạn đang muốn cải thiện điều gì?",
  situationSectionDescription:
    "Mỗi người đi làm có một điểm nghẽn khác nhau. Hãy bắt đầu từ vấn đề ảnh hưởng trực tiếp nhất đến bước phát triển tiếp theo của bạn.",
  situations: [
    {
      title: "Muốn thăng tiến nhưng chưa rõ lộ trình",
      description:
        "Xác định cấp độ tiếp theo, yêu cầu năng lực, kết quả cần chứng minh và những việc nên ưu tiên trong 3–6 tháng tới.",
      href: "/cong-cu/ke-hoach-thang-tien",
      icon: "growth",
      cta: "Bắt đầu tại đây →",
    },
    {
      title: "Muốn tăng lương hoặc thương lượng tốt hơn",
      description:
        "Hiểu khi nào nên đề xuất tăng lương, cần chuẩn bị bằng chứng gì và cách trao đổi dựa trên đóng góp thực tế.",
      href: "/phat-trien-nghe-nghiep/tang-luong-thuong-luong",
      icon: "salary",
      cta: "Xem hướng dẫn →",
    },
    {
      title: "Đang cân nhắc chuyển vị trí hoặc chuyển công ty",
      description:
        "Đánh giá lý do muốn chuyển, rủi ro, cơ hội học hỏi, mức độ phù hợp và thời điểm chuyển có hợp lý không.",
      href: "/phat-trien-nghe-nghiep/chuyen-vi-tri-chuyen-cong-ty",
      icon: "transfer",
      cta: "Đánh giá hướng đi →",
    },
  ],
  fieldSectionTitle: "",
  fieldSectionDescription: "",
  fields: [],
  readiness: {
    title: "Những năng lực giúp bạn lên cấp tiếp theo",
    description:
      "Khi đã đi làm, năng lực chuyên môn chỉ là một phần. Để phát triển xa hơn, bạn cần tạo được kết quả, phối hợp tốt hơn và dần đảm nhận phạm vi trách nhiệm lớn hơn.",
    items: [
      {
        title: "Nâng cấp kỹ năng chuyên môn",
        description:
          "Hiểu rõ phần việc cốt lõi của nghề, làm chắc các nhiệm vụ chính và biết học thêm kỹ năng liên quan đến cấp độ cao hơn.",
        icon: "skills",
      },
      {
        title: "Tạo kết quả có thể chứng minh",
        description:
          "Không chỉ “làm chăm”, mà cần có kết quả rõ ràng: chất lượng, tiến độ, hiệu quả, doanh số, cải tiến hoặc mức độ tin cậy.",
        icon: "growth",
      },
      {
        title: "Hiểu vai trò ở cấp độ tiếp theo",
        description:
          "Mỗi cấp độ có kỳ vọng khác nhau. Người muốn lên cấp cần hiểu mình phải làm được gì ngoài nhiệm vụ hiện tại.",
        icon: "role",
      },
      {
        title: "Phối hợp và tạo ảnh hưởng tích cực",
        description:
          "Ở cấp cao hơn, bạn cần làm việc tốt với người khác, giao tiếp rõ ràng và tạo niềm tin trong nhóm hoặc tổ chức.",
        icon: "leader",
      },
    ],
  },
  questionSectionTitle: "Những điều nên tự hỏi trước khi tìm cơ hội mới",
  questionSectionDescription:
    "Không phải lúc nào chững lại cũng đồng nghĩa phải nghỉ việc. Trước khi chuyển hướng, hãy nhìn rõ vấn đề nằm ở kỹ năng, vai trò, môi trường hay kỳ vọng cá nhân.",
  questions: [
    {
      title: "Mình đang thiếu kỹ năng hay thiếu cơ hội?",
      description:
        "Nếu thiếu kỹ năng, bạn cần học và thực hành thêm. Nếu thiếu cơ hội, có thể cần trao đổi lại vai trò hoặc tìm môi trường phù hợp hơn.",
    },
    {
      title: "Cấp độ tiếp theo thực sự yêu cầu gì?",
      description:
        "Đừng chỉ nhìn chức danh. Hãy xem cấp độ cao hơn cần kết quả nào, mức tự chủ ra sao và phạm vi trách nhiệm lớn hơn thế nào.",
    },
    {
      title: "Mình đã có bằng chứng về năng lực chưa?",
      description:
        "Khi muốn tăng lương, thăng chức hoặc chuyển công ty, bạn cần có kết quả, dự án, trách nhiệm hoặc đóng góp cụ thể để chứng minh.",
    },
    {
      title: "Môi trường hiện tại còn giúp mình phát triển không?",
      description:
        "Một nơi làm việc phù hợp cần cho bạn cơ hội học, làm việc tốt hơn và phát triển đúng hướng, không chỉ giữ bạn ở trạng thái an toàn.",
    },
  ],
  tools: [
    {
      title: "Kế hoạch thăng tiến",
      description:
        "Lập lộ trình phát triển theo nghề, cấp độ hiện tại và mục tiêu tiếp theo.",
      href: "/cong-cu/ke-hoach-thang-tien",
      icon: "roadmap",
      cta: "Tạo kế hoạch →",
    },
    {
      title: "Tăng lương & thương lượng",
      description:
        "Chuẩn bị dữ liệu, kết quả và cách trao đổi khi muốn cải thiện thu nhập.",
      href: "/phat-trien-nghe-nghiep/tang-luong-thuong-luong",
      icon: "salary",
      cta: "Xem hướng dẫn →",
    },
    {
      title: "Chuyển vị trí & chuyển công ty",
      description:
        "Đánh giá thời điểm chuyển, lý do chuyển và mức độ phù hợp của cơ hội mới.",
      href: "/phat-trien-nghe-nghiep/chuyen-vi-tri-chuyen-cong-ty",
      icon: "transfer",
      cta: "Xem hướng dẫn →",
    },
  ],
  finalCta: {
    title: "Bắt đầu bằng việc nhìn lại vị trí hiện tại",
    description:
      "Nếu bạn muốn phát triển xa hơn, đừng chỉ chờ cơ hội đến. Hãy xác định cấp độ tiếp theo, kỹ năng còn thiếu và những kết quả cần tạo ra để tiến lên một cách chủ động hơn.",
    href: "/cong-cu/ke-hoach-thang-tien",
    label: "Tạo kế hoạch thăng tiến",
    icon: "roadmap",
  },
};

export const careerChangeHub: HubData = {
  title: "Chuyển nghề & Làm lại",
  url: "/chuyen-nghe",
  description:
    "Dành cho người đang muốn rẽ sang hướng mới, bắt đầu lại sau một giai đoạn không phù hợp hoặc tìm cách chuyển sang nghề có triển vọng hơn. Chuyển nghề không chỉ là học một kỹ năng mới, mà là đánh giá lại năng lực, tài chính, thời gian và mức rủi ro có thể chấp nhận.",
  heroCardTitle: "Lộ trình chuyển nghề",
  heroSteps: [
    "Nhìn rõ lý do muốn chuyển",
    "Đánh giá kỹ năng có thể chuyển tiếp",
    "Chọn nghề mới và khoảng cách cần bù",
    "Lập kế hoạch học, thử và chuyển dần",
  ],
  heroPrimaryButton: {
    label: "Tạo kế hoạch chuyển nghề",
    href: "/cong-cu/ke-hoach-chuyen-nghe",
    icon: "bridge",
  },
  heroSecondaryButton: {
    label: "Khám phá nghề mới",
    href: "/nghe-nghiep",
    icon: "library",
  },
  mainSectionTitle: "Bạn có nên chuyển nghề vào lúc này?",
  mainSectionDescription:
    "Không phải lúc nào chán việc cũng có nghĩa là nên đổi nghề. Trước khi làm lại, bạn cần phân biệt rõ: mình đang mệt vì môi trường, vì vị trí hiện tại, hay vì nghề này thật sự không còn phù hợp.",
  mainTool: {
    title: "Kế hoạch chuyển nghề cá nhân",
    description:
      "Công cụ giúp bạn nhìn lại nghề hiện tại, xác định nghề muốn chuyển sang, đánh giá kỹ năng có thể tận dụng, khoảng cách cần học thêm và cách chuyển dần mà không tạo rủi ro quá lớn cho tài chính và cuộc sống.",
    href: "/cong-cu/ke-hoach-chuyen-nghe",
    icon: "bridge",
    cta: "Tạo kế hoạch chuyển nghề",
  },
  situationSectionTitle: "Bạn đang ở tình huống nào?",
  situationSectionDescription:
    "Chuyển nghề có thể bắt đầu từ nhiều lý do khác nhau. Điều quan trọng là xác định đúng vấn đề trước khi chọn nghề mới hoặc đăng ký học lại.",
  situations: [
    {
      title: "Không còn thấy phù hợp với nghề hiện tại",
      description:
        "Nhìn lại lý do muốn chuyển: công việc, môi trường, thu nhập, sức khỏe, thời gian hay giá trị cá nhân không còn phù hợp.",
      href: "/cong-cu/ke-hoach-chuyen-nghe",
      icon: "compass",
      cta: "Bắt đầu đánh giá →",
    },
    {
      title: "Muốn đổi nghề nhưng chưa biết mình có gì",
      description:
        "Xác định kỹ năng, kinh nghiệm và hiểu biết có thể chuyển tiếp sang nghề mới, thay vì nghĩ rằng mình phải bắt đầu lại từ con số không.",
      href: "/chuyen-nghe/ky-nang-chuyen-doi-nghe-nghiep",
      icon: "skills",
      cta: "Xem kỹ năng chuyển đổi →",
    },
    {
      title: "Đang cân nhắc học lại để chuyển hướng",
      description:
        "Đánh giá nên học gì, học trong bao lâu, cần chứng chỉ hay dự án thực tế, và khi nào có thể bắt đầu thử sức với nghề mới.",
      href: "/chuyen-nghe/hoc-lai-de-chuyen-nghe",
      icon: "learning",
      cta: "Xem hướng học lại →",
    },
  ],
  fieldSectionTitle: "",
  fieldSectionDescription: "",
  fields: [],
  readiness: {
    title: "Những việc cần làm trước khi chuyển nghề",
    description:
      "Một quyết định chuyển nghề tốt cần đủ thực tế. Bạn không chỉ cần động lực, mà còn cần dữ liệu về nghề mới, kế hoạch học, khoảng tài chính dự phòng và cách thử trước khi chuyển hẳn.",
    items: [
      {
        title: "Nhìn rõ rủi ro của việc chuyển nghề",
        description:
          "Chuyển nghề có thể làm giảm thu nhập tạm thời, thay đổi lịch sinh hoạt, tăng áp lực học lại hoặc phải bắt đầu ở cấp độ thấp hơn.",
        icon: "risk",
      },
      {
        title: "Tận dụng kỹ năng đã có",
        description:
          "Kỹ năng giao tiếp, quản lý quy trình, phân tích dữ liệu, chăm sóc khách hàng, kỹ thuật hoặc vận hành có thể tạo lợi thế khi chuyển hướng.",
        icon: "skills",
      },
      {
        title: "Chuẩn bị tài chính cho giai đoạn chuyển tiếp",
        description:
          "Trước khi nghỉ việc hoặc học lại toàn thời gian, cần tính chi phí học, chi phí sinh hoạt và thời gian có thể chịu thu nhập thấp hơn.",
        icon: "money",
      },
      {
        title: "Thử nghề mới trước khi chuyển hẳn",
        description:
          "Có thể bắt đầu bằng dự án nhỏ, thực tập, học việc, làm bán thời gian hoặc tham gia cộng đồng nghề để kiểm tra mức phù hợp thực tế.",
        icon: "work",
      },
    ],
  },
  questionSectionTitle: "Những điều nên tự hỏi trước khi làm lại",
  questionSectionDescription:
    "Chuyển nghề là quyết định lớn. Trước khi bắt đầu, hãy tự hỏi những câu giúp bạn tránh lựa chọn vội vàng chỉ vì đang mệt mỏi với công việc hiện tại.",
  questions: [
    {
      title: "Mình muốn đổi nghề hay chỉ muốn đổi môi trường?",
      description:
        "Nếu vấn đề nằm ở quản lý, lịch làm việc, thu nhập hoặc môi trường, có thể bạn chưa cần đổi nghề hoàn toàn mà chỉ cần đổi vị trí hoặc nơi làm việc.",
    },
    {
      title: "Nghề mới có thực sự phù hợp với mình không?",
      description:
        "Đừng chỉ chọn vì nghề mới đang được nói nhiều. Hãy xem công việc hằng ngày, áp lực, yêu cầu học tập và lộ trình phát triển có phù hợp hay không.",
    },
    {
      title: "Mình có thể chịu giai đoạn thu nhập thấp hơn không?",
      description:
        "Nhiều người chuyển nghề phải bắt đầu ở vị trí thấp hơn hoặc mất thời gian xây lại kinh nghiệm. Đây là điều cần tính trước, không nên bỏ qua.",
    },
    {
      title: "Kỹ năng nào của mình có thể dùng lại?",
      description:
        "Bạn hiếm khi bắt đầu từ con số không. Kinh nghiệm làm việc, hiểu khách hàng, kỹ năng vận hành, giao tiếp hoặc quản lý có thể là cầu nối sang nghề mới.",
    },
  ],
  tools: [
    {
      title: "Kế hoạch chuyển nghề",
      description:
        "Lập lộ trình chuyển từ nghề hiện tại sang nghề mới theo kỹ năng, thời gian và mức rủi ro có thể chấp nhận.",
      href: "/cong-cu/ke-hoach-chuyen-nghe",
      icon: "bridge",
      cta: "Tạo kế hoạch →",
    },
    {
      title: "Kỹ năng chuyển đổi",
      description:
        "Nhận diện kỹ năng và kinh nghiệm có thể tận dụng khi chuyển sang một nghề hoặc lĩnh vực khác.",
      href: "/chuyen-nghe/ky-nang-chuyen-doi-nghe-nghiep",
      icon: "skills",
      cta: "Xem hướng dẫn →",
    },
    {
      title: "Học lại để chuyển nghề",
      description:
        "Xác định nên học gì, học ở mức nào và cần sản phẩm, chứng chỉ hay kinh nghiệm thực tế nào để bắt đầu.",
      href: "/chuyen-nghe/hoc-lai-de-chuyen-nghe",
      icon: "learning",
      cta: "Xem hướng học →",
    },
  ],
  finalCta: {
    title: "Đừng chuyển nghề chỉ bằng cảm tính",
    description:
      "Nếu bạn đang muốn làm lại, hãy bắt đầu bằng một kế hoạch đủ thực tế: nghề mới có phù hợp không, kỹ năng nào có thể chuyển tiếp, cần học thêm gì và bạn có thể chịu được giai đoạn chuyển tiếp trong bao lâu.",
    href: "/cong-cu/ke-hoach-chuyen-nghe",
    label: "Tạo kế hoạch chuyển nghề",
    icon: "bridge",
  },
};

export const bossHrHub: HubData = {
  title: "Sếp & HR",
  url: "/sep-va-hr",
  description:
    "Dành cho người quản lý, chủ doanh nghiệp nhỏ, trưởng nhóm và người làm nhân sự. Tập trung vào tuyển đúng người, giao việc rõ ràng, đánh giá công bằng, giữ người phù hợp và xây dựng môi trường làm việc hiệu quả hơn.",
  heroCardTitle: "Chu trình quản trị nhân sự",
  heroSteps: [
    "Xác định đúng nhu cầu tuyển dụng",
    "Chọn người phù hợp với công việc",
    "Giao việc, theo dõi và phản hồi",
    "Giữ người tốt và xử lý điểm nghẽn",
  ],
  heroPrimaryButton: {
    label: "Tạo kế hoạch tuyển dụng",
    href: "/cong-cu/ke-hoach-tuyen-dung",
    icon: "hiring",
  },
  heroSecondaryButton: {
    label: "Xem hồ sơ nghề cần tuyển",
    href: "/nghe-nghiep",
    icon: "library",
  },
  mainSectionTitle: "Bạn đang tuyển người hay đang quản lý đội ngũ?",
  mainSectionDescription:
    "Tuyển dụng và quản lý nhân sự không nên bắt đầu bằng cảm tính. Cần hiểu rõ vị trí cần tuyển, tiêu chí phù hợp, cách đánh giá năng lực và cách giúp người mới làm được việc trong môi trường thực tế.",
  mainTool: {
    title: "Kế hoạch tuyển dụng cho từng vị trí",
    description:
      "Công cụ giúp bạn xác định nhiệm vụ chính của vị trí, tiêu chí tuyển dụng, mức kinh nghiệm cần có, câu hỏi phỏng vấn nên dùng và những rủi ro cần tránh khi tuyển người mới.",
    href: "/cong-cu/ke-hoach-tuyen-dung",
    icon: "hiring",
    cta: "Tạo kế hoạch tuyển dụng",
  },
  situationSectionTitle: "Bạn đang gặp vấn đề ở khâu nào?",
  situationSectionDescription:
    "Nhiều vấn đề nhân sự không bắt đầu từ nhân viên kém, mà từ tuyển sai người, giao việc mơ hồ, kỳ vọng không rõ hoặc thiếu phản hồi đúng lúc.",
  situations: [
    {
      title: "Đang cần tuyển đúng người",
      description:
        "Xác định rõ vị trí cần tuyển, nhiệm vụ chính, năng lực bắt buộc, tiêu chí phù hợp và cách phỏng vấn bớt cảm tính.",
      href: "/cong-cu/ke-hoach-tuyen-dung",
      icon: "hiring",
      cta: "Bắt đầu tại đây →",
    },
    {
      title: "Người mới vào nhưng làm chưa hiệu quả",
      description:
        "Xem lại cách bàn giao công việc, hướng dẫn quy trình, đặt kỳ vọng, theo dõi tiến độ và phản hồi trong giai đoạn đầu.",
      href: "/sep-va-hr/onboarding-nhan-su-moi",
      icon: "onboarding",
      cta: "Xem onboarding →",
    },
    {
      title: "Khó đánh giá hiệu quả làm việc",
      description:
        "Phân biệt nỗ lực và kết quả, đặt tiêu chí đánh giá rõ hơn, giảm cảm tính và giúp nhân sự hiểu mình cần cải thiện gì.",
      href: "/sep-va-hr/danh-gia-hieu-suat-nhan-su",
      icon: "performance",
      cta: "Xem hướng dẫn →",
    },
  ],
  fieldSectionTitle: "",
  fieldSectionDescription: "",
  fields: [],
  readiness: {
    title: "Những năng lực quản lý đội ngũ cần có",
    description:
      "Quản lý con người không chỉ là giao việc và kiểm tra kết quả. Người quản lý cần biết thiết kế công việc rõ ràng, phản hồi đúng cách, xử lý xung đột và giữ được người phù hợp với mục tiêu chung.",
    items: [
      {
        title: "Thiết kế công việc rõ ràng",
        description:
          "Một vị trí tốt cần có nhiệm vụ chính, phạm vi trách nhiệm, tiêu chí kết quả và mối liên hệ với các bộ phận hoặc vai trò khác.",
        icon: "process",
      },
      {
        title: "Đánh giá đúng mức độ phù hợp",
        description:
          "Không chỉ nhìn kinh nghiệm, mà cần xem năng lực thực tế, thái độ làm việc, khả năng học hỏi và mức phù hợp với môi trường.",
        icon: "people",
      },
      {
        title: "Phản hồi và dẫn dắt đội ngũ",
        description:
          "Phản hồi tốt giúp người lao động biết mình đang làm đúng gì, sai gì và cần cải thiện thế nào mà không làm mất động lực.",
        icon: "team",
      },
      {
        title: "Giữ người phù hợp",
        description:
          "Giữ người không chỉ bằng lương. Còn cần sự rõ ràng, công bằng, cơ hội phát triển, sự tôn trọng và môi trường làm việc ổn định.",
        icon: "retention",
      },
    ],
  },
  questionSectionTitle:
    "Những điều nên tự hỏi trước khi tuyển hoặc đánh giá nhân sự",
  questionSectionDescription:
    "Trước khi kết luận một người “không phù hợp”, hãy kiểm tra lại nhu cầu tuyển dụng, cách giao việc, tiêu chí đánh giá và điều kiện làm việc thực tế.",
  questions: [
    {
      title: "Mình đang tuyển cho công việc thật hay tuyển theo hình dung?",
      description:
        "Bản mô tả công việc cần phản ánh nhiệm vụ thực tế, không chỉ là danh sách yêu cầu dài nhưng thiếu trọng tâm.",
    },
    {
      title: "Tiêu chí “phù hợp” đã đủ rõ chưa?",
      description:
        "Phù hợp không chỉ là tính cách dễ chịu. Cần rõ về năng lực, tốc độ học việc, mức chịu áp lực và cách phối hợp với đội ngũ.",
    },
    {
      title: "Người mới đã được hướng dẫn đủ chưa?",
      description:
        "Nếu thiếu hướng dẫn, thiếu quy trình hoặc thiếu phản hồi, người mới rất dễ bị đánh giá sai dù có tiềm năng làm được việc.",
    },
    {
      title: "Vấn đề nằm ở con người hay ở hệ thống?",
      description:
        "Hiệu suất thấp có thể đến từ năng lực cá nhân, nhưng cũng có thể đến từ giao việc mơ hồ, mục tiêu thay đổi hoặc quy trình chưa rõ.",
    },
  ],
  tools: [
    {
      title: "Kế hoạch tuyển dụng",
      description:
        "Xác định vị trí cần tuyển, nhiệm vụ chính, tiêu chí phù hợp và câu hỏi phỏng vấn nên dùng.",
      href: "/cong-cu/ke-hoach-tuyen-dung",
      icon: "hiring",
      cta: "Tạo kế hoạch →",
    },
    {
      title: "Onboarding nhân sự mới",
      description:
        "Chuẩn bị quy trình giúp người mới hiểu việc, hiểu kỳ vọng và hòa nhập với môi trường làm việc.",
      href: "/sep-va-hr/onboarding-nhan-su-moi",
      icon: "onboarding",
      cta: "Xem hướng dẫn →",
    },
    {
      title: "Đánh giá hiệu suất",
      description:
        "Xây dựng tiêu chí đánh giá rõ hơn, công bằng hơn và gắn với kết quả thực tế.",
      href: "/sep-va-hr/danh-gia-hieu-suat-nhan-su",
      icon: "performance",
      cta: "Xem hướng dẫn →",
    },
  ],
  finalCta: {
    title: "Bắt đầu từ việc hiểu rõ vị trí cần tuyển hoặc đội ngũ đang quản lý",
    description:
      "Nếu tuyển sai người hoặc đánh giá sai vấn đề, doanh nghiệp rất dễ mất thời gian, chi phí và động lực đội ngũ. Hãy bắt đầu bằng một kế hoạch tuyển dụng và quản lý nhân sự rõ ràng hơn.",
    href: "/cong-cu/ke-hoach-tuyen-dung",
    label: "Tạo kế hoạch tuyển dụng",
    icon: "hiring",
  },
};

export const careerAiHub: HubData = {
  title: "Nghề nghiệp & AI",
  url: "/nghe-nghiep-va-ai",
  description:
    "Dành cho người muốn hiểu AI đang ảnh hưởng đến công việc của mình như thế nào. Trọng tâm không phải là chạy theo công cụ mới nhất, mà là nhận diện phần việc dễ bị tự động hóa, phần việc con người vẫn tạo giá trị và kỹ năng cần nâng cấp để thích nghi.",
  heroCardTitle: "Cách hiểu AI trong nghề nghiệp",
  heroSteps: [
    "Xem nghề có những phần việc nào",
    "Nhận diện phần việc dễ tự động hóa",
    "Nâng cấp kỹ năng con người vẫn cần",
    "Dùng AI như công cụ hỗ trợ công việc",
  ],
  heroPrimaryButton: {
    label: "Kiểm tra AI ảnh hưởng nghề của bạn",
    href: "/cong-cu/ai-va-nghe-nghiep",
    icon: "scan",
  },
  heroSecondaryButton: {
    label: "Xem hồ sơ nghề nghiệp",
    href: "/nghe-nghiep",
    icon: "library",
  },
  mainSectionTitle: "AI sẽ thay đổi nghề của bạn ở phần nào?",
  mainSectionDescription:
    "Một nghề hiếm khi bị thay thế toàn bộ. Điều cần hiểu là phần việc nào có thể được AI hỗ trợ, phần việc nào cần con người kiểm soát và kỹ năng nào giúp bạn có giá trị hơn trong môi trường mới.",
  mainTool: {
    title: "Đánh giá tác động AI theo nghề",
    description:
      "Công cụ giúp bạn chọn nghề hoặc vị trí đang làm, sau đó xem các nhóm việc có nguy cơ tự động hóa, nhóm việc được AI hỗ trợ và những kỹ năng nên học để thích nghi thay vì hoang mang.",
    href: "/cong-cu/ai-va-nghe-nghiep",
    icon: "scan",
    cta: "Kiểm tra nghề của bạn",
  },
  situationSectionTitle: "Bạn đang cần hiểu AI ở góc độ nào?",
  situationSectionDescription:
    "Không phải ai cũng cần học AI như một kỹ sư công nghệ. Điều quan trọng hơn là biết AI ảnh hưởng đến công việc cụ thể của mình ra sao.",
  situations: [
    {
      title: "Muốn biết nghề của mình bị AI ảnh hưởng ra sao",
      description:
        "Xem phần việc nào dễ được tự động hóa, phần nào cần con người kiểm soát và nghề đó nên thích nghi theo hướng nào.",
      href: "/cong-cu/ai-va-nghe-nghiep",
      icon: "scan",
      cta: "Bắt đầu kiểm tra →",
    },
    {
      title: "Muốn học kỹ năng AI để làm việc tốt hơn",
      description:
        "Hiểu các kỹ năng AI phổ thông như đặt yêu cầu, kiểm tra kết quả, dùng AI hỗ trợ viết, phân tích, tổng hợp và lập kế hoạch công việc.",
      href: "/nghe-nghiep-va-ai/ky-nang-ai-cho-cong-viec",
      icon: "skills",
      cta: "Xem kỹ năng cần học →",
    },
    {
      title: "Muốn đưa AI vào quy trình làm việc",
      description:
        "Tìm cách dùng AI ở những bước phù hợp như chuẩn bị tài liệu, kiểm tra thông tin, hỗ trợ ý tưởng, phân tích dữ liệu hoặc tối ưu quy trình.",
      href: "/nghe-nghiep-va-ai/ung-dung-ai-trong-quy-trinh-lam-viec",
      icon: "workflow",
      cta: "Xem cách ứng dụng →",
    },
  ],
  fieldSectionTitle: "",
  fieldSectionDescription: "",
  fields: [],
  readiness: {
    title: "Những năng lực giúp bạn không bị bỏ lại phía sau",
    description:
      "Khi AI trở nên phổ biến hơn, lợi thế không chỉ nằm ở việc biết dùng một công cụ cụ thể. Lợi thế nằm ở khả năng hiểu công việc, đặt yêu cầu đúng, kiểm tra đầu ra và chịu trách nhiệm với kết quả.",
    items: [
      {
        title: "Hiểu sâu công việc của chính mình",
        description:
          "Người hiểu nghiệp vụ sẽ biết phần nào nên dùng AI, phần nào cần kiểm tra và phần nào không thể giao hoàn toàn cho máy.",
        icon: "human",
      },
      {
        title: "Biết đặt yêu cầu rõ ràng cho AI",
        description:
          "AI chỉ hữu ích khi bạn biết mô tả bối cảnh, mục tiêu, tiêu chuẩn đầu ra và giới hạn cần tuân thủ.",
        icon: "ai",
      },
      {
        title: "Biết kiểm tra và chịu trách nhiệm",
        description:
          "Kết quả từ AI có thể sai, thiếu bối cảnh hoặc không phù hợp. Người dùng vẫn cần kiểm chứng trước khi dùng trong công việc thật.",
        icon: "shield",
      },
      {
        title: "Biết tích hợp AI vào quy trình",
        description:
          "Giá trị lớn nhất không nằm ở việc thử nhiều công cụ, mà ở việc đưa AI vào đúng bước để tiết kiệm thời gian và tăng chất lượng công việc.",
        icon: "workflow",
      },
    ],
  },
  questionSectionTitle: "Những điều nên hiểu đúng về AI và công việc",
  questionSectionDescription:
    "AI có thể tạo cơ hội mới, nhưng cũng làm thay đổi cách đánh giá năng lực. Người lao động cần hiểu thực tế thay vì chỉ nghe các dự đoán quá lạc quan hoặc quá bi quan.",
  questions: [
    {
      title: "AI có thay thế toàn bộ nghề không?",
      description:
        "Thường không phải toàn bộ nghề, mà là một số phần việc trong nghề. Mức ảnh hưởng phụ thuộc vào tính lặp lại, dữ liệu, quy trình và yêu cầu phán đoán.",
    },
    {
      title: "Nghề nào càng cần học AI sớm?",
      description:
        "Những nghề có nhiều công việc liên quan đến viết, tổng hợp, phân tích, báo cáo, dữ liệu, chăm sóc khách hàng hoặc quy trình số nên chú ý sớm hơn.",
    },
    {
      title: "Dùng AI có làm mình kém đi không?",
      description:
        "Có thể, nếu chỉ sao chép kết quả. Nhưng nếu dùng AI để kiểm tra ý tưởng, tăng tốc công việc và học sâu hơn, nó có thể giúp bạn làm việc tốt hơn.",
    },
    {
      title: "Kỹ năng con người nào vẫn quan trọng?",
      description:
        "Hiểu bối cảnh, giao tiếp, đạo đức nghề nghiệp, xử lý tình huống, chịu trách nhiệm và ra quyết định vẫn là những phần rất khó thay thế hoàn toàn.",
    },
  ],
  tools: [
    {
      title: "AI ảnh hưởng nghề của bạn",
      description:
        "Kiểm tra phần việc nào trong nghề có thể được AI hỗ trợ hoặc tự động hóa.",
      href: "/cong-cu/ai-va-nghe-nghiep",
      icon: "scan",
      cta: "Kiểm tra ngay →",
    },
    {
      title: "Kỹ năng AI cho công việc",
      description:
        "Học cách dùng AI để hỗ trợ công việc mà vẫn kiểm soát chất lượng và trách nhiệm.",
      href: "/nghe-nghiep-va-ai/ky-nang-ai-cho-cong-viec",
      icon: "skills",
      cta: "Xem hướng dẫn →",
    },
    {
      title: "Tương lai nghề nghiệp",
      description:
        "Hiểu xu hướng thay đổi của việc làm, kỹ năng và cách phát triển nghề nghiệp khi AI phổ biến hơn.",
      href: "/nghe-nghiep-va-ai/tuong-lai-nghe-nghiep-trong-ky-nguyen-ai",
      icon: "future",
      cta: "Khám phá →",
    },
  ],
  finalCta: {
    title: "Đừng chỉ hỏi “AI có thay thế tôi không?”",
    description:
      "Câu hỏi thực tế hơn là: phần việc nào trong nghề của bạn sẽ thay đổi, kỹ năng nào cần nâng cấp và bạn có thể dùng AI như một công cụ hỗ trợ công việc như thế nào.",
    href: "/cong-cu/ai-va-nghe-nghiep",
    label: "Kiểm tra AI ảnh hưởng nghề của bạn",
    icon: "scan",
  },
};
