export type CareerDirectionJob = {
  title: string;
  field: string;
  roles: string;
  path: string;
  related: string;
  tags: string[];
  url: string;
  fieldUrl: string;
};

export const careerDirectionJobs: CareerDirectionJob[] = [
  {
    "title": "Thi công hiện trường",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "Kỹ sư hiện trường, kỹ sư thi công, kỹ sư tuyến, kỹ sư điều phối công trường",
    "path": "Kỹ sư hiện trường → Kỹ sư hiện trường cấp cao → Chỉ huy phó → Chỉ huy trưởng → Giám đốc dự án xây dựng",
    "related": "QS – Quản lý khối lượng & chi phí xây dựng, QAQC xây dựng, HSE công trình, Giám sát công trình",
    "tags": [
      "detail",
      "field",
      "leadership",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/thi-cong-hien-truong",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "QS – Quản lý khối lượng & chi phí xây dựng",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "QS công trường, QS văn phòng, kỹ sư dự toán, chuyên viên đấu thầu, chuyên viên hợp đồng",
    "path": "QS → QS cấp cao → Trưởng nhóm QS → Quản lý thương mại dự án → Trưởng phòng đấu thầu",
    "related": "Thi công hiện trường, Procurement, Thẩm định giá, Đầu tư & phát triển dự án bất động sản",
    "tags": [
      "detail",
      "field",
      "leadership",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/qs-quan-ly-khoi-luong-chi-phi-xay-dung",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "QAQC xây dựng",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "Kỹ sư QAQC, kỹ sư kiểm soát chất lượng, kỹ sư nghiệm thu, kỹ sư hồ sơ chất lượng",
    "path": "QAQC → QAQC cấp cao → Trưởng nhóm QAQC → Quản lý chất lượng dự án → Trưởng phòng QAQC",
    "related": "Thi công hiện trường, HSE công trình, Giám sát công trình",
    "tags": [
      "detail",
      "field",
      "leadership",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/qaqc-xay-dung",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "HSE công trình",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "Nhân viên an toàn, kỹ sư an toàn, chuyên viên HSE, giám sát an toàn công trường",
    "path": "HSE → HSE cấp cao → Trưởng nhóm HSE → Quản lý HSE công trường → Trưởng phòng HSE",
    "related": "QAQC xây dựng, Thi công hiện trường, QAQC nhà máy",
    "tags": [
      "detail",
      "field",
      "leadership",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/hse-cong-trinh",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "BIM",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "BIM Modeler, BIM Engineer, BIM Coordinator, BIM Manager",
    "path": "BIM Modeler → BIM Engineer → BIM Coordinator → BIM Manager → Giám đốc BIM",
    "related": "Thiết kế kết cấu, Kiến trúc sư, Kỹ sư cơ điện công trình",
    "tags": [
      "creative",
      "data",
      "detail",
      "field",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/bim",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "Thiết kế kết cấu",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "Kỹ sư triển khai kết cấu, kỹ sư tính toán kết cấu, kỹ sư kết cấu chính",
    "path": "Kỹ sư kết cấu → Kỹ sư kết cấu cấp cao → Chủ trì kết cấu → Trưởng nhóm kết cấu → Trưởng phòng thiết kế kết cấu",
    "related": "BIM, QS – Quản lý khối lượng & chi phí xây dựng, Thi công hiện trường",
    "tags": [
      "ai",
      "creative",
      "data",
      "detail",
      "field",
      "leadership",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/thiet-ke-ket-cau",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "Giám sát công trình",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "Giám sát viên công trình, tư vấn giám sát, giám sát trưởng",
    "path": "Giám sát viên → Giám sát chính → Phó trưởng đoàn giám sát → Trưởng đoàn giám sát → Tư vấn trưởng",
    "related": "Thi công hiện trường, QAQC xây dựng, HSE công trình",
    "tags": [
      "detail",
      "field",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/giam-sat-cong-trinh",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "Kiến trúc sư",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "Họa viên kiến trúc, kiến trúc sư triển khai, kiến trúc sư thiết kế, kiến trúc sư chủ trì",
    "path": "Họa viên kiến trúc → Kiến trúc sư triển khai → Kiến trúc sư thiết kế → Chủ trì kiến trúc → Giám đốc thiết kế",
    "related": "Thiết kế nội thất, Thiết kế cảnh quan, Quy hoạch đô thị, BIM",
    "tags": [
      "ai",
      "creative",
      "data",
      "detail",
      "field",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/kien-truc-su",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "Thiết kế nội thất",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "Nhà thiết kế nội thất, chuyên viên triển khai nội thất, chuyên viên thiết kế concept",
    "path": "Nhà thiết kế nội thất → Nhà thiết kế nội thất cấp cao → Trưởng nhóm thiết kế nội thất → Chủ trì thiết kế nội thất → Giám đốc thiết kế nội thất",
    "related": "Kiến trúc sư, Thiết kế cảnh quan",
    "tags": [
      "ai",
      "creative",
      "data",
      "detail",
      "field",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/thiet-ke-noi-that",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "Thiết kế cảnh quan",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "Chuyên viên thiết kế cảnh quan, kiến trúc sư cảnh quan, chủ trì cảnh quan",
    "path": "Chuyên viên thiết kế cảnh quan → Kiến trúc sư cảnh quan chính → Chủ trì cảnh quan → Trưởng nhóm cảnh quan → Trưởng bộ phận cảnh quan",
    "related": "Kiến trúc sư, Quy hoạch đô thị, Thiết kế nội thất",
    "tags": [
      "creative",
      "detail",
      "field",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/thiet-ke-canh-quan",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "Trắc địa",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "Trợ lý đo đạc, kỹ sư trắc địa, kỹ sư khảo sát, đội trưởng trắc địa",
    "path": "Trợ lý đo đạc → Kỹ sư trắc địa → Kỹ sư trắc địa cấp cao → Đội trưởng trắc địa → Trưởng phòng khảo sát",
    "related": "Thi công hiện trường, Quy hoạch đô thị, Thẩm định giá",
    "tags": [
      "detail",
      "field",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/trac-dia",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "Quy hoạch đô thị",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "Chuyên viên quy hoạch, kiến trúc sư quy hoạch, chuyên viên phát triển đô thị",
    "path": "Chuyên viên quy hoạch → Chuyên viên quy hoạch chính → Chủ trì quy hoạch → Trưởng nhóm quy hoạch → Trưởng phòng quy hoạch",
    "related": "Kiến trúc sư, Thiết kế cảnh quan, Đầu tư & phát triển dự án bất động sản",
    "tags": [
      "creative",
      "detail",
      "field",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/quy-hoach-do-thi",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "Kỹ sư cơ điện công trình",
    "field": "Xây dựng – Kiến trúc – Nội thất",
    "roles": "Kỹ sư MEP, kỹ sư điện công trình, kỹ sư HVAC, kỹ sư PCCC công trình",
    "path": "Kỹ sư MEP → Kỹ sư MEP cấp cao → Chỉ huy phó MEP → Chỉ huy trưởng MEP → Quản lý cơ điện dự án",
    "related": "Kỹ sư điện, Tự động hóa công nghiệp, Kỹ thuật nhiệt lạnh, BIM",
    "tags": [
      "data",
      "detail",
      "field",
      "leadership",
      "project",
      "site",
      "spatial",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/ky-su-co-dien-cong-trinh",
    "fieldUrl": "/linh-vuc/xay-dung-kien-truc-noi-that"
  },
  {
    "title": "Môi giới bất động sản",
    "field": "Bất động sản – Quản lý tài sản",
    "roles": "Chuyên viên tư vấn bất động sản, môi giới căn hộ, môi giới đất nền, môi giới dự án",
    "path": "Môi giới bất động sản → Chuyên viên kinh doanh cấp cao → Trưởng nhóm kinh doanh → Trưởng phòng kinh doanh → Giám đốc sàn giao dịch",
    "related": "B2B Sales, B2C Sales, Business Development",
    "tags": [
      "business",
      "field",
      "income",
      "leadership",
      "mobile",
      "people",
      "sales"
    ],
    "url": "/nghe-nghiep/moi-gioi-bat-dong-san",
    "fieldUrl": "/linh-vuc/bat-dong-san-quan-ly-tai-san"
  },
  {
    "title": "Đầu tư & phát triển dự án bất động sản",
    "field": "Bất động sản – Quản lý tài sản",
    "roles": "Chuyên viên phát triển dự án, chuyên viên pháp lý dự án, chuyên viên đầu tư dự án",
    "path": "Chuyên viên phát triển dự án → Chuyên viên cao cấp → Trưởng nhóm phát triển dự án → Trưởng phòng phát triển dự án → Giám đốc phát triển dự án",
    "related": "Tài chính doanh nghiệp, Pháp chế doanh nghiệp, Thẩm định giá, Quy hoạch đô thị",
    "tags": [
      "business",
      "field",
      "income",
      "mobile",
      "people",
      "sales"
    ],
    "url": "/nghe-nghiep/dau-tu-phat-trien-du-an-bat-dong-san",
    "fieldUrl": "/linh-vuc/bat-dong-san-quan-ly-tai-san"
  },
  {
    "title": "Quản lý & vận hành bất động sản",
    "field": "Bất động sản – Quản lý tài sản",
    "roles": "Nhân viên vận hành tòa nhà, nhân viên dịch vụ cư dân, quản lý tòa nhà",
    "path": "Nhân viên vận hành → Trưởng bộ phận tòa nhà → Phó giám đốc tòa nhà → Giám đốc tòa nhà → Giám đốc vận hành chuỗi tài sản",
    "related": "Quản trị khách sạn, Hành chính văn phòng, Quản lý tài sản",
    "tags": [
      "business",
      "field",
      "hands-on",
      "income",
      "leadership",
      "mobile",
      "people",
      "sales"
    ],
    "url": "/nghe-nghiep/quan-ly-van-hanh-bat-dong-san",
    "fieldUrl": "/linh-vuc/bat-dong-san-quan-ly-tai-san"
  },
  {
    "title": "Thẩm định giá",
    "field": "Bất động sản – Quản lý tài sản",
    "roles": "Trợ lý thẩm định giá, thẩm định viên, chuyên viên định giá bất động sản",
    "path": "Trợ lý thẩm định giá → Thẩm định viên → Thẩm định viên cấp cao → Trưởng phòng thẩm định giá → Giám đốc thẩm định",
    "related": "Đầu tư tài chính, Chứng khoán, Ngân hàng thương mại, Đầu tư & phát triển dự án bất động sản",
    "tags": [
      "business",
      "field",
      "hands-on",
      "income",
      "mobile",
      "people",
      "sales"
    ],
    "url": "/nghe-nghiep/tham-dinh-gia",
    "fieldUrl": "/linh-vuc/bat-dong-san-quan-ly-tai-san"
  },
  {
    "title": "Quản lý tài sản",
    "field": "Bất động sản – Quản lý tài sản",
    "roles": "Chuyên viên quản lý tài sản, chuyên viên quản lý danh mục tài sản",
    "path": "Chuyên viên quản lý tài sản → Chuyên viên cấp cao → Quản lý danh mục tài sản → Trưởng bộ phận quản lý tài sản → Giám đốc quản lý tài sản",
    "related": "Đầu tư tài chính, Tài chính doanh nghiệp, Quản lý & vận hành bất động sản",
    "tags": [
      "business",
      "field",
      "hands-on",
      "income",
      "leadership",
      "mobile",
      "people",
      "sales"
    ],
    "url": "/nghe-nghiep/quan-ly-tai-san",
    "fieldUrl": "/linh-vuc/bat-dong-san-quan-ly-tai-san"
  },
  {
    "title": "Lập trình phần mềm",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Lập trình viên Backend, lập trình viên Frontend, lập trình viên Fullstack, lập trình viên Mobile",
    "path": "Lập trình viên → Lập trình viên cấp cao → Trưởng nhóm kỹ thuật → Quản lý kỹ thuật → Giám đốc công nghệ",
    "related": "QAQC phần mềm, Business Analyst, DevOps, Product Manager",
    "tags": [
      "ai",
      "creative",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/lap-trinh-phan-mem",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "Phát triển ứng dụng di động",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Lập trình viên Android, lập trình viên iOS, lập trình viên Flutter",
    "path": "Lập trình viên Mobile → Lập trình viên Mobile cấp cao → Trưởng nhóm Mobile → Quản lý phát triển ứng dụng → Giám đốc sản phẩm ứng dụng",
    "related": "Lập trình phần mềm, UI UX Design, Product Manager",
    "tags": [
      "ai",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/phat-trien-ung-dung-di-dong",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "Phát triển game",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Lập trình viên game, nhà thiết kế gameplay, kỹ thuật game",
    "path": "Lập trình viên game → Lập trình viên game cấp cao → Trưởng nhóm game → Quản lý sản phẩm game → Giám đốc sản xuất game",
    "related": "Lập trình phần mềm, Game Art, UI UX Design",
    "tags": [
      "ai",
      "creative",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/phat-trien-game",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "QAQC phần mềm",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Kiểm thử viên thủ công, kiểm thử tự động, kỹ sư QAQC phần mềm",
    "path": "Kiểm thử viên → Kiểm thử viên cấp cao → Trưởng nhóm QAQC → Quản lý QAQC → Giám đốc chất lượng phần mềm",
    "related": "Lập trình phần mềm, Business Analyst, DevOps",
    "tags": [
      "ai",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/qaqc-phan-mem",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "Business Analyst",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Chuyên viên phân tích nghiệp vụ, chuyên viên phân tích hệ thống",
    "path": "Business Analyst → Business Analyst cấp cao → Trưởng nhóm BA → Quản lý phân tích nghiệp vụ → Giám đốc phân tích nghiệp vụ",
    "related": "Product Manager, Data Analyst, Lập trình phần mềm",
    "tags": [
      "ai",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/business-analyst",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "Product Manager",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Associate Product Manager, Product Owner, Product Manager",
    "path": "Product Manager → Product Manager cấp cao → Trưởng nhóm sản phẩm → Giám đốc sản phẩm → Giám đốc chiến lược sản phẩm",
    "related": "Business Analyst, Digital Marketing, Business Development",
    "tags": [
      "ai",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/product-manager",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "UI UX Design",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Nhà thiết kế UI, nhà thiết kế UX, Product Designer",
    "path": "Nhà thiết kế UI UX → Nhà thiết kế cấp cao → Trưởng nhóm thiết kế → Quản lý thiết kế sản phẩm → Giám đốc thiết kế",
    "related": "Product Manager, Thiết kế đồ họa, Phát triển ứng dụng di động",
    "tags": [
      "ai",
      "creative",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/ui-ux-design",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "DevOps",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "DevOps Engineer, Site Reliability Engineer, kỹ sư hạ tầng triển khai",
    "path": "DevOps → DevOps cấp cao → Trưởng nhóm DevOps → Quản lý hạ tầng công nghệ → Giám đốc hạ tầng công nghệ",
    "related": "Cloud Engineer, An ninh mạng, Quản trị hệ thống & hạ tầng IT",
    "tags": [
      "ai",
      "creative",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/devops",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "Cloud Engineer",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Kỹ sư điện toán đám mây, kỹ sư hạ tầng Cloud",
    "path": "Cloud Engineer → Cloud Engineer cấp cao → Kiến trúc sư Cloud → Quản lý hạ tầng Cloud → Giám đốc hạ tầng công nghệ",
    "related": "DevOps, An ninh mạng, Quản trị hệ thống & hạ tầng IT",
    "tags": [
      "ai",
      "creative",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/cloud-engineer",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "An ninh mạng",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Chuyên viên SOC, chuyên viên bảo mật, kiểm thử xâm nhập",
    "path": "Chuyên viên an ninh mạng → Chuyên viên cấp cao → Trưởng nhóm an ninh mạng → Quản lý an ninh thông tin → Giám đốc an ninh thông tin",
    "related": "DevOps, Cloud Engineer, Quản trị hệ thống & hạ tầng IT",
    "tags": [
      "ai",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/an-ninh-mang",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "Data Analyst",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Chuyên viên phân tích dữ liệu, chuyên viên BI, chuyên viên báo cáo dữ liệu",
    "path": "Data Analyst → Data Analyst cấp cao → Trưởng nhóm phân tích dữ liệu → Quản lý phân tích dữ liệu → Giám đốc phân tích dữ liệu",
    "related": "Business Analyst, Data Scientist, Digital Marketing",
    "tags": [
      "ai",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/data-analyst",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "Data Scientist",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Chuyên viên khoa học dữ liệu, kỹ sư học máy",
    "path": "Data Scientist → Data Scientist cấp cao → Trưởng nhóm khoa học dữ liệu → Quản lý khoa học dữ liệu → Giám đốc khoa học dữ liệu",
    "related": "AI Engineer, Data Analyst",
    "tags": [
      "ai",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/data-scientist",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "AI Engineer",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Kỹ sư AI, kỹ sư học máy ứng dụng, kỹ sư triển khai AI",
    "path": "AI Engineer → AI Engineer cấp cao → Trưởng nhóm AI → Quản lý AI → Giám đốc AI",
    "related": "Data Scientist, Lập trình phần mềm",
    "tags": [
      "ai",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/ai-engineer",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "Kỹ sư AI Automation",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Kỹ sư tự động hóa AI, chuyên viên tích hợp AI doanh nghiệp",
    "path": "Kỹ sư AI Automation → Kỹ sư AI Automation cấp cao → Trưởng nhóm tự động hóa AI → Quản lý giải pháp AI → Giám đốc chuyển đổi AI",
    "related": "AI Engineer, Product Manager, DevOps",
    "tags": [
      "ai",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/ky-su-ai-automation",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "Quản trị hệ thống & hạ tầng IT",
    "field": "Công nghệ thông tin – Dữ liệu – AI",
    "roles": "Quản trị hệ thống, quản trị mạng, kỹ sư hạ tầng IT",
    "path": "Quản trị hệ thống → Quản trị hệ thống cấp cao → Trưởng nhóm hạ tầng IT → Quản lý hạ tầng CNTT → Giám đốc hạ tầng công nghệ",
    "related": "DevOps, Cloud Engineer, An ninh mạng",
    "tags": [
      "ai",
      "creative",
      "data",
      "digital",
      "highgrowth",
      "leadership",
      "logic",
      "office",
      "remote"
    ],
    "url": "/nghe-nghiep/quan-tri-he-thong-ha-tang-it",
    "fieldUrl": "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai"
  },
  {
    "title": "Digital Marketing",
    "field": "Marketing – Kinh tế số",
    "roles": "Chuyên viên Digital Marketing, chuyên viên quảng cáo số, chuyên viên truyền thông số",
    "path": "Chuyên viên Digital Marketing → Chuyên viên cấp cao → Trưởng nhóm Digital → Trưởng phòng Digital Marketing → Giám đốc Marketing",
    "related": "SEO, Performance Marketing, Content Marketing (Tiếp thị nội dung), Thương mại điện tử",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "people"
    ],
    "url": "/nghe-nghiep/digital-marketing",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "SEO",
    "field": "Marketing – Kinh tế số",
    "roles": "SEO Executive, SEO Specialist, SEO Technical",
    "path": "SEO → SEO cấp cao → Trưởng nhóm SEO → Trưởng phòng SEO → Giám đốc tăng trưởng tìm kiếm",
    "related": "Content Marketing (Tiếp thị nội dung), Digital Marketing, Performance Marketing",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "people"
    ],
    "url": "/nghe-nghiep/seo",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "Performance Marketing",
    "field": "Marketing – Kinh tế số",
    "roles": "Chuyên viên quảng cáo Facebook, chuyên viên Google Ads, Media Buyer",
    "path": "Chuyên viên Performance → Chuyên viên cấp cao → Trưởng nhóm quảng cáo → Trưởng phòng Performance → Giám đốc tăng trưởng",
    "related": "Digital Marketing, SEO, Data Analyst",
    "tags": [
      "ai",
      "business",
      "content",
      "creative",
      "data",
      "digital",
      "fast",
      "people"
    ],
    "url": "/nghe-nghiep/performance-marketing",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "Content Marketing (Tiếp thị nội dung)",
    "field": "Marketing – Kinh tế số",
    "roles": "Viết nội dung, Sáng tạo nội dung, Viết quảng cáo",
    "path": "Chuyên viên nội dung → Chuyên viên nội dung cấp cao → Trưởng nhóm nội dung → Trưởng phòng nội dung → Giám đốc sáng tạo nội dung",
    "related": "SEO, Viết quảng cáo, Digital Marketing (Tiếp thị số), Sáng tạo nội dung số",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "people"
    ],
    "url": "/nghe-nghiep/content-marketing",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "Copywriting (Viết nội dung quảng cáo",
    "field": "Marketing – Kinh tế số",
    "roles": "Copywriter quảng cáo, Copywriter thương hiệu, Copywriter chuyển đổi",
    "path": "Copywriter → Copywriter cấp cao → Trưởng nhóm nội dung quảng cáo → Trưởng phòng sáng tạo nội dung → Giám đốc sáng tạo",
    "related": "Content Marketing (Tiếp thị nội dung), Branding, PR – Quan hệ công chúng",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "people"
    ],
    "url": "/nghe-nghiep/copywriting",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "Social Media Marketing",
    "field": "Marketing – Kinh tế số",
    "roles": "Chuyên viên mạng xã hội, chuyên viên phát triển cộng đồng, Social Executive",
    "path": "Chuyên viên Social → Chuyên viên Social cấp cao → Trưởng nhóm Social → Trưởng phòng Social Media → Giám đốc truyền thông số",
    "related": "Content Marketing (Tiếp thị nội dung), Digital Marketing, Creator Economy",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "people"
    ],
    "url": "/nghe-nghiep/social-media-marketing",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "Branding",
    "field": "Marketing – Kinh tế số",
    "roles": "Chuyên viên thương hiệu, Brand Executive, Brand Specialist",
    "path": "Chuyên viên thương hiệu → Brand Manager → Trưởng ngành hàng → Giám đốc thương hiệu → Giám đốc Marketing",
    "related": "PR – Quan hệ công chúng, Digital Marketing, Product Manager",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "hands-on",
      "leadership",
      "people"
    ],
    "url": "/nghe-nghiep/branding",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "PR – Quan hệ công chúng",
    "field": "Marketing – Kinh tế số",
    "roles": "Chuyên viên PR, chuyên viên truyền thông đối ngoại, chuyên viên xử lý khủng hoảng",
    "path": "Chuyên viên PR → Chuyên viên PR cấp cao → Trưởng nhóm PR → Trưởng phòng truyền thông → Giám đốc truyền thông",
    "related": "Branding, Content Marketing (Tiếp thị nội dung), Tổ chức sự kiện",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "people"
    ],
    "url": "/nghe-nghiep/pr-quan-he-cong-chung",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "Truyền thông doanh nghiệp",
    "field": "Marketing – Kinh tế số",
    "roles": "Chuyên viên truyền thông nội bộ, chuyên viên thương hiệu tuyển dụng",
    "path": "Chuyên viên truyền thông doanh nghiệp → Chuyên viên cấp cao → Trưởng nhóm truyền thông → Trưởng phòng truyền thông doanh nghiệp → Giám đốc truyền thông doanh nghiệp",
    "related": "PR – Quan hệ công chúng, Content Marketing (Tiếp thị nội dung), HRBP",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "leadership",
      "people"
    ],
    "url": "/nghe-nghiep/truyen-thong-doanh-nghiep",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "Hoạch định truyền thông",
    "field": "Marketing – Kinh tế số",
    "roles": "Chuyên viên hoạch định truyền thông, chuyên viên media plan",
    "path": "Chuyên viên Hoạch định truyền thông → Chuyên viên cấp cao → Trưởng nhóm hoạch định truyền thông → Trưởng phòng media → Giám đốc media",
    "related": "Performance Marketing (Tiếp thị hiệu suất), Digital Marketing (Tiếp thị số)",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "people"
    ],
    "url": "/nghe-nghiep/hoach-dinh-truyen-thong",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "Thương mại điện tử",
    "field": "Marketing – Kinh tế số",
    "roles": "Chuyên viên vận hành sàn, quản lý gian hàng TMĐT, chuyên viên tăng trưởng sàn",
    "path": "Chuyên viên TMĐT → Chuyên viên TMĐT cấp cao → Trưởng nhóm TMĐT → Trưởng phòng TMĐT → Giám đốc thương mại điện tử",
    "related": "Digital Marketing, Logistics, Kinh doanh online",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "hands-on",
      "leadership",
      "people"
    ],
    "url": "/nghe-nghiep/thuong-mai-dien-tu",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "Livestream bán hàng",
    "field": "Marketing – Kinh tế số",
    "roles": "Host livestream, chuyên viên livestream bán hàng, quản lý livestream",
    "path": "Host livestream → Host livestream cấp cao → Trưởng nhóm livestream → Quản lý livestream thương mại → Giám đốc bán hàng trực tuyến",
    "related": "Kinh doanh online, Sáng tạo nội dung số, Thương mại điện tử",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "hands-on",
      "leadership",
      "people"
    ],
    "url": "/nghe-nghiep/livestream-ban-hang",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "Sáng tạo nội dung số",
    "field": "Marketing – Kinh tế số",
    "roles": "Nhà sáng tạo nội dung, KOC, Influencer, Producer cá nhân",
    "path": "Nhà sáng tạo nội dung → Nhà sáng tạo nội dung cấp cao → Quản lý thương hiệu cá nhân → Chủ hệ thống nội dung → Chủ doanh nghiệp truyền thông cá nhân",
    "related": "Content Marketing (Tiếp thị nội dung), Social Media Marketing, Livestream bán hàng",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "hands-on",
      "leadership",
      "people"
    ],
    "url": "/nghe-nghiep/sang-tao-noi-dung-so",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "Kinh doanh online",
    "field": "Marketing – Kinh tế số",
    "roles": "Chủ shop online, chuyên viên vận hành bán hàng online, quản lý kênh online",
    "path": "Chuyên viên kinh doanh online → Quản lý vận hành online → Trưởng nhóm kinh doanh online → Giám đốc bán hàng trực tuyến → Chủ doanh nghiệp online",
    "related": "Thương mại điện tử, Livestream bán hàng, Digital Marketing",
    "tags": [
      "business",
      "content",
      "creative",
      "digital",
      "fast",
      "hands-on",
      "leadership",
      "people"
    ],
    "url": "/nghe-nghiep/kinh-doanh-online",
    "fieldUrl": "/linh-vuc/marketing-kinh-te-so"
  },
  {
    "title": "B2B Sales",
    "field": "Bán hàng – Phát triển kinh doanh – Dịch vụ khách hàng",
    "roles": "Nhân viên kinh doanh doanh nghiệp, chuyên viên khách hàng doanh nghiệp, quản lý khách hàng lớn",
    "path": "Nhân viên kinh doanh B2B → Chuyên viên kinh doanh cấp cao → Trưởng nhóm kinh doanh → Trưởng phòng kinh doanh → Giám đốc kinh doanh",
    "related": "Business Development, Môi giới bất động sản, Customer Success",
    "tags": [
      "business",
      "hands-on",
      "income",
      "leadership",
      "people",
      "pressure",
      "sales"
    ],
    "url": "/nghe-nghiep/ban-hang-doanh-nghiep-b2b",
    "fieldUrl": "/linh-vuc/ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang"
  },
  {
    "title": "B2C Sales",
    "field": "Bán hàng – Phát triển kinh doanh – Dịch vụ khách hàng",
    "roles": "Nhân viên bán hàng, tư vấn bán hàng, quản lý cửa hàng",
    "path": "Nhân viên bán hàng → Chuyên viên bán hàng cấp cao → Cửa hàng trưởng → Quản lý khu vực → Giám đốc bán lẻ",
    "related": "Chăm sóc khách hàng, Kinh doanh online, Livestream bán hàng",
    "tags": [
      "business",
      "hands-on",
      "income",
      "leadership",
      "people",
      "pressure",
      "sales"
    ],
    "url": "/nghe-nghiep/ban-hang-tieu-dung-b2c",
    "fieldUrl": "/linh-vuc/ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang"
  },
  {
    "title": "Business Development",
    "field": "Bán hàng – Phát triển kinh doanh – Dịch vụ khách hàng",
    "roles": "Chuyên viên phát triển kinh doanh, chuyên viên phát triển thị trường, quản lý đối tác",
    "path": "Chuyên viên phát triển kinh doanh → Chuyên viên cấp cao → Trưởng nhóm phát triển kinh doanh → Trưởng phòng phát triển kinh doanh → Giám đốc phát triển kinh doanh",
    "related": "B2B Sales, Product Manager, Môi giới bất động sản",
    "tags": [
      "business",
      "income",
      "leadership",
      "people",
      "pressure",
      "sales"
    ],
    "url": "/nghe-nghiep/business-development",
    "fieldUrl": "/linh-vuc/ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang"
  },
  {
    "title": "Account Management",
    "field": "Bán hàng – Phát triển kinh doanh – Dịch vụ khách hàng",
    "roles": "Chuyên viên quản lý khách hàng, quản lý khách hàng lớn, quản lý đối tác chiến lược",
    "path": "Chuyên viên quản lý khách hàng → Chuyên viên cấp cao → Trưởng nhóm quản lý khách hàng → Trưởng phòng khách hàng → Giám đốc khách hàng chiến lược",
    "related": "B2B Sales, Customer Success, Business Development",
    "tags": [
      "business",
      "hands-on",
      "income",
      "leadership",
      "people",
      "pressure",
      "sales"
    ],
    "url": "/nghe-nghiep/account-management",
    "fieldUrl": "/linh-vuc/ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang"
  },
  {
    "title": "Customer Success",
    "field": "Bán hàng – Phát triển kinh doanh – Dịch vụ khách hàng",
    "roles": "Chuyên viên Customer Success, chuyên viên hỗ trợ khách hàng doanh nghiệp, quản lý trải nghiệm khách hàng",
    "path": "Chuyên viên Customer Success → Chuyên viên cấp cao → Trưởng nhóm Customer Success → Quản lý Customer Success → Giám đốc trải nghiệm khách hàng",
    "related": "Account Management, Chăm sóc khách hàng, Business Development",
    "tags": [
      "business",
      "hands-on",
      "income",
      "leadership",
      "people",
      "pressure",
      "sales"
    ],
    "url": "/nghe-nghiep/customer-success",
    "fieldUrl": "/linh-vuc/ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang"
  },
  {
    "title": "Chăm sóc khách hàng",
    "field": "Bán hàng – Phát triển kinh doanh – Dịch vụ khách hàng",
    "roles": "Nhân viên chăm sóc khách hàng, tổng đài viên, chuyên viên hỗ trợ khách hàng",
    "path": "Nhân viên chăm sóc khách hàng → Chuyên viên chăm sóc khách hàng cấp cao → Trưởng nhóm chăm sóc khách hàng → Quản lý chăm sóc khách hàng → Giám đốc dịch vụ khách hàng",
    "related": "Customer Success, B2C Sales, Quản trị khách sạn",
    "tags": [
      "business",
      "hands-on",
      "income",
      "leadership",
      "people",
      "pressure",
      "sales"
    ],
    "url": "/nghe-nghiep/cham-soc-khach-hang",
    "fieldUrl": "/linh-vuc/ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang"
  },
  {
    "title": "Kế toán doanh nghiệp",
    "field": "Tài chính – Kế toán – Ngân hàng",
    "roles": "Kế toán nội bộ, kế toán tổng hợp, kế toán thuế, kế toán công nợ",
    "path": "Kế toán viên → Kế toán tổng hợp → Kế toán trưởng → Quản lý tài chính kế toán → Giám đốc tài chính",
    "related": "Kiểm toán, Thuế, Tài chính doanh nghiệp",
    "tags": [
      "data",
      "detail",
      "leadership",
      "logic",
      "office",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/ke-toan-doanh-nghiep",
    "fieldUrl": "/linh-vuc/tai-chinh-ke-toan-ngan-hang"
  },
  {
    "title": "Kiểm toán",
    "field": "Tài chính – Kế toán – Ngân hàng",
    "roles": "Trợ lý kiểm toán, kiểm toán viên, kiểm toán nội bộ",
    "path": "Trợ lý kiểm toán → Kiểm toán viên → Kiểm toán viên cấp cao → Trưởng nhóm kiểm toán → Giám đốc kiểm toán",
    "related": "Kế toán doanh nghiệp, Tài chính doanh nghiệp, Thuế",
    "tags": [
      "data",
      "detail",
      "logic",
      "office",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/kiem-toan",
    "fieldUrl": "/linh-vuc/tai-chinh-ke-toan-ngan-hang"
  },
  {
    "title": "Tài chính doanh nghiệp",
    "field": "Tài chính – Kế toán – Ngân hàng",
    "roles": "Chuyên viên tài chính, chuyên viên phân tích tài chính nội bộ, chuyên viên ngân sách",
    "path": "Chuyên viên tài chính → Chuyên viên tài chính cấp cao → Trưởng nhóm tài chính → Trưởng phòng tài chính → Giám đốc tài chính",
    "related": "Kế toán doanh nghiệp, Phân tích tài chính, Đầu tư tài chính",
    "tags": [
      "data",
      "detail",
      "logic",
      "office",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/tai-chinh-doanh-nghiep",
    "fieldUrl": "/linh-vuc/tai-chinh-ke-toan-ngan-hang"
  },
  {
    "title": "Phân tích tài chính",
    "field": "Tài chính – Kế toán – Ngân hàng",
    "roles": "Chuyên viên phân tích tài chính, chuyên viên phân tích đầu tư, chuyên viên định giá doanh nghiệp",
    "path": "Phân tích tài chính → Phân tích tài chính cấp cao → Trưởng nhóm phân tích tài chính → Quản lý phân tích tài chính → Giám đốc phân tích tài chính",
    "related": "Tài chính doanh nghiệp, Đầu tư tài chính, Chứng khoán",
    "tags": [
      "data",
      "detail",
      "leadership",
      "logic",
      "office",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/phan-tich-tai-chinh",
    "fieldUrl": "/linh-vuc/tai-chinh-ke-toan-ngan-hang"
  },
  {
    "title": "Thuế",
    "field": "Tài chính – Kế toán – Ngân hàng",
    "roles": "Chuyên viên thuế, chuyên viên tư vấn thuế, chuyên viên quyết toán thuế",
    "path": "Chuyên viên thuế → Chuyên viên thuế cấp cao → Trưởng nhóm thuế → Trưởng phòng thuế → Giám đốc tư vấn thuế",
    "related": "Kế toán doanh nghiệp, Kiểm toán",
    "tags": [
      "data",
      "detail",
      "logic",
      "office",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/thue",
    "fieldUrl": "/linh-vuc/tai-chinh-ke-toan-ngan-hang"
  },
  {
    "title": "Ngân hàng thương mại",
    "field": "Tài chính – Kế toán – Ngân hàng",
    "roles": "Giao dịch viên, chuyên viên tín dụng, chuyên viên quan hệ khách hàng",
    "path": "Giao dịch viên → Chuyên viên quan hệ khách hàng → Chuyên viên cấp cao → Trưởng phòng khách hàng → Giám đốc chi nhánh",
    "related": "Bảo hiểm, Chứng khoán, B2B Sales",
    "tags": [
      "data",
      "detail",
      "hands-on",
      "logic",
      "office",
      "people",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/ngan-hang-thuong-mai",
    "fieldUrl": "/linh-vuc/tai-chinh-ke-toan-ngan-hang"
  },
  {
    "title": "Chứng khoán",
    "field": "Tài chính – Kế toán – Ngân hàng",
    "roles": "Môi giới chứng khoán, chuyên viên phân tích chứng khoán, chuyên viên tư vấn đầu tư",
    "path": "Môi giới chứng khoán → Chuyên viên phân tích chứng khoán → Chuyên viên cấp cao → Trưởng phòng đầu tư → Giám đốc đầu tư",
    "related": "Đầu tư tài chính, Phân tích tài chính, Ngân hàng thương mại",
    "tags": [
      "data",
      "detail",
      "hands-on",
      "logic",
      "office",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/chung-khoan",
    "fieldUrl": "/linh-vuc/tai-chinh-ke-toan-ngan-hang"
  },
  {
    "title": "Đầu tư tài chính",
    "field": "Tài chính – Kế toán – Ngân hàng",
    "roles": "Chuyên viên đầu tư, chuyên viên quản lý danh mục đầu tư, chuyên viên phân tích đầu tư",
    "path": "Chuyên viên đầu tư → Chuyên viên đầu tư cấp cao → Trưởng nhóm đầu tư → Giám đốc đầu tư → Giám đốc quỹ",
    "related": "Phân tích tài chính, Chứng khoán, Tài chính doanh nghiệp",
    "tags": [
      "data",
      "detail",
      "leadership",
      "logic",
      "office",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/dau-tu-tai-chinh",
    "fieldUrl": "/linh-vuc/tai-chinh-ke-toan-ngan-hang"
  },
  {
    "title": "Bảo hiểm",
    "field": "Tài chính – Kế toán – Ngân hàng",
    "roles": "Chuyên viên bảo hiểm, chuyên viên tư vấn bảo hiểm, chuyên viên bồi thường",
    "path": "Chuyên viên bảo hiểm → Chuyên viên bảo hiểm cấp cao → Trưởng nhóm bảo hiểm → Trưởng phòng bảo hiểm → Giám đốc kinh doanh bảo hiểm",
    "related": "Ngân hàng thương mại, B2B Sales",
    "tags": [
      "data",
      "detail",
      "hands-on",
      "logic",
      "office",
      "people",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/bao-hiem",
    "fieldUrl": "/linh-vuc/tai-chinh-ke-toan-ngan-hang"
  },
  {
    "title": "Định phí bảo hiểm",
    "field": "Tài chính – Kế toán – Ngân hàng",
    "roles": "Chuyên viên định phí bảo hiểm, chuyên viên phân tích rủi ro bảo hiểm",
    "path": "Chuyên viên định phí → Chuyên viên định phí cấp cao → Trưởng nhóm định phí → Trưởng phòng định phí → Giám đốc định phí bảo hiểm",
    "related": "Bảo hiểm, Phân tích tài chính",
    "tags": [
      "data",
      "detail",
      "logic",
      "office",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/dinh-phi-bao-hiem",
    "fieldUrl": "/linh-vuc/tai-chinh-ke-toan-ngan-hang"
  },
  {
    "title": "Logistics",
    "field": "Logistics – Chuỗi cung ứng – Ngoại thương",
    "roles": "Nhân viên logistics, điều phối vận tải, điều phối giao nhận",
    "path": "Nhân viên logistics → Chuyên viên logistics → Trưởng nhóm logistics → Trưởng phòng logistics → Giám đốc logistics",
    "related": "Kho vận, Xuất nhập khẩu, Supply Chain",
    "tags": [
      "ai",
      "coordination",
      "data",
      "field",
      "office",
      "operation",
      "pressure",
      "process"
    ],
    "url": "/nghe-nghiep/logistics",
    "fieldUrl": "/linh-vuc/logistics-chuoi-cung-ung-ngoai-thuong"
  },
  {
    "title": "Supply Chain",
    "field": "Logistics – Chuỗi cung ứng – Ngoại thương",
    "roles": "Chuyên viên chuỗi cung ứng, chuyên viên lập kế hoạch cung ứng, chuyên viên điều phối chuỗi cung ứng",
    "path": "Chuyên viên chuỗi cung ứng → Chuyên viên cấp cao → Trưởng nhóm chuỗi cung ứng → Trưởng phòng chuỗi cung ứng → Giám đốc chuỗi cung ứng",
    "related": "Logistics, Procurement, Kế hoạch sản xuất",
    "tags": [
      "ai",
      "coordination",
      "data",
      "field",
      "office",
      "operation",
      "pressure",
      "process"
    ],
    "url": "/nghe-nghiep/supply-chain-quan-ly-chuoi-cung-ung",
    "fieldUrl": "/linh-vuc/logistics-chuoi-cung-ung-ngoai-thuong"
  },
  {
    "title": "Xuất nhập khẩu",
    "field": "Logistics – Chuỗi cung ứng – Ngoại thương",
    "roles": "Nhân viên chứng từ, nhân viên hiện trường, chuyên viên xuất nhập khẩu",
    "path": "Nhân viên xuất nhập khẩu → Chuyên viên xuất nhập khẩu → Chuyên viên cấp cao → Trưởng nhóm xuất nhập khẩu → Trưởng phòng xuất nhập khẩu",
    "related": "Logistics, Ngoại thương, Hải quan",
    "tags": [
      "coordination",
      "field",
      "office",
      "operation",
      "pressure",
      "process"
    ],
    "url": "/nghe-nghiep/xuat-nhap-khau",
    "fieldUrl": "/linh-vuc/logistics-chuoi-cung-ung-ngoai-thuong"
  },
  {
    "title": "Ngoại thương",
    "field": "Logistics – Chuỗi cung ứng – Ngoại thương",
    "roles": "Chuyên viên ngoại thương, chuyên viên hợp đồng quốc tế, chuyên viên thanh toán quốc tế",
    "path": "Chuyên viên ngoại thương → Chuyên viên cấp cao → Trưởng nhóm ngoại thương → Trưởng phòng ngoại thương → Giám đốc kinh doanh quốc tế",
    "related": "Xuất nhập khẩu, B2B Sales, Procurement",
    "tags": [
      "coordination",
      "field",
      "office",
      "operation",
      "people",
      "pressure",
      "process"
    ],
    "url": "/nghe-nghiep/ngoai-thuong",
    "fieldUrl": "/linh-vuc/logistics-chuoi-cung-ung-ngoai-thuong"
  },
  {
    "title": "Procurement",
    "field": "Logistics – Chuỗi cung ứng – Ngoại thương",
    "roles": "Nhân viên thu mua, chuyên viên procurement, chuyên viên quản lý nhà cung cấp",
    "path": "Nhân viên thu mua → Chuyên viên procurement → Chuyên viên cấp cao → Trưởng nhóm procurement → Trưởng phòng procurement",
    "related": "Supply Chain, Xuất nhập khẩu, QS – Quản lý khối lượng & chi phí xây dựng",
    "tags": [
      "ai",
      "coordination",
      "data",
      "field",
      "leadership",
      "office",
      "operation",
      "pressure",
      "process"
    ],
    "url": "/nghe-nghiep/procurement",
    "fieldUrl": "/linh-vuc/logistics-chuoi-cung-ung-ngoai-thuong"
  },
  {
    "title": "Kho vận",
    "field": "Logistics – Chuỗi cung ứng – Ngoại thương",
    "roles": "Thủ kho, điều phối kho, giám sát kho vận",
    "path": "Nhân viên kho vận → Giám sát kho vận → Trưởng nhóm kho vận → Quản lý kho vận → Giám đốc kho vận",
    "related": "Logistics, Supply Chain, Thương mại điện tử",
    "tags": [
      "ai",
      "coordination",
      "data",
      "field",
      "leadership",
      "office",
      "operation",
      "pressure",
      "process"
    ],
    "url": "/nghe-nghiep/kho-van",
    "fieldUrl": "/linh-vuc/logistics-chuoi-cung-ung-ngoai-thuong"
  },
  {
    "title": "Kế hoạch sản xuất",
    "field": "Logistics – Chuỗi cung ứng – Ngoại thương",
    "roles": "Chuyên viên kế hoạch sản xuất, điều phối sản xuất, chuyên viên lập kế hoạch vật tư",
    "path": "Chuyên viên kế hoạch sản xuất → Chuyên viên cấp cao → Trưởng nhóm kế hoạch sản xuất → Trưởng phòng kế hoạch sản xuất → Giám đốc kế hoạch vận hành",
    "related": "Supply Chain, Quản lý sản xuất, Kho vận",
    "tags": [
      "ai",
      "coordination",
      "data",
      "field",
      "hands-on",
      "leadership",
      "office",
      "operation",
      "pressure",
      "process"
    ],
    "url": "/nghe-nghiep/ke-hoach-san-xuat",
    "fieldUrl": "/linh-vuc/logistics-chuoi-cung-ung-ngoai-thuong"
  },
  {
    "title": "Hải quan",
    "field": "Logistics – Chuỗi cung ứng – Ngoại thương",
    "roles": "Nhân viên khai báo hải quan, chuyên viên thủ tục hải quan, chuyên viên thông quan",
    "path": "Nhân viên hải quan → Chuyên viên hải quan → Chuyên viên cấp cao → Trưởng nhóm hải quan → Trưởng phòng hải quan",
    "related": "Xuất nhập khẩu, Logistics",
    "tags": [
      "ai",
      "coordination",
      "data",
      "field",
      "office",
      "operation",
      "pressure",
      "process"
    ],
    "url": "/nghe-nghiep/hai-quan",
    "fieldUrl": "/linh-vuc/logistics-chuoi-cung-ung-ngoai-thuong"
  },
  {
    "title": "Tuyển dụng – Talent Acquisition",
    "field": "Nhân sự – Hành chính – Pháp lý doanh nghiệp",
    "roles": "Chuyên viên tuyển dụng, chuyên viên thu hút nhân tài, chuyên viên tuyển dụng công nghệ",
    "path": "Chuyên viên tuyển dụng → Chuyên viên tuyển dụng cấp cao → Trưởng nhóm tuyển dụng → Trưởng phòng tuyển dụng → Giám đốc tuyển dụng",
    "related": "Headhunter, HRBP, L&D – Đào tạo & phát triển",
    "tags": [
      "communication",
      "creative",
      "leadership",
      "office",
      "people",
      "process",
      "rules"
    ],
    "url": "/nghe-nghiep/tuyen-dung-talent-acquisition",
    "fieldUrl": "/linh-vuc/nhan-su-hanh-chinh-phap-ly-doanh-nghiep"
  },
  {
    "title": "Headhunter",
    "field": "Nhân sự – Hành chính – Pháp lý doanh nghiệp",
    "roles": "Chuyên viên săn đầu người, tư vấn tuyển dụng, chuyên viên tuyển dụng cấp cao",
    "path": "Tư vấn tuyển dụng → Tư vấn tuyển dụng cấp cao → Trưởng nhóm headhunt → Quản lý headhunt → Giám đốc headhunt",
    "related": "Tuyển dụng – Talent Acquisition, B2B Sales, Business Development",
    "tags": [
      "communication",
      "leadership",
      "office",
      "people",
      "process",
      "rules"
    ],
    "url": "/nghe-nghiep/headhunter",
    "fieldUrl": "/linh-vuc/nhan-su-hanh-chinh-phap-ly-doanh-nghiep"
  },
  {
    "title": "C&B – Lương thưởng & phúc lợi",
    "field": "Nhân sự – Hành chính – Pháp lý doanh nghiệp",
    "roles": "Chuyên viên C&B, chuyên viên tính lương, chuyên viên chính sách phúc lợi",
    "path": "Chuyên viên C&B → Chuyên viên C&B cấp cao → Trưởng nhóm C&B → Trưởng phòng C&B → Giám đốc nhân sự",
    "related": "HRBP, Kế toán doanh nghiệp",
    "tags": [
      "communication",
      "leadership",
      "office",
      "people",
      "process",
      "rules"
    ],
    "url": "/nghe-nghiep/cb-luong-thuong-phuc-loi",
    "fieldUrl": "/linh-vuc/nhan-su-hanh-chinh-phap-ly-doanh-nghiep"
  },
  {
    "title": "L&D – Đào tạo & phát triển",
    "field": "Nhân sự – Hành chính – Pháp lý doanh nghiệp",
    "roles": "Chuyên viên đào tạo, chuyên viên phát triển năng lực, chuyên viên đào tạo nội bộ",
    "path": "Chuyên viên đào tạo → Chuyên viên đào tạo cấp cao → Trưởng nhóm đào tạo → Trưởng phòng đào tạo → Giám đốc đào tạo nội bộ",
    "related": "Tuyển dụng – Talent Acquisition, HRBP, Đào tạo doanh nghiệp",
    "tags": [
      "communication",
      "leadership",
      "office",
      "people",
      "process",
      "rules"
    ],
    "url": "/nghe-nghiep/ld-dao-tao-phat-trien",
    "fieldUrl": "/linh-vuc/nhan-su-hanh-chinh-phap-ly-doanh-nghiep"
  },
  {
    "title": "HRBP",
    "field": "Nhân sự – Hành chính – Pháp lý doanh nghiệp",
    "roles": "Chuyên viên HRBP, HRBP khối, HRBP nhà máy",
    "path": "HRBP → HRBP cấp cao → HRBP Manager → Giám đốc nhân sự khối → Giám đốc nhân sự",
    "related": "HRBP, Tuyển dụng – Talent Acquisition, C&B – Lương thưởng & phúc lợi",
    "tags": [
      "communication",
      "leadership",
      "office",
      "people",
      "process",
      "rules"
    ],
    "url": "/nghe-nghiep/hrbp",
    "fieldUrl": "/linh-vuc/nhan-su-hanh-chinh-phap-ly-doanh-nghiep"
  },
  {
    "title": "Hành chính văn phòng",
    "field": "Nhân sự – Hành chính – Pháp lý doanh nghiệp",
    "roles": "Nhân viên hành chính, quản trị văn phòng, điều phối hành chính",
    "path": "Nhân viên hành chính → Chuyên viên hành chính → Trưởng nhóm hành chính → Trưởng phòng hành chính → Giám đốc hành chính",
    "related": "Quản lý & vận hành bất động sản, HRBP",
    "tags": [
      "communication",
      "hands-on",
      "leadership",
      "office",
      "people",
      "process",
      "rules"
    ],
    "url": "/nghe-nghiep/hanh-chinh-van-phong",
    "fieldUrl": "/linh-vuc/nhan-su-hanh-chinh-phap-ly-doanh-nghiep"
  },
  {
    "title": "Pháp chế doanh nghiệp",
    "field": "Nhân sự – Hành chính – Pháp lý doanh nghiệp",
    "roles": "Chuyên viên pháp chế, chuyên viên hợp đồng, chuyên viên pháp lý nội bộ",
    "path": "Chuyên viên pháp chế → Chuyên viên pháp chế cấp cao → Trưởng nhóm pháp chế → Trưởng phòng pháp chế → Giám đốc pháp lý",
    "related": "Compliance – Kiểm soát tuân thủ, Đầu tư & phát triển dự án bất động sản",
    "tags": [
      "communication",
      "office",
      "people",
      "process",
      "rules"
    ],
    "url": "/nghe-nghiep/phap-che-doanh-nghiep",
    "fieldUrl": "/linh-vuc/nhan-su-hanh-chinh-phap-ly-doanh-nghiep"
  },
  {
    "title": "Compliance – Kiểm soát tuân thủ",
    "field": "Nhân sự – Hành chính – Pháp lý doanh nghiệp",
    "roles": "Chuyên viên kiểm soát tuân thủ, chuyên viên quản trị tuân thủ, chuyên viên kiểm soát nội bộ",
    "path": "Chuyên viên compliance → Chuyên viên compliance cấp cao → Trưởng nhóm compliance → Trưởng phòng compliance → Giám đốc kiểm soát tuân thủ",
    "related": "Pháp chế doanh nghiệp, Kiểm toán, Ngân hàng thương mại",
    "tags": [
      "communication",
      "hands-on",
      "office",
      "people",
      "process",
      "rules"
    ],
    "url": "/nghe-nghiep/compliance-kiem-soat-tuan-thu",
    "fieldUrl": "/linh-vuc/nhan-su-hanh-chinh-phap-ly-doanh-nghiep"
  },
  {
    "title": "Kỹ sư cơ khí",
    "field": "Cơ khí – Chế tạo – Sản xuất công nghiệp",
    "roles": "Kỹ sư thiết kế cơ khí, kỹ sư bảo trì cơ khí, kỹ sư chế tạo",
    "path": "Kỹ sư cơ khí → Kỹ sư cơ khí cấp cao → Trưởng nhóm kỹ thuật cơ khí → Trưởng phòng kỹ thuật cơ khí → Giám đốc kỹ thuật",
    "related": "Kỹ thuật chế tạo máy, Bảo trì công nghiệp, Kỹ thuật ô tô",
    "tags": [
      "creative",
      "factory",
      "hands-on",
      "machine",
      "process",
      "technical"
    ],
    "url": "/nghe-nghiep/ky-su-co-khi",
    "fieldUrl": "/linh-vuc/co-khi-che-tao-san-xuat-cong-nghiep"
  },
  {
    "title": "Thiết kế cơ khí",
    "field": "Cơ khí – Chế tạo – Sản xuất công nghiệp",
    "roles": "Kỹ sư thiết kế máy, kỹ sư thiết kế khuôn mẫu, kỹ sư CAD CAM",
    "path": "Kỹ sư thiết kế cơ khí → Kỹ sư thiết kế cấp cao → Chủ trì thiết kế cơ khí → Trưởng nhóm thiết kế cơ khí → Trưởng phòng thiết kế cơ khí",
    "related": "Kỹ sư cơ khí, Kỹ thuật chế tạo máy",
    "tags": [
      "creative",
      "factory",
      "hands-on",
      "machine",
      "process",
      "technical"
    ],
    "url": "/nghe-nghiep/thiet-ke-co-khi",
    "fieldUrl": "/linh-vuc/co-khi-che-tao-san-xuat-cong-nghiep"
  },
  {
    "title": "Gia công CNC",
    "field": "Cơ khí – Chế tạo – Sản xuất công nghiệp",
    "roles": "Lập trình CNC, vận hành CNC, kỹ thuật CNC",
    "path": "Kỹ thuật viên CNC → Chuyên viên CNC → Trưởng nhóm CNC → Quản đốc xưởng CNC → Giám đốc sản xuất cơ khí",
    "related": "Kỹ thuật chế tạo máy, Kỹ sư cơ khí",
    "tags": [
      "ai",
      "factory",
      "hands-on",
      "machine",
      "process",
      "technical"
    ],
    "url": "/nghe-nghiep/gia-cong-cnc",
    "fieldUrl": "/linh-vuc/co-khi-che-tao-san-xuat-cong-nghiep"
  },
  {
    "title": "Kỹ thuật chế tạo máy",
    "field": "Cơ khí – Chế tạo – Sản xuất công nghiệp",
    "roles": "Kỹ sư chế tạo máy, kỹ sư dây chuyền sản xuất, kỹ sư máy công nghiệp",
    "path": "Kỹ sư chế tạo máy → Kỹ sư cấp cao → Trưởng nhóm chế tạo → Trưởng phòng chế tạo → Giám đốc sản xuất",
    "related": "Kỹ sư cơ khí, Quản lý sản xuất",
    "tags": [
      "factory",
      "hands-on",
      "leadership",
      "machine",
      "process",
      "technical"
    ],
    "url": "/nghe-nghiep/ky-thuat-che-tao-may",
    "fieldUrl": "/linh-vuc/co-khi-che-tao-san-xuat-cong-nghiep"
  },
  {
    "title": "QAQC nhà máy",
    "field": "Cơ khí – Chế tạo – Sản xuất công nghiệp",
    "roles": "Kỹ sư QAQC nhà máy, kỹ sư kiểm soát chất lượng, kỹ sư chất lượng sản xuất",
    "path": "QAQC nhà máy → QAQC cấp cao → Trưởng nhóm QAQC → Quản lý chất lượng nhà máy → Giám đốc chất lượng",
    "related": "Quản lý sản xuất, HSE công trình, Kế hoạch sản xuất",
    "tags": [
      "factory",
      "hands-on",
      "leadership",
      "machine",
      "process",
      "technical"
    ],
    "url": "/nghe-nghiep/qaqc-nha-may",
    "fieldUrl": "/linh-vuc/co-khi-che-tao-san-xuat-cong-nghiep"
  },
  {
    "title": "Quản lý sản xuất",
    "field": "Cơ khí – Chế tạo – Sản xuất công nghiệp",
    "roles": "Giám sát sản xuất, quản đốc phân xưởng, điều phối sản xuất",
    "path": "Giám sát sản xuất → Quản đốc phân xưởng → Trưởng phòng sản xuất → Giám đốc sản xuất → Giám đốc nhà máy",
    "related": "Kế hoạch sản xuất, Supply Chain, QAQC nhà máy",
    "tags": [
      "ai",
      "data",
      "factory",
      "field",
      "hands-on",
      "leadership",
      "machine",
      "process",
      "technical"
    ],
    "url": "/nghe-nghiep/quan-ly-san-xuat",
    "fieldUrl": "/linh-vuc/co-khi-che-tao-san-xuat-cong-nghiep"
  },
  {
    "title": "Bảo trì công nghiệp",
    "field": "Cơ khí – Chế tạo – Sản xuất công nghiệp",
    "roles": "Kỹ sư bảo trì, kỹ thuật viên bảo trì, kỹ sư bảo trì thiết bị",
    "path": "Kỹ sư bảo trì → Kỹ sư bảo trì cấp cao → Trưởng nhóm bảo trì → Trưởng phòng bảo trì → Giám đốc bảo trì",
    "related": "Kỹ sư cơ khí, Kỹ thuật chế tạo máy",
    "tags": [
      "factory",
      "hands-on",
      "machine",
      "process",
      "technical"
    ],
    "url": "/nghe-nghiep/bao-tri-cong-nghiep",
    "fieldUrl": "/linh-vuc/co-khi-che-tao-san-xuat-cong-nghiep"
  },
  {
    "title": "Lean Manufacturing",
    "field": "Cơ khí – Chế tạo – Sản xuất công nghiệp",
    "roles": "Chuyên viên Lean, chuyên viên cải tiến sản xuất, chuyên viên tối ưu vận hành",
    "path": "Chuyên viên Lean → Chuyên viên Lean cấp cao → Trưởng nhóm cải tiến → Trưởng phòng cải tiến sản xuất → Giám đốc vận hành cải tiến",
    "related": "Quản lý sản xuất, Supply Chain, Kế hoạch sản xuất",
    "tags": [
      "ai",
      "data",
      "factory",
      "hands-on",
      "leadership",
      "machine",
      "process",
      "technical"
    ],
    "url": "/nghe-nghiep/cai-tien-san-xuat",
    "fieldUrl": "/linh-vuc/co-khi-che-tao-san-xuat-cong-nghiep"
  },
  {
    "title": "Kỹ thuật ô tô",
    "field": "Cơ khí – Chế tạo – Sản xuất công nghiệp",
    "roles": "Kỹ thuật viên ô tô, kỹ sư dịch vụ ô tô, kỹ sư chẩn đoán ô tô",
    "path": "Kỹ thuật viên ô tô → Kỹ sư ô tô → Kỹ sư ô tô cấp cao → Quản đốc dịch vụ → Giám đốc kỹ thuật ô tô",
    "related": "Kỹ sư cơ khí, Kỹ thuật xe điện",
    "tags": [
      "factory",
      "hands-on",
      "machine",
      "people",
      "process",
      "technical"
    ],
    "url": "/nghe-nghiep/ky-thuat-o-to",
    "fieldUrl": "/linh-vuc/co-khi-che-tao-san-xuat-cong-nghiep"
  },
  {
    "title": "Kỹ thuật xe điện",
    "field": "Cơ khí – Chế tạo – Sản xuất công nghiệp",
    "roles": "Kỹ sư xe điện, kỹ sư hệ thống pin, kỹ sư hệ thống truyền động điện",
    "path": "Kỹ sư xe điện → Kỹ sư xe điện cấp cao → Trưởng nhóm kỹ thuật xe điện → Trưởng phòng kỹ thuật xe điện → Giám đốc kỹ thuật xe điện",
    "related": "Kỹ thuật ô tô, Kỹ sư điện",
    "tags": [
      "factory",
      "hands-on",
      "machine",
      "process",
      "technical"
    ],
    "url": "/nghe-nghiep/ky-thuat-xe-dien",
    "fieldUrl": "/linh-vuc/co-khi-che-tao-san-xuat-cong-nghiep"
  },
  {
    "title": "Kỹ sư điện",
    "field": "Điện – Điện tử – Bán dẫn – Tự động hóa",
    "roles": "Kỹ sư điện công nghiệp, kỹ sư điện hệ thống, kỹ sư điện vận hành",
    "path": "Kỹ sư điện → Kỹ sư điện cấp cao → Trưởng nhóm kỹ thuật điện → Trưởng phòng kỹ thuật điện → Giám đốc kỹ thuật điện",
    "related": "Kỹ sư cơ điện công trình, Tự động hóa công nghiệp, Kỹ thuật nhiệt lạnh",
    "tags": [
      "factory",
      "hands-on",
      "logic",
      "machine",
      "technical"
    ],
    "url": "/nghe-nghiep/ky-su-dien",
    "fieldUrl": "/linh-vuc/dien-dien-tu-ban-dan-tu-dong-hoa"
  },
  {
    "title": "Kỹ sư điện tử",
    "field": "Điện – Điện tử – Bán dẫn – Tự động hóa",
    "roles": "Kỹ sư điện tử phần cứng, kỹ sư mạch điện tử, kỹ sư thiết bị điện tử",
    "path": "Kỹ sư điện tử → Kỹ sư điện tử cấp cao → Trưởng nhóm điện tử → Trưởng phòng kỹ thuật điện tử → Giám đốc kỹ thuật điện tử",
    "related": "Kỹ thuật nhúng, Thiết kế vi mạch, Kỹ thuật bán dẫn",
    "tags": [
      "creative",
      "factory",
      "hands-on",
      "logic",
      "machine",
      "technical"
    ],
    "url": "/nghe-nghiep/ky-su-dien-tu",
    "fieldUrl": "/linh-vuc/dien-dien-tu-ban-dan-tu-dong-hoa"
  },
  {
    "title": "Tự động hóa công nghiệp",
    "field": "Điện – Điện tử – Bán dẫn – Tự động hóa",
    "roles": "Kỹ sư tự động hóa, kỹ sư SCADA, kỹ sư tích hợp hệ thống",
    "path": "Kỹ sư tự động hóa → Kỹ sư tự động hóa cấp cao → Trưởng nhóm tự động hóa → Trưởng phòng tự động hóa → Giám đốc tự động hóa",
    "related": "PLC Engineer, Robot công nghiệp, Kỹ sư cơ điện công trình",
    "tags": [
      "factory",
      "hands-on",
      "logic",
      "machine",
      "technical"
    ],
    "url": "/nghe-nghiep/tu-dong-hoa-cong-nghiep",
    "fieldUrl": "/linh-vuc/dien-dien-tu-ban-dan-tu-dong-hoa"
  },
  {
    "title": "PLC Engineer",
    "field": "Điện – Điện tử – Bán dẫn – Tự động hóa",
    "roles": "Kỹ sư PLC, kỹ sư lập trình PLC, kỹ sư điều khiển tự động",
    "path": "Kỹ sư PLC → Kỹ sư PLC cấp cao → Trưởng nhóm PLC → Quản lý hệ thống điều khiển → Giám đốc kỹ thuật tự động hóa",
    "related": "Tự động hóa công nghiệp, Robot công nghiệp",
    "tags": [
      "ai",
      "factory",
      "hands-on",
      "leadership",
      "logic",
      "machine",
      "technical"
    ],
    "url": "/nghe-nghiep/plc-engineer",
    "fieldUrl": "/linh-vuc/dien-dien-tu-ban-dan-tu-dong-hoa"
  },
  {
    "title": "Robot công nghiệp",
    "field": "Điện – Điện tử – Bán dẫn – Tự động hóa",
    "roles": "Kỹ sư robot, kỹ sư tích hợp robot, kỹ sư vận hành robot",
    "path": "Kỹ sư robot → Kỹ sư robot cấp cao → Trưởng nhóm robot → Trưởng phòng robot công nghiệp → Giám đốc tự động hóa robot",
    "related": "Tự động hóa công nghiệp, PLC Engineer",
    "tags": [
      "factory",
      "hands-on",
      "logic",
      "machine",
      "technical"
    ],
    "url": "/nghe-nghiep/robot-cong-nghiep",
    "fieldUrl": "/linh-vuc/dien-dien-tu-ban-dan-tu-dong-hoa"
  },
  {
    "title": "Thiết kế vi mạch",
    "field": "Điện – Điện tử – Bán dẫn – Tự động hóa",
    "roles": "Kỹ sư thiết kế IC, kỹ sư verification, kỹ sư physical design",
    "path": "Kỹ sư thiết kế vi mạch → Kỹ sư cấp cao → Trưởng nhóm thiết kế vi mạch → Trưởng phòng thiết kế chip → Giám đốc thiết kế vi mạch",
    "related": "Kỹ thuật bán dẫn, Kỹ thuật nhúng",
    "tags": [
      "creative",
      "factory",
      "hands-on",
      "logic",
      "machine",
      "technical"
    ],
    "url": "/nghe-nghiep/thiet-ke-vi-mach",
    "fieldUrl": "/linh-vuc/dien-dien-tu-ban-dan-tu-dong-hoa"
  },
  {
    "title": "Kỹ thuật bán dẫn",
    "field": "Điện – Điện tử – Bán dẫn – Tự động hóa",
    "roles": "Kỹ sư bán dẫn, kỹ sư quy trình bán dẫn, kỹ sư kiểm thử chip",
    "path": "Kỹ sư bán dẫn → Kỹ sư bán dẫn cấp cao → Trưởng nhóm bán dẫn → Trưởng phòng kỹ thuật bán dẫn → Giám đốc kỹ thuật bán dẫn",
    "related": "Thiết kế vi mạch, Kỹ sư điện tử",
    "tags": [
      "creative",
      "factory",
      "hands-on",
      "logic",
      "machine",
      "technical"
    ],
    "url": "/nghe-nghiep/ky-thuat-ban-dan",
    "fieldUrl": "/linh-vuc/dien-dien-tu-ban-dan-tu-dong-hoa"
  },
  {
    "title": "Kỹ thuật nhúng",
    "field": "Điện – Điện tử – Bán dẫn – Tự động hóa",
    "roles": "Kỹ sư firmware, kỹ sư hệ thống nhúng, kỹ sư vi điều khiển",
    "path": "Kỹ sư nhúng → Kỹ sư nhúng cấp cao → Trưởng nhóm nhúng → Trưởng phòng hệ thống nhúng → Giám đốc kỹ thuật nhúng",
    "related": "Kỹ sư điện tử, Thiết kế vi mạch",
    "tags": [
      "creative",
      "factory",
      "hands-on",
      "logic",
      "machine",
      "technical"
    ],
    "url": "/nghe-nghiep/ky-thuat-nhung",
    "fieldUrl": "/linh-vuc/dien-dien-tu-ban-dan-tu-dong-hoa"
  },
  {
    "title": "Viễn thông",
    "field": "Điện – Điện tử – Bán dẫn – Tự động hóa",
    "roles": "Kỹ sư viễn thông, kỹ sư truyền dẫn, kỹ sư mạng viễn thông",
    "path": "Kỹ sư viễn thông → Kỹ sư viễn thông cấp cao → Trưởng nhóm viễn thông → Trưởng phòng viễn thông → Giám đốc hạ tầng viễn thông",
    "related": "Quản trị hệ thống & hạ tầng IT, Kỹ sư điện tử",
    "tags": [
      "factory",
      "hands-on",
      "logic",
      "machine",
      "technical"
    ],
    "url": "/nghe-nghiep/vien-thong",
    "fieldUrl": "/linh-vuc/dien-dien-tu-ban-dan-tu-dong-hoa"
  },
  {
    "title": "Kỹ thuật nhiệt lạnh",
    "field": "Điện – Điện tử – Bán dẫn – Tự động hóa",
    "roles": "Kỹ sư HVAC, Kỹ sư hệ thống lạnh, Kỹ sư cơ điện lạnh",
    "path": "Kỹ sư nhiệt lạnh (HVAC Engineer) → Kỹ sư nhiệt lạnh cấp cao (Senior HVAC Engineer) → Trưởng nhóm HVAC → Quản lý HVAC dự án → Trưởng phòng cơ điện lạnh",
    "related": "Kỹ sư cơ điện công trình, Kỹ sư điện, Tự động hóa công nghiệp",
    "tags": [
      "factory",
      "hands-on",
      "leadership",
      "logic",
      "machine",
      "technical"
    ],
    "url": "/nghe-nghiep/ky-thuat-nhiet-lanh",
    "fieldUrl": "/linh-vuc/dien-dien-tu-ban-dan-tu-dong-hoa"
  },
  {
    "title": "Bác sĩ",
    "field": "Y tế – Dược – Chăm sóc sức khỏe",
    "roles": "Bác sĩ nội trú, bác sĩ điều trị, bác sĩ chuyên khoa",
    "path": "Bác sĩ → Bác sĩ chuyên khoa → Bác sĩ chuyên khoa cấp cao → Trưởng khoa → Giám đốc chuyên môn bệnh viện",
    "related": "Y tế công cộng, Dinh dưỡng",
    "tags": [
      "care",
      "detail",
      "people",
      "pressure",
      "stable"
    ],
    "url": "/nghe-nghiep/bac-si",
    "fieldUrl": "/linh-vuc/y-te-duoc-cham-soc-suc-khoe"
  },
  {
    "title": "Điều dưỡng",
    "field": "Y tế – Dược – Chăm sóc sức khỏe",
    "roles": "Điều dưỡng viên, điều dưỡng hành chính, điều dưỡng hồi sức",
    "path": "Điều dưỡng viên → Điều dưỡng cấp cao → Điều dưỡng trưởng → Trưởng phòng điều dưỡng → Giám đốc điều dưỡng",
    "related": "Chăm sóc người cao tuổi, Y tế công cộng",
    "tags": [
      "care",
      "detail",
      "hands-on",
      "people",
      "pressure",
      "stable"
    ],
    "url": "/nghe-nghiep/dieu-duong",
    "fieldUrl": "/linh-vuc/y-te-duoc-cham-soc-suc-khoe"
  },
  {
    "title": "Dược sĩ",
    "field": "Y tế – Dược – Chăm sóc sức khỏe",
    "roles": "Dược sĩ nhà thuốc, dược sĩ bệnh viện, dược sĩ lâm sàng",
    "path": "Dược sĩ → Dược sĩ cấp cao → Quản lý nhà thuốc → Trưởng khoa dược → Giám đốc dược",
    "related": "Trình dược viên, Công nghệ thực phẩm",
    "tags": [
      "care",
      "creative",
      "detail",
      "leadership",
      "people",
      "pressure",
      "stable"
    ],
    "url": "/nghe-nghiep/duoc-si",
    "fieldUrl": "/linh-vuc/y-te-duoc-cham-soc-suc-khoe"
  },
  {
    "title": "Trình dược viên",
    "field": "Y tế – Dược – Chăm sóc sức khỏe",
    "roles": "Trình dược viên ETC, trình dược viên OTC, chuyên viên sản phẩm dược",
    "path": "Trình dược viên → Trình dược viên cấp cao → Trưởng nhóm kinh doanh dược → Quản lý vùng → Giám đốc kinh doanh dược",
    "related": "Dược sĩ, B2B Sales",
    "tags": [
      "care",
      "detail",
      "leadership",
      "people",
      "pressure",
      "stable"
    ],
    "url": "/nghe-nghiep/trinh-duoc-vien",
    "fieldUrl": "/linh-vuc/y-te-duoc-cham-soc-suc-khoe"
  },
  {
    "title": "Kỹ thuật xét nghiệm",
    "field": "Y tế – Dược – Chăm sóc sức khỏe",
    "roles": "Kỹ thuật viên xét nghiệm, kỹ thuật viên sinh hóa, kỹ thuật viên huyết học",
    "path": "Kỹ thuật viên xét nghiệm → Kỹ thuật viên cấp cao → Trưởng nhóm xét nghiệm → Trưởng khoa xét nghiệm → Giám đốc kỹ thuật xét nghiệm",
    "related": "Y tế công cộng",
    "tags": [
      "care",
      "detail",
      "hands-on",
      "people",
      "pressure",
      "stable"
    ],
    "url": "/nghe-nghiep/ky-thuat-xet-nghiem",
    "fieldUrl": "/linh-vuc/y-te-duoc-cham-soc-suc-khoe"
  },
  {
    "title": "Kỹ thuật chẩn đoán hình ảnh",
    "field": "Y tế – Dược – Chăm sóc sức khỏe",
    "roles": "Kỹ thuật viên X-quang, kỹ thuật viên MRI, kỹ thuật viên CT",
    "path": "Kỹ thuật viên chẩn đoán hình ảnh → Kỹ thuật viên cấp cao → Trưởng nhóm chẩn đoán hình ảnh → Trưởng khoa chẩn đoán hình ảnh → Giám đốc kỹ thuật hình ảnh",
    "related": "Y tế công cộng",
    "tags": [
      "care",
      "detail",
      "hands-on",
      "people",
      "pressure",
      "stable"
    ],
    "url": "/nghe-nghiep/ky-thuat-chan-doan-hinh-anh",
    "fieldUrl": "/linh-vuc/y-te-duoc-cham-soc-suc-khoe"
  },
  {
    "title": "Vật lý trị liệu",
    "field": "Y tế – Dược – Chăm sóc sức khỏe",
    "roles": "Kỹ thuật viên vật lý trị liệu, chuyên viên phục hồi chức năng",
    "path": "Kỹ thuật viên vật lý trị liệu → Chuyên viên vật lý trị liệu cấp cao → Trưởng nhóm phục hồi chức năng → Trưởng khoa phục hồi chức năng → Giám đốc phục hồi chức năng",
    "related": "Điều dưỡng, Chăm sóc người cao tuổi",
    "tags": [
      "care",
      "detail",
      "hands-on",
      "people",
      "pressure",
      "stable"
    ],
    "url": "/nghe-nghiep/vat-ly-tri-lieu",
    "fieldUrl": "/linh-vuc/y-te-duoc-cham-soc-suc-khoe"
  },
  {
    "title": "Dinh dưỡng",
    "field": "Y tế – Dược – Chăm sóc sức khỏe",
    "roles": "Chuyên viên dinh dưỡng, chuyên viên tư vấn dinh dưỡng, chuyên viên dinh dưỡng lâm sàng",
    "path": "Chuyên viên dinh dưỡng → Chuyên viên cấp cao → Trưởng nhóm dinh dưỡng → Trưởng khoa dinh dưỡng → Giám đốc dinh dưỡng",
    "related": "Y tế công cộng, Công nghệ thực phẩm",
    "tags": [
      "care",
      "creative",
      "detail",
      "people",
      "pressure",
      "stable"
    ],
    "url": "/nghe-nghiep/dinh-duong",
    "fieldUrl": "/linh-vuc/y-te-duoc-cham-soc-suc-khoe"
  },
  {
    "title": "Y tế công cộng",
    "field": "Y tế – Dược – Chăm sóc sức khỏe",
    "roles": "Chuyên viên y tế cộng đồng, chuyên viên dịch tễ, chuyên viên sức khỏe cộng đồng",
    "path": "Chuyên viên y tế công cộng → Chuyên viên cấp cao → Trưởng nhóm y tế công cộng → Trưởng phòng y tế công cộng → Giám đốc y tế cộng đồng",
    "related": "Dinh dưỡng, Điều dưỡng",
    "tags": [
      "care",
      "detail",
      "people",
      "pressure",
      "stable"
    ],
    "url": "/nghe-nghiep/y-te-cong-cong",
    "fieldUrl": "/linh-vuc/y-te-duoc-cham-soc-suc-khoe"
  },
  {
    "title": "Chăm sóc người cao tuổi",
    "field": "Y tế – Dược – Chăm sóc sức khỏe",
    "roles": "Nhân viên chăm sóc người cao tuổi, điều phối chăm sóc người cao tuổi",
    "path": "Nhân viên chăm sóc → Chuyên viên chăm sóc cấp cao → Trưởng nhóm chăm sóc → Quản lý trung tâm chăm sóc → Giám đốc vận hành chăm sóc người cao tuổi",
    "related": "Điều dưỡng, Vật lý trị liệu",
    "tags": [
      "care",
      "detail",
      "hands-on",
      "leadership",
      "people",
      "pressure",
      "stable"
    ],
    "url": "/nghe-nghiep/cham-soc-nguoi-cao-tuoi",
    "fieldUrl": "/linh-vuc/y-te-duoc-cham-soc-suc-khoe"
  },
  {
    "title": "Nha khoa",
    "field": "Y tế – Dược – Chăm sóc sức khỏe",
    "roles": "Bác sĩ nha khoa, phụ tá nha khoa, chuyên viên chỉnh nha",
    "path": "Bác sĩ nha khoa → Bác sĩ nha khoa cấp cao → Trưởng nhóm nha khoa → Giám đốc chuyên môn nha khoa → Giám đốc phòng khám nha khoa",
    "related": "Dinh dưỡng",
    "tags": [
      "care",
      "detail",
      "people",
      "pressure",
      "stable"
    ],
    "url": "/nghe-nghiep/nha-khoa",
    "fieldUrl": "/linh-vuc/y-te-duoc-cham-soc-suc-khoe"
  },
  {
    "title": "Giáo viên mầm non",
    "field": "Giáo dục – Đào tạo",
    "roles": "Giáo viên lớp mầm non, giáo viên chăm sóc trẻ nhỏ",
    "path": "Giáo viên mầm non → Giáo viên mầm non cấp cao → Tổ trưởng chuyên môn → Phó hiệu trưởng → Hiệu trưởng",
    "related": "Giáo dục đặc biệt",
    "tags": [
      "communication",
      "data",
      "people",
      "stable",
      "teaching"
    ],
    "url": "/nghe-nghiep/giao-vien-mam-non",
    "fieldUrl": "/linh-vuc/giao-duc-dao-tao"
  },
  {
    "title": "Giáo viên phổ thông",
    "field": "Giáo dục – Đào tạo",
    "roles": "Giáo viên tiểu học, giáo viên THCS, giáo viên THPT",
    "path": "Giáo viên phổ thông → Giáo viên cấp cao → Tổ trưởng chuyên môn → Phó hiệu trưởng → Hiệu trưởng",
    "related": "Giảng dạy tiếng Anh, Giáo dục đặc biệt",
    "tags": [
      "communication",
      "data",
      "people",
      "stable",
      "teaching"
    ],
    "url": "/nghe-nghiep/giao-vien-pho-thong",
    "fieldUrl": "/linh-vuc/giao-duc-dao-tao"
  },
  {
    "title": "Giảng viên",
    "field": "Giáo dục – Đào tạo",
    "roles": "Giảng viên đại học, giảng viên cao đẳng, giảng viên học viện",
    "path": "Giảng viên → Giảng viên chính → Trưởng bộ môn → Trưởng khoa → Phó hiệu trưởng/Hiệu trưởng",
    "related": "Đào tạo doanh nghiệp, Instructional Design",
    "tags": [
      "communication",
      "people",
      "stable",
      "teaching"
    ],
    "url": "/nghe-nghiep/giang-vien",
    "fieldUrl": "/linh-vuc/giao-duc-dao-tao"
  },
  {
    "title": "Giáo dục đặc biệt",
    "field": "Giáo dục – Đào tạo",
    "roles": "Giáo viên trẻ tự kỷ, giáo viên can thiệp sớm, giáo viên hỗ trợ đặc biệt",
    "path": "Giáo viên giáo dục đặc biệt → Giáo viên cấp cao → Trưởng nhóm chuyên môn → Quản lý trung tâm hỗ trợ → Giám đốc chuyên môn giáo dục đặc biệt",
    "related": "Giáo viên mầm non, Giáo viên phổ thông",
    "tags": [
      "communication",
      "data",
      "leadership",
      "people",
      "stable",
      "teaching"
    ],
    "url": "/nghe-nghiep/giao-duc-dac-biet",
    "fieldUrl": "/linh-vuc/giao-duc-dao-tao"
  },
  {
    "title": "Giảng dạy tiếng Anh",
    "field": "Giáo dục – Đào tạo",
    "roles": "Giáo viên tiếng Anh, trợ giảng tiếng Anh, giáo viên IELTS",
    "path": "Giáo viên tiếng Anh → Giáo viên tiếng Anh cấp cao → Trưởng nhóm học thuật → Quản lý học thuật → Giám đốc học thuật",
    "related": "Biên phiên dịch, Giáo viên phổ thông",
    "tags": [
      "communication",
      "data",
      "leadership",
      "people",
      "stable",
      "teaching"
    ],
    "url": "/nghe-nghiep/giang-day-tieng-anh",
    "fieldUrl": "/linh-vuc/giao-duc-dao-tao"
  },
  {
    "title": "Biên phiên dịch",
    "field": "Giáo dục – Đào tạo",
    "roles": "Biên dịch viên, phiên dịch viên, biên dịch chuyên ngành",
    "path": "Biên phiên dịch → Biên phiên dịch cấp cao → Trưởng nhóm biên phiên dịch → Quản lý ngôn ngữ → Giám đốc dịch thuật",
    "related": "Giảng dạy tiếng Anh",
    "tags": [
      "communication",
      "data",
      "leadership",
      "people",
      "stable",
      "teaching"
    ],
    "url": "/nghe-nghiep/bien-phien-dich",
    "fieldUrl": "/linh-vuc/giao-duc-dao-tao"
  },
  {
    "title": "Đào tạo doanh nghiệp",
    "field": "Giáo dục – Đào tạo",
    "roles": "Chuyên viên đào tạo nội bộ, giảng viên doanh nghiệp, chuyên viên phát triển năng lực",
    "path": "Chuyên viên đào tạo doanh nghiệp → Chuyên viên cấp cao → Trưởng nhóm đào tạo → Trưởng phòng đào tạo → Giám đốc đào tạo",
    "related": "L&D – Đào tạo & phát triển, Giảng viên",
    "tags": [
      "communication",
      "people",
      "stable",
      "teaching"
    ],
    "url": "/nghe-nghiep/dao-tao-doanh-nghiep",
    "fieldUrl": "/linh-vuc/giao-duc-dao-tao"
  },
  {
    "title": "Instructional Design",
    "field": "Giáo dục – Đào tạo",
    "roles": "Chuyên viên thiết kế học liệu, chuyên viên E-learning, chuyên viên phát triển chương trình học",
    "path": "Chuyên viên thiết kế học liệu → Chuyên viên cấp cao → Trưởng nhóm phát triển học liệu → Trưởng phòng phát triển chương trình → Giám đốc phát triển học liệu",
    "related": "Đào tạo doanh nghiệp, Content Marketing (Tiếp thị nội dung)",
    "tags": [
      "communication",
      "creative",
      "people",
      "stable",
      "teaching"
    ],
    "url": "/nghe-nghiep/instructional-design",
    "fieldUrl": "/linh-vuc/giao-duc-dao-tao"
  },
  {
    "title": "Quản trị khách sạn",
    "field": "Khách sạn – Nhà hàng – Du lịch – Hàng không",
    "roles": "Nhân viên lễ tân, nhân viên tiền sảnh, giám sát buồng phòng",
    "path": "Nhân viên khách sạn → Giám sát bộ phận → Trưởng bộ phận → Phó giám đốc khách sạn → Giám đốc khách sạn",
    "related": "Quản lý & vận hành bất động sản, Quản trị F&B",
    "tags": [
      "field",
      "hands-on",
      "leadership",
      "mobile",
      "people",
      "pressure",
      "service",
      "shift"
    ],
    "url": "/nghe-nghiep/quan-tri-khach-san",
    "fieldUrl": "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong"
  },
  {
    "title": "Quản trị F&B",
    "field": "Khách sạn – Nhà hàng – Du lịch – Hàng không",
    "roles": "Giám sát nhà hàng, quản lý ca, quản lý nhà hàng",
    "path": "Nhân viên F&B → Giám sát F&B → Quản lý nhà hàng → Quản lý khu vực → Giám đốc vận hành F&B",
    "related": "Quản trị khách sạn, Tổ chức sự kiện",
    "tags": [
      "field",
      "hands-on",
      "leadership",
      "mobile",
      "people",
      "pressure",
      "service",
      "shift"
    ],
    "url": "/nghe-nghiep/quan-tri-fb",
    "fieldUrl": "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong"
  },
  {
    "title": "Đầu bếp",
    "field": "Khách sạn – Nhà hàng – Du lịch – Hàng không",
    "roles": "Phụ bếp, đầu bếp chính, bếp trưởng bộ phận",
    "path": "Phụ bếp → Đầu bếp → Bếp trưởng → Bếp trưởng điều hành → Giám đốc ẩm thực",
    "related": "Quản trị F&B",
    "tags": [
      "hands-on",
      "mobile",
      "people",
      "pressure",
      "service",
      "shift"
    ],
    "url": "/nghe-nghiep/dau-bep",
    "fieldUrl": "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong"
  },
  {
    "title": "Bartender",
    "field": "Khách sạn – Nhà hàng – Du lịch – Hàng không",
    "roles": "Bartender, bartender biểu diễn, quản lý quầy bar",
    "path": "Bartender → Bartender cấp cao → Trưởng quầy bar → Quản lý bar → Giám đốc vận hành bar",
    "related": "Quản trị F&B, Barista",
    "tags": [
      "data",
      "hands-on",
      "leadership",
      "mobile",
      "people",
      "pressure",
      "service",
      "shift"
    ],
    "url": "/nghe-nghiep/bartender",
    "fieldUrl": "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong"
  },
  {
    "title": "Barista",
    "field": "Khách sạn – Nhà hàng – Du lịch – Hàng không",
    "roles": "Nhân viên pha chế cà phê, trưởng ca pha chế",
    "path": "Barista → Barista cấp cao → Trưởng ca pha chế → Quản lý cửa hàng → Quản lý vận hành chuỗi đồ uống",
    "related": "Bartender, Quản trị F&B",
    "tags": [
      "hands-on",
      "leadership",
      "mobile",
      "people",
      "pressure",
      "service",
      "shift"
    ],
    "url": "/nghe-nghiep/barista",
    "fieldUrl": "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong"
  },
  {
    "title": "Hướng dẫn du lịch",
    "field": "Khách sạn – Nhà hàng – Du lịch – Hàng không",
    "roles": "Hướng dẫn viên nội địa, hướng dẫn viên quốc tế, hướng dẫn viên tour riêng",
    "path": "Hướng dẫn viên → Hướng dẫn viên cấp cao → Trưởng nhóm hướng dẫn → Điều hành hướng dẫn → Giám đốc điều hành tour",
    "related": "Điều hành tour, Tổ chức sự kiện",
    "tags": [
      "hands-on",
      "mobile",
      "people",
      "pressure",
      "service",
      "shift"
    ],
    "url": "/nghe-nghiep/huong-dan-du-lich",
    "fieldUrl": "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong"
  },
  {
    "title": "Điều hành tour",
    "field": "Khách sạn – Nhà hàng – Du lịch – Hàng không",
    "roles": "Điều hành tour nội địa, điều hành tour quốc tế, điều phối tour",
    "path": "Điều hành tour → Điều hành tour cấp cao → Trưởng nhóm điều hành → Trưởng phòng điều hành → Giám đốc sản phẩm du lịch",
    "related": "Hướng dẫn du lịch, Tổ chức sự kiện",
    "tags": [
      "hands-on",
      "mobile",
      "people",
      "pressure",
      "service",
      "shift"
    ],
    "url": "/nghe-nghiep/dieu-hanh-tour",
    "fieldUrl": "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong"
  },
  {
    "title": "Tổ chức sự kiện",
    "field": "Khách sạn – Nhà hàng – Du lịch – Hàng không",
    "roles": "Điều phối sự kiện, chuyên viên tổ chức sự kiện, quản lý sự kiện",
    "path": "Chuyên viên sự kiện → Chuyên viên cấp cao → Trưởng nhóm sự kiện → Trưởng phòng sự kiện → Giám đốc sự kiện",
    "related": "PR – Quan hệ công chúng, Quản trị F&B, Điều hành tour",
    "tags": [
      "hands-on",
      "leadership",
      "mobile",
      "people",
      "pressure",
      "service",
      "shift"
    ],
    "url": "/nghe-nghiep/to-chuc-su-kien",
    "fieldUrl": "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong"
  },
  {
    "title": "Tiếp viên hàng không",
    "field": "Khách sạn – Nhà hàng – Du lịch – Hàng không",
    "roles": "Tiếp viên khoang phổ thông, tiếp viên khoang thương gia, tiếp viên trưởng",
    "path": "Tiếp viên hàng không → Tiếp viên cấp cao → Tiếp viên trưởng → Giám sát tiếp viên → Quản lý dịch vụ bay",
    "related": "Quản trị khách sạn, Chăm sóc khách hàng",
    "tags": [
      "field",
      "hands-on",
      "leadership",
      "mobile",
      "people",
      "pressure",
      "service",
      "shift"
    ],
    "url": "/nghe-nghiep/tiep-vien-hang-khong",
    "fieldUrl": "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong"
  },
  {
    "title": "Phi công dân dụng",
    "field": "Khách sạn – Nhà hàng – Du lịch – Hàng không",
    "roles": "Cơ phó, phi công thương mại, cơ trưởng",
    "path": "Cơ phó → Cơ trưởng → Giáo viên bay → Giám sát đào tạo bay → Giám đốc đào tạo bay",
    "related": "Không có",
    "tags": [
      "field",
      "mobile",
      "people",
      "pressure",
      "service",
      "shift"
    ],
    "url": "/nghe-nghiep/phi-cong-dan-dung",
    "fieldUrl": "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong"
  },
  {
    "title": "Điều phối dịch vụ hàng không",
    "field": "Khách sạn – Nhà hàng – Du lịch – Hàng không",
    "roles": "Nhân viên mặt đất, điều phối chuyến bay, điều phối dịch vụ sân bay",
    "path": "Nhân viên mặt đất → Điều phối dịch vụ → Điều phối cấp cao → Trưởng nhóm điều phối → Quản lý dịch vụ sân bay",
    "related": "Quản trị khách sạn, Chăm sóc khách hàng",
    "tags": [
      "hands-on",
      "leadership",
      "mobile",
      "people",
      "pressure",
      "service",
      "shift"
    ],
    "url": "/nghe-nghiep/dieu-phoi-dich-vu-hang-khong",
    "fieldUrl": "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong"
  },
  {
    "title": "Báo chí",
    "field": "Nghệ thuật – Truyền thông – Giải trí",
    "roles": "Phóng viên, biên tập viên, phóng viên hiện trường",
    "path": "Phóng viên → Phóng viên cấp cao → Trưởng ban biên tập → Phó tổng biên tập → Tổng biên tập",
    "related": "Truyền hình, Sản xuất nội dung",
    "tags": [
      "content",
      "creative",
      "data",
      "field",
      "freelance",
      "people",
      "project"
    ],
    "url": "/nghe-nghiep/bao-chi",
    "fieldUrl": "/linh-vuc/nghe-thuat-truyen-thong-giai-tri"
  },
  {
    "title": "Truyền hình",
    "field": "Nghệ thuật – Truyền thông – Giải trí",
    "roles": "Biên tập viên truyền hình, đạo diễn hình, điều phối sản xuất",
    "path": "Nhân viên truyền hình → Chuyên viên sản xuất truyền hình → Trưởng nhóm sản xuất → Giám đốc sản xuất → Giám đốc nội dung truyền hình",
    "related": "Báo chí, Producer",
    "tags": [
      "content",
      "creative",
      "data",
      "freelance",
      "people",
      "project"
    ],
    "url": "/nghe-nghiep/truyen-hinh",
    "fieldUrl": "/linh-vuc/nghe-thuat-truyen-thong-giai-tri"
  },
  {
    "title": "Điện ảnh",
    "field": "Nghệ thuật – Truyền thông – Giải trí",
    "roles": "Trợ lý đạo diễn, điều phối đoàn phim, đạo diễn hình ảnh",
    "path": "Trợ lý đoàn phim → Chuyên viên sản xuất phim → Trưởng nhóm sản xuất → Đạo diễn sản xuất → Giám đốc sản xuất phim",
    "related": "Producer, Quay dựng video",
    "tags": [
      "content",
      "creative",
      "freelance",
      "people",
      "project"
    ],
    "url": "/nghe-nghiep/dien-anh",
    "fieldUrl": "/linh-vuc/nghe-thuat-truyen-thong-giai-tri"
  },
  {
    "title": "MC – Dẫn chương trình",
    "field": "Nghệ thuật – Truyền thông – Giải trí",
    "roles": "MC sự kiện, MC truyền hình, MC livestream",
    "path": "MC → MC cấp cao → MC chính → Quản lý nội dung dẫn chương trình → Giám đốc nội dung dẫn chương trình",
    "related": "Tổ chức sự kiện, Livestream bán hàng",
    "tags": [
      "content",
      "creative",
      "freelance",
      "hands-on",
      "leadership",
      "people",
      "project"
    ],
    "url": "/nghe-nghiep/mc-dan-chuong-trinh",
    "fieldUrl": "/linh-vuc/nghe-thuat-truyen-thong-giai-tri"
  },
  {
    "title": "Sản xuất nội dung",
    "field": "Nghệ thuật – Truyền thông – Giải trí",
    "roles": "Sáng tạo nội dung, biên tập nội dung, phát triển nội dung số",
    "path": "Chuyên viên nội dung → Chuyên viên nội dung cấp cao → Trưởng nhóm nội dung → Trưởng phòng nội dung → Giám đốc nội dung",
    "related": "Content Marketing (Tiếp thị nội dung), Sáng tạo nội dung số",
    "tags": [
      "content",
      "creative",
      "data",
      "freelance",
      "people",
      "project"
    ],
    "url": "/nghe-nghiep/san-xuat-noi-dung",
    "fieldUrl": "/linh-vuc/nghe-thuat-truyen-thong-giai-tri"
  },
  {
    "title": "Producer",
    "field": "Nghệ thuật – Truyền thông – Giải trí",
    "roles": "Producer quảng cáo, Producer chương trình, Producer media",
    "path": "Producer → Producer cấp cao → Executive Producer → Giám đốc sản xuất → Giám đốc điều hành sản xuất",
    "related": "Truyền hình, Điện ảnh",
    "tags": [
      "content",
      "creative",
      "freelance",
      "hands-on",
      "people",
      "project"
    ],
    "url": "/nghe-nghiep/producer",
    "fieldUrl": "/linh-vuc/nghe-thuat-truyen-thong-giai-tri"
  },
  {
    "title": "Âm nhạc",
    "field": "Nghệ thuật – Truyền thông – Giải trí",
    "roles": "Ca sĩ, nhà sản xuất âm nhạc, nhạc công",
    "path": "Nghệ sĩ âm nhạc → Nghệ sĩ cấp cao → Quản lý sản xuất âm nhạc → Giám đốc âm nhạc → Giám đốc sản xuất âm nhạc",
    "related": "Producer",
    "tags": [
      "content",
      "creative",
      "freelance",
      "leadership",
      "people",
      "project"
    ],
    "url": "/nghe-nghiep/am-nhac",
    "fieldUrl": "/linh-vuc/nghe-thuat-truyen-thong-giai-tri"
  },
  {
    "title": "Nghệ thuật biểu diễn",
    "field": "Nghệ thuật – Truyền thông – Giải trí",
    "roles": "Diễn viên sân khấu, diễn viên điện ảnh, nghệ sĩ biểu diễn",
    "path": "Nghệ sĩ biểu diễn → Nghệ sĩ cấp cao → Trưởng nhóm biểu diễn → Giám đốc biểu diễn → Giám đốc nghệ thuật",
    "related": "Điện ảnh, MC – Dẫn chương trình",
    "tags": [
      "content",
      "creative",
      "data",
      "freelance",
      "people",
      "project"
    ],
    "url": "/nghe-nghiep/nghe-thuat-bieu-dien",
    "fieldUrl": "/linh-vuc/nghe-thuat-truyen-thong-giai-tri"
  },
  {
    "title": "Nhiếp ảnh",
    "field": "Nghệ thuật – Truyền thông – Giải trí",
    "roles": "Nhiếp ảnh gia sự kiện, nhiếp ảnh gia thương mại, nhiếp ảnh gia studio",
    "path": "Nhiếp ảnh gia → Nhiếp ảnh gia cấp cao → Trưởng nhóm hình ảnh → Giám đốc hình ảnh → Giám đốc sáng tạo hình ảnh",
    "related": "Quay dựng video, Sản xuất nội dung",
    "tags": [
      "content",
      "creative",
      "freelance",
      "people",
      "project"
    ],
    "url": "/nghe-nghiep/nhiep-anh",
    "fieldUrl": "/linh-vuc/nghe-thuat-truyen-thong-giai-tri"
  },
  {
    "title": "Quay dựng video",
    "field": "Nghệ thuật – Truyền thông – Giải trí",
    "roles": "Quay phim, dựng phim, biên tập video",
    "path": "Quay dựng video → Quay dựng video cấp cao → Trưởng nhóm hậu kỳ → Giám đốc hậu kỳ → Giám đốc sản xuất video",
    "related": "Nhiếp ảnh, Điện ảnh, Producer",
    "tags": [
      "content",
      "creative",
      "data",
      "freelance",
      "people",
      "project"
    ],
    "url": "/nghe-nghiep/quay-dung-video",
    "fieldUrl": "/linh-vuc/nghe-thuat-truyen-thong-giai-tri"
  },
  {
    "title": "Thiết kế đồ họa",
    "field": "Thiết kế – Đa phương tiện – Sáng tạo số",
    "roles": "Graphic Designer, thiết kế nhận diện thương hiệu, thiết kế ấn phẩm",
    "path": "Thiết kế đồ họa → Thiết kế đồ họa cấp cao → Trưởng nhóm thiết kế → Giám đốc thiết kế → Giám đốc sáng tạo",
    "related": "Motion Graphic, Multimedia Design, UI UX Design",
    "tags": [
      "creative",
      "digital",
      "freelance",
      "project",
      "visual"
    ],
    "url": "/nghe-nghiep/thiet-ke-do-hoa",
    "fieldUrl": "/linh-vuc/thiet-ke-da-phuong-tien-sang-tao-so"
  },
  {
    "title": "Motion Graphic",
    "field": "Thiết kế – Đa phương tiện – Sáng tạo số",
    "roles": "Motion Designer, thiết kế animation, thiết kế video motion",
    "path": "Motion Designer → Motion Designer cấp cao → Trưởng nhóm Motion → Giám đốc Motion → Giám đốc sáng tạo hình ảnh",
    "related": "Quay dựng video, Multimedia Design",
    "tags": [
      "creative",
      "digital",
      "freelance",
      "project",
      "visual"
    ],
    "url": "/nghe-nghiep/motion-graphic",
    "fieldUrl": "/linh-vuc/thiet-ke-da-phuong-tien-sang-tao-so"
  },
  {
    "title": "3D Design",
    "field": "Thiết kế – Đa phương tiện – Sáng tạo số",
    "roles": "Nhà thiết kế 3D, dựng hình 3D, diễn họa 3D",
    "path": "Nhà thiết kế 3D → Nhà thiết kế 3D cấp cao → Trưởng nhóm 3D → Giám đốc 3D → Giám đốc sáng tạo 3D",
    "related": "Game Art, Thiết kế nội thất",
    "tags": [
      "creative",
      "digital",
      "freelance",
      "project",
      "visual"
    ],
    "url": "/nghe-nghiep/3d-design",
    "fieldUrl": "/linh-vuc/thiet-ke-da-phuong-tien-sang-tao-so"
  },
  {
    "title": "Multimedia Design",
    "field": "Thiết kế – Đa phương tiện – Sáng tạo số",
    "roles": "Nhà thiết kế multimedia, thiết kế tương tác, thiết kế truyền thông số",
    "path": "Nhà thiết kế multimedia → Nhà thiết kế multimedia cấp cao → Trưởng nhóm multimedia → Giám đốc multimedia → Giám đốc sáng tạo multimedia",
    "related": "Thiết kế đồ họa, Motion Graphic, Quay dựng video",
    "tags": [
      "creative",
      "digital",
      "freelance",
      "project",
      "visual"
    ],
    "url": "/nghe-nghiep/thiet-ke-da-phuong-tien",
    "fieldUrl": "/linh-vuc/thiet-ke-da-phuong-tien-sang-tao-so"
  },
  {
    "title": "Illustration",
    "field": "Thiết kế – Đa phương tiện – Sáng tạo số",
    "roles": "Họa sĩ minh họa, họa sĩ concept, họa sĩ truyện tranh",
    "path": "Họa sĩ minh họa → Họa sĩ cấp cao → Trưởng nhóm minh họa → Giám đốc minh họa → Giám đốc nghệ thuật minh họa",
    "related": "Game Art, Thiết kế đồ họa",
    "tags": [
      "creative",
      "digital",
      "freelance",
      "project",
      "visual"
    ],
    "url": "/nghe-nghiep/hoa-si-minh-hoa",
    "fieldUrl": "/linh-vuc/thiet-ke-da-phuong-tien-sang-tao-so"
  },
  {
    "title": "Game Art",
    "field": "Thiết kế – Đa phương tiện – Sáng tạo số",
    "roles": "Họa sĩ game, thiết kế nhân vật game, thiết kế môi trường game",
    "path": "Họa sĩ game → Họa sĩ game cấp cao → Trưởng nhóm Game Art → Giám đốc mỹ thuật game → Giám đốc sáng tạo game",
    "related": "3D Design, Illustration, Phát triển game",
    "tags": [
      "creative",
      "digital",
      "field",
      "freelance",
      "project",
      "visual"
    ],
    "url": "/nghe-nghiep/game-art",
    "fieldUrl": "/linh-vuc/thiet-ke-da-phuong-tien-sang-tao-so"
  },
  {
    "title": "Spa",
    "field": "Làm đẹp – Thời trang – Thẩm mỹ",
    "roles": "Kỹ thuật viên spa, chuyên viên chăm sóc da, chuyên viên trị liệu",
    "path": "Kỹ thuật viên spa → Kỹ thuật viên spa cấp cao → Trưởng nhóm spa → Quản lý spa → Giám đốc vận hành spa",
    "related": "Makeup Artist, Phun xăm thẩm mỹ",
    "tags": [
      "creative",
      "freelance",
      "hands-on",
      "leadership",
      "people",
      "service"
    ],
    "url": "/nghe-nghiep/spa-cham-soc-da",
    "fieldUrl": "/linh-vuc/lam-dep-thoi-trang-tham-my"
  },
  {
    "title": "Nail",
    "field": "Làm đẹp – Thời trang – Thẩm mỹ",
    "roles": "Kỹ thuật viên nail, chuyên viên chăm sóc móng, chuyên viên nail nghệ thuật",
    "path": "Kỹ thuật viên nail → Kỹ thuật viên nail cấp cao → Trưởng nhóm nail → Quản lý tiệm nail → Chủ hệ thống nail",
    "related": "Spa, Makeup Artist",
    "tags": [
      "ai",
      "creative",
      "data",
      "freelance",
      "hands-on",
      "leadership",
      "people",
      "service"
    ],
    "url": "/nghe-nghiep/nail-cham-soc-mong",
    "fieldUrl": "/linh-vuc/lam-dep-thoi-trang-tham-my"
  },
  {
    "title": "Makeup Artist",
    "field": "Làm đẹp – Thời trang – Thẩm mỹ",
    "roles": "Chuyên viên trang điểm cá nhân, chuyên viên trang điểm cô dâu, chuyên viên trang điểm sự kiện",
    "path": "Makeup Artist → Makeup Artist cấp cao → Trưởng nhóm makeup → Giám đốc makeup → Giám đốc hình ảnh làm đẹp",
    "related": "Spa, Stylist",
    "tags": [
      "creative",
      "freelance",
      "hands-on",
      "people",
      "service"
    ],
    "url": "/nghe-nghiep/trang-diem",
    "fieldUrl": "/linh-vuc/lam-dep-thoi-trang-tham-my"
  },
  {
    "title": "Barber",
    "field": "Làm đẹp – Thời trang – Thẩm mỹ",
    "roles": "Thợ cắt tóc nam, barber stylist, quản lý barber shop",
    "path": "Barber → Barber cấp cao → Trưởng nhóm barber → Quản lý barber shop → Chủ chuỗi barber shop",
    "related": "Stylist",
    "tags": [
      "creative",
      "freelance",
      "hands-on",
      "leadership",
      "people",
      "service"
    ],
    "url": "/nghe-nghiep/cat-toc-nam",
    "fieldUrl": "/linh-vuc/lam-dep-thoi-trang-tham-my"
  },
  {
    "title": "Stylist",
    "field": "Làm đẹp – Thời trang – Thẩm mỹ",
    "roles": "Stylist thời trang, stylist hình ảnh, stylist cá nhân",
    "path": "Stylist → Stylist cấp cao → Trưởng nhóm stylist → Giám đốc hình ảnh → Giám đốc sáng tạo thời trang",
    "related": "Makeup Artist, Thiết kế thời trang",
    "tags": [
      "creative",
      "freelance",
      "hands-on",
      "people",
      "service"
    ],
    "url": "/nghe-nghiep/stylist",
    "fieldUrl": "/linh-vuc/lam-dep-thoi-trang-tham-my"
  },
  {
    "title": "Thiết kế thời trang",
    "field": "Làm đẹp – Thời trang – Thẩm mỹ",
    "roles": "Nhà thiết kế thời trang, thiết kế trang phục, thiết kế bộ sưu tập",
    "path": "Nhà thiết kế thời trang → Nhà thiết kế cấp cao → Trưởng nhóm thiết kế thời trang → Giám đốc thiết kế thời trang → Giám đốc sáng tạo thời trang",
    "related": "Stylist, Thiết kế đồ họa",
    "tags": [
      "creative",
      "freelance",
      "hands-on",
      "people",
      "service"
    ],
    "url": "/nghe-nghiep/thiet-ke-thoi-trang",
    "fieldUrl": "/linh-vuc/lam-dep-thoi-trang-tham-my"
  },
  {
    "title": "Phun xăm thẩm mỹ",
    "field": "Làm đẹp – Thời trang – Thẩm mỹ",
    "roles": "Kỹ thuật viên phun xăm, chuyên viên điêu khắc chân mày, chuyên viên phun môi",
    "path": "Kỹ thuật viên phun xăm → Kỹ thuật viên cấp cao → Trưởng nhóm phun xăm → Quản lý trung tâm thẩm mỹ → Giám đốc vận hành thẩm mỹ",
    "related": "Spa, Makeup Artist",
    "tags": [
      "creative",
      "freelance",
      "hands-on",
      "leadership",
      "people",
      "service"
    ],
    "url": "/nghe-nghiep/phun-xam-tham-my",
    "fieldUrl": "/linh-vuc/lam-dep-thoi-trang-tham-my"
  },
  {
    "title": "Nông nghiệp công nghệ cao",
    "field": "Nông nghiệp – Thực phẩm – Môi trường",
    "roles": "Kỹ sư nông nghiệp, kỹ sư nhà kính, kỹ sư vận hành nông trại công nghệ cao",
    "path": "Kỹ sư nông nghiệp → Kỹ sư cấp cao → Trưởng nhóm vận hành nông nghiệp → Quản lý trang trại → Giám đốc vận hành nông nghiệp",
    "related": "Công nghệ thực phẩm, Môi trường",
    "tags": [
      "creative",
      "field",
      "hands-on",
      "leadership",
      "science",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/nong-nghiep-cong-nghe-cao",
    "fieldUrl": "/linh-vuc/nong-nghiep-thuc-pham-moi-truong"
  },
  {
    "title": "Công nghệ thực phẩm",
    "field": "Nông nghiệp – Thực phẩm – Môi trường",
    "roles": "Kỹ sư thực phẩm, kỹ sư kiểm soát chất lượng thực phẩm, kỹ sư sản xuất thực phẩm",
    "path": "Kỹ sư thực phẩm → Kỹ sư thực phẩm cấp cao → Trưởng nhóm sản xuất thực phẩm → Trưởng phòng chất lượng thực phẩm → Giám đốc sản xuất thực phẩm",
    "related": "QAQC nhà máy, Dinh dưỡng, Nông nghiệp công nghệ cao",
    "tags": [
      "creative",
      "field",
      "hands-on",
      "science",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/cong-nghe-thuc-pham",
    "fieldUrl": "/linh-vuc/nong-nghiep-thuc-pham-moi-truong"
  },
  {
    "title": "Chăn nuôi",
    "field": "Nông nghiệp – Thực phẩm – Môi trường",
    "roles": "Kỹ sư chăn nuôi, quản lý trang trại chăn nuôi, kỹ thuật viên chăn nuôi",
    "path": "Kỹ thuật viên chăn nuôi → Kỹ sư chăn nuôi → Kỹ sư chăn nuôi cấp cao → Quản lý trang trại → Giám đốc vận hành chăn nuôi",
    "related": "Thú y, Nông nghiệp công nghệ cao",
    "tags": [
      "creative",
      "field",
      "hands-on",
      "leadership",
      "science",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/chan-nuoi",
    "fieldUrl": "/linh-vuc/nong-nghiep-thuc-pham-moi-truong"
  },
  {
    "title": "Thủy sản",
    "field": "Nông nghiệp – Thực phẩm – Môi trường",
    "roles": "Kỹ sư nuôi trồng thủy sản, kỹ thuật viên thủy sản, quản lý vùng nuôi",
    "path": "Kỹ thuật viên thủy sản → Kỹ sư thủy sản → Kỹ sư thủy sản cấp cao → Quản lý vùng nuôi → Giám đốc vận hành thủy sản",
    "related": "Công nghệ thực phẩm, Môi trường",
    "tags": [
      "creative",
      "field",
      "hands-on",
      "leadership",
      "science",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/thuy-san",
    "fieldUrl": "/linh-vuc/nong-nghiep-thuc-pham-moi-truong"
  },
  {
    "title": "Môi trường",
    "field": "Nông nghiệp – Thực phẩm – Môi trường",
    "roles": "Kỹ sư môi trường, chuyên viên xử lý môi trường, chuyên viên đánh giá tác động môi trường",
    "path": "Kỹ sư môi trường → Kỹ sư môi trường cấp cao → Trưởng nhóm môi trường → Trưởng phòng môi trường → Giám đốc môi trường",
    "related": "Nông nghiệp công nghệ cao, Y tế công cộng",
    "tags": [
      "creative",
      "field",
      "hands-on",
      "science",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/moi-truong",
    "fieldUrl": "/linh-vuc/nong-nghiep-thuc-pham-moi-truong"
  },
  {
    "title": "Thú y",
    "field": "Nông nghiệp – Thực phẩm – Môi trường",
    "roles": "Bác sĩ thú y, kỹ thuật viên thú y, chuyên viên chăm sóc vật nuôi",
    "path": "Bác sĩ thú y → Bác sĩ thú y cấp cao → Trưởng nhóm thú y → Quản lý bệnh viện thú y → Giám đốc hệ thống thú y",
    "related": "Chăn nuôi",
    "tags": [
      "field",
      "hands-on",
      "leadership",
      "people",
      "science",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/thu-y",
    "fieldUrl": "/linh-vuc/nong-nghiep-thuc-pham-moi-truong"
  },
  {
    "title": "Lâm nghiệp",
    "field": "Nông nghiệp – Thực phẩm – Môi trường",
    "roles": "Kỹ sư lâm nghiệp, kỹ sư quản lý rừng, chuyên viên bảo tồn rừng",
    "path": "Kỹ sư lâm nghiệp → Kỹ sư lâm nghiệp cấp cao → Trưởng nhóm quản lý rừng → Trưởng phòng lâm nghiệp → Giám đốc quản lý tài nguyên rừng",
    "related": "Môi trường",
    "tags": [
      "field",
      "hands-on",
      "leadership",
      "science",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/lam-nghiep",
    "fieldUrl": "/linh-vuc/nong-nghiep-thuc-pham-moi-truong"
  },
  {
    "title": "R&D",
    "field": "Khoa học – Nghiên cứu – Công nghệ sinh học",
    "roles": "Chuyên viên nghiên cứu phát triển, kỹ sư R&D, chuyên viên cải tiến sản phẩm",
    "path": "Chuyên viên R&D → Chuyên viên R&D cấp cao → Trưởng nhóm R&D → Trưởng phòng R&D → Giám đốc nghiên cứu phát triển",
    "related": "Công nghệ sinh học, Công nghệ thực phẩm",
    "tags": [
      "creative",
      "data",
      "detail",
      "logic",
      "research",
      "science"
    ],
    "url": "/nghe-nghiep/rd-nghien-cuu-phat-trien",
    "fieldUrl": "/linh-vuc/khoa-hoc-nghien-cuu-cong-nghe-sinh-hoc"
  },
  {
    "title": "Công nghệ sinh học",
    "field": "Khoa học – Nghiên cứu – Công nghệ sinh học",
    "roles": "Kỹ sư công nghệ sinh học, chuyên viên công nghệ sinh học, chuyên viên nghiên cứu sinh học",
    "path": "Kỹ sư công nghệ sinh học → Kỹ sư cấp cao → Trưởng nhóm công nghệ sinh học → Trưởng phòng công nghệ sinh học → Giám đốc công nghệ sinh học",
    "related": "R&D, Y tế công cộng",
    "tags": [
      "creative",
      "data",
      "detail",
      "logic",
      "research",
      "science"
    ],
    "url": "/nghe-nghiep/cong-nghe-sinh-hoc",
    "fieldUrl": "/linh-vuc/khoa-hoc-nghien-cuu-cong-nghe-sinh-hoc"
  },
  {
    "title": "Hóa học ứng dụng",
    "field": "Khoa học – Nghiên cứu – Công nghệ sinh học",
    "roles": "Kỹ sư hóa học, chuyên viên phân tích hóa học, chuyên viên nghiên cứu hóa học",
    "path": "Kỹ sư hóa học → Kỹ sư hóa học cấp cao → Trưởng nhóm hóa học → Trưởng phòng hóa học → Giám đốc nghiên cứu hóa học",
    "related": "Công nghệ sinh học, Công nghệ thực phẩm",
    "tags": [
      "creative",
      "data",
      "detail",
      "logic",
      "research",
      "science"
    ],
    "url": "/nghe-nghiep/hoa-hoc-ung-dung",
    "fieldUrl": "/linh-vuc/khoa-hoc-nghien-cuu-cong-nghe-sinh-hoc"
  },
  {
    "title": "Khoa học vật liệu",
    "field": "Khoa học – Nghiên cứu – Công nghệ sinh học",
    "roles": "Kỹ sư vật liệu, chuyên viên nghiên cứu vật liệu, kỹ sư vật liệu mới",
    "path": "Kỹ sư vật liệu → Kỹ sư vật liệu cấp cao → Trưởng nhóm vật liệu → Trưởng phòng nghiên cứu vật liệu → Giám đốc nghiên cứu vật liệu",
    "related": "Hóa học ứng dụng, Kỹ thuật bán dẫn",
    "tags": [
      "data",
      "detail",
      "logic",
      "research",
      "science"
    ],
    "url": "/nghe-nghiep/khoa-hoc-vat-lieu",
    "fieldUrl": "/linh-vuc/khoa-hoc-nghien-cuu-cong-nghe-sinh-hoc"
  },
  {
    "title": "Công nghệ nano",
    "field": "Khoa học – Nghiên cứu – Công nghệ sinh học",
    "roles": "Kỹ sư công nghệ nano, chuyên viên nghiên cứu nano, chuyên viên vật liệu nano",
    "path": "Kỹ sư công nghệ nano → Kỹ sư cấp cao → Trưởng nhóm công nghệ nano → Trưởng phòng công nghệ nano → Giám đốc công nghệ nano",
    "related": "Công nghệ sinh học, Khoa học vật liệu",
    "tags": [
      "creative",
      "data",
      "detail",
      "logic",
      "research",
      "science"
    ],
    "url": "/nghe-nghiep/cong-nghe-nano",
    "fieldUrl": "/linh-vuc/khoa-hoc-nghien-cuu-cong-nghe-sinh-hoc"
  },
  {
    "title": "Nghiên cứu khoa học",
    "field": "Khoa học – Nghiên cứu – Công nghệ sinh học",
    "roles": "Nghiên cứu viên, trợ lý nghiên cứu, chuyên viên nghiên cứu",
    "path": "Nghiên cứu viên → Nghiên cứu viên chính → Trưởng nhóm nghiên cứu → Trưởng phòng nghiên cứu → Giám đốc nghiên cứu khoa học",
    "related": "R&D, Giảng viên",
    "tags": [
      "data",
      "detail",
      "logic",
      "research",
      "science"
    ],
    "url": "/nghe-nghiep/nghien-cuu-khoa-hoc",
    "fieldUrl": "/linh-vuc/khoa-hoc-nghien-cuu-cong-nghe-sinh-hoc"
  },
  {
    "title": "Hành chính nhà nước",
    "field": "Nhà nước – Công quyền – An ninh",
    "roles": "Chuyên viên hành chính công, chuyên viên văn phòng UBND, chuyên viên sở ban ngành",
    "path": "Chuyên viên hành chính nhà nước → Chuyên viên chính → Phó phòng → Trưởng phòng → Giám đốc sở/Chủ tịch UBND cấp cơ sở",
    "related": "Chính sách công",
    "tags": [
      "hands-on",
      "people",
      "pressure",
      "public",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/hanh-chinh-nha-nuoc",
    "fieldUrl": "/linh-vuc/nha-nuoc-cong-quyen-an-ninh"
  },
  {
    "title": "Công an",
    "field": "Nhà nước – Công quyền – An ninh",
    "roles": "Cán bộ công an, điều tra viên, cán bộ an ninh",
    "path": "Cán bộ công an → Cán bộ cấp cao → Đội phó → Đội trưởng → Trưởng công an đơn vị",
    "related": "An ninh",
    "tags": [
      "people",
      "pressure",
      "public",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/cong-an",
    "fieldUrl": "/linh-vuc/nha-nuoc-cong-quyen-an-ninh"
  },
  {
    "title": "Quân đội",
    "field": "Nhà nước – Công quyền – An ninh",
    "roles": "Sĩ quan quân đội, cán bộ tham mưu, cán bộ kỹ thuật quân sự",
    "path": "Sĩ quan quân đội → Sĩ quan cấp cao → Chỉ huy cấp trung → Chỉ huy cấp cao → Lãnh đạo đơn vị quân đội",
    "related": "An ninh",
    "tags": [
      "people",
      "pressure",
      "public",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/quan-doi",
    "fieldUrl": "/linh-vuc/nha-nuoc-cong-quyen-an-ninh"
  },
  {
    "title": "Phòng cháy chữa cháy",
    "field": "Nhà nước – Công quyền – An ninh",
    "roles": "Cán bộ PCCC, chiến sĩ cứu hộ cứu nạn, kiểm tra an toàn PCCC",
    "path": "Cán bộ PCCC → Cán bộ cấp cao → Đội phó PCCC → Đội trưởng PCCC → Trưởng phòng PCCC",
    "related": "HSE công trình",
    "tags": [
      "field",
      "people",
      "pressure",
      "public",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/phong-chay-chua-chay",
    "fieldUrl": "/linh-vuc/nha-nuoc-cong-quyen-an-ninh"
  },
  {
    "title": "An ninh",
    "field": "Nhà nước – Công quyền – An ninh",
    "roles": "Chuyên viên an ninh doanh nghiệp, chuyên viên kiểm soát an ninh, chuyên viên điều tra nội bộ",
    "path": "Chuyên viên an ninh → Chuyên viên an ninh cấp cao → Trưởng nhóm an ninh → Trưởng phòng an ninh → Giám đốc an ninh",
    "related": "Công an, Compliance – Kiểm soát tuân thủ",
    "tags": [
      "people",
      "pressure",
      "public",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/an-ninh",
    "fieldUrl": "/linh-vuc/nha-nuoc-cong-quyen-an-ninh"
  },
  {
    "title": "Chính sách công",
    "field": "Nhà nước – Công quyền – An ninh",
    "roles": "Chuyên viên nghiên cứu chính sách, chuyên viên quản lý công, chuyên viên hoạch định chính sách",
    "path": "Chuyên viên chính sách công → Chuyên viên cấp cao → Trưởng nhóm chính sách → Trưởng phòng chính sách → Giám đốc hoạch định chính sách",
    "related": "Hành chính nhà nước, Quy hoạch đô thị",
    "tags": [
      "data",
      "hands-on",
      "leadership",
      "people",
      "pressure",
      "public",
      "rules",
      "stable"
    ],
    "url": "/nghe-nghiep/chinh-sach-cong",
    "fieldUrl": "/linh-vuc/nha-nuoc-cong-quyen-an-ninh"
  },
  {
    "title": "Điện lạnh",
    "field": "Nghề kỹ thuật – Lao động tay nghề",
    "roles": "Kỹ thuật viên điện lạnh, kỹ thuật viên điều hòa, kỹ thuật viên bảo trì lạnh",
    "path": "Kỹ thuật viên điện lạnh → Kỹ thuật viên cấp cao → Trưởng nhóm kỹ thuật → Quản lý kỹ thuật điện lạnh → Giám đốc vận hành kỹ thuật lạnh",
    "related": "Kỹ thuật nhiệt lạnh, Kỹ sư cơ điện công trình",
    "tags": [
      "field",
      "hands-on",
      "leadership",
      "machine",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/dien-lanh",
    "fieldUrl": "/linh-vuc/nghe-ky-thuat-lao-dong-tay-nghe"
  },
  {
    "title": "Điện dân dụng",
    "field": "Nghề kỹ thuật – Lao động tay nghề",
    "roles": "Thợ điện dân dụng, kỹ thuật viên điện công trình dân dụng, kỹ thuật viên lắp đặt điện",
    "path": "Kỹ thuật viên điện dân dụng → Kỹ thuật viên cấp cao → Trưởng nhóm điện dân dụng → Quản lý kỹ thuật điện → Giám đốc kỹ thuật điện dân dụng",
    "related": "Kỹ sư điện, Kỹ sư cơ điện công trình",
    "tags": [
      "field",
      "hands-on",
      "leadership",
      "machine",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/dien-dan-dung",
    "fieldUrl": "/linh-vuc/nghe-ky-thuat-lao-dong-tay-nghe"
  },
  {
    "title": "Hàn",
    "field": "Nghề kỹ thuật – Lao động tay nghề",
    "roles": "Thợ hàn, kỹ thuật viên hàn công nghiệp, giám sát hàn",
    "path": "Thợ hàn → Thợ hàn cấp cao → Tổ trưởng hàn → Quản đốc xưởng hàn → Giám đốc sản xuất cơ khí",
    "related": "Gia công CNC, Kỹ sư cơ khí",
    "tags": [
      "field",
      "hands-on",
      "machine",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/han",
    "fieldUrl": "/linh-vuc/nghe-ky-thuat-lao-dong-tay-nghe"
  },
  {
    "title": "Kỹ thuật sửa chữa",
    "field": "Nghề kỹ thuật – Lao động tay nghề",
    "roles": "Kỹ thuật viên sửa chữa thiết bị, kỹ thuật viên sửa chữa máy móc, kỹ thuật viên sửa chữa điện máy",
    "path": "Kỹ thuật viên sửa chữa → Kỹ thuật viên cấp cao → Trưởng nhóm sửa chữa → Quản lý bảo trì sửa chữa → Giám đốc dịch vụ kỹ thuật",
    "related": "Bảo trì công nghiệp, Điện lạnh",
    "tags": [
      "field",
      "hands-on",
      "leadership",
      "machine",
      "people",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/ky-thuat-sua-chua",
    "fieldUrl": "/linh-vuc/nghe-ky-thuat-lao-dong-tay-nghe"
  },
  {
    "title": "Vận hành máy công nghiệp",
    "field": "Nghề kỹ thuật – Lao động tay nghề",
    "roles": "Nhân viên vận hành máy, kỹ thuật viên vận hành dây chuyền, điều phối vận hành máy",
    "path": "Nhân viên vận hành máy → Kỹ thuật viên vận hành cấp cao → Tổ trưởng vận hành → Quản đốc vận hành → Giám đốc vận hành sản xuất",
    "related": "Quản lý sản xuất, Gia công CNC",
    "tags": [
      "field",
      "hands-on",
      "leadership",
      "machine",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/van-hanh-may-cong-nghiep",
    "fieldUrl": "/linh-vuc/nghe-ky-thuat-lao-dong-tay-nghe"
  },
  {
    "title": "May mặc",
    "field": "Nghề kỹ thuật – Lao động tay nghề",
    "roles": "Công nhân may, kỹ thuật viên may, quản lý chuyền may",
    "path": "Công nhân may → Tổ trưởng chuyền may → Quản lý chuyền may → Trưởng xưởng may → Giám đốc sản xuất may mặc",
    "related": "QAQC nhà máy, Thiết kế thời trang",
    "tags": [
      "creative",
      "field",
      "hands-on",
      "leadership",
      "machine",
      "stable",
      "technical"
    ],
    "url": "/nghe-nghiep/may-mac",
    "fieldUrl": "/linh-vuc/nghe-ky-thuat-lao-dong-tay-nghe"
  }
] satisfies CareerDirectionJob[];