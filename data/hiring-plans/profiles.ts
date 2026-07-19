import type { CompanyContext, HiringLevel, HiringProfile, SelectOption } from "@/types/hiring-plan";

export const LEVEL_OPTIONS: SelectOption<HiringLevel>[] = [
  { value: "intern", label: "Thực tập sinh / học việc" },
  { value: "junior", label: "Fresher / Junior" },
  { value: "mid", label: "Nhân viên 2–5 năm" },
  { value: "senior", label: "Senior / chuyên viên cao cấp" },
  { value: "lead", label: "Trưởng nhóm / quản lý" },
];

export const COMPANY_OPTIONS: SelectOption<CompanyContext>[] = [
  { value: "startup", label: "Startup / đội nhỏ" },
  { value: "sme", label: "Doanh nghiệp vừa và nhỏ" },
  { value: "corporate", label: "Doanh nghiệp lớn / tập đoàn" },
  { value: "factory", label: "Nhà máy / vận hành sản xuất" },
  { value: "agency", label: "Agency / dịch vụ chuyên môn" },
];

export const HIRING_PROFILES: Record<string, HiringProfile> = {
  "xay-dung-kien-truc-noi-that": {
    family: "technical",
    skills: ["Đọc bản vẽ", "Kinh nghiệm công trình", "Phối hợp hiện trường", "Quản lý tiến độ", "An toàn lao động"],
    channels: ["LinkedIn", "TopCV", "VietnamWorks", "Cộng đồng kỹ sư xây dựng", "Mạng lưới nhà thầu"],
    tests: ["Đọc bản vẽ / tình huống hiện trường", "Case kiểm tra quy trình", "Trao đổi về dự án đã tham gia"],
  },
  "cong-nghe-thong-tin-du-lieu-ai": {
    family: "digital",
    skills: ["Tư duy logic", "Phân tích yêu cầu", "Git / quy trình sản phẩm", "Giải quyết vấn đề", "Tiếng Anh kỹ thuật"],
    channels: ["LinkedIn", "TopDev", "ITviec", "GitHub", "Cộng đồng công nghệ"],
    tests: ["Bài test kỹ thuật", "Review portfolio/GitHub", "Case phân tích yêu cầu hoặc dữ liệu"],
  },
  "marketing-kinh-te-so": {
    family: "business",
    skills: ["Hiểu khách hàng", "Viết nội dung", "Đọc số liệu marketing", "Quản lý chiến dịch", "Tư duy tăng trưởng"],
    channels: ["LinkedIn", "Facebook group ngành", "TopCV", "Brands Vietnam", "Cộng đồng marketing"],
    tests: ["Review portfolio/campaign", "Bài viết hoặc kế hoạch mini", "Case đọc số liệu chiến dịch"],
  },
  "ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang": {
    family: "business",
    skills: ["Giao tiếp", "Tư vấn khách hàng", "Đàm phán", "Quản lý pipeline", "Xử lý phản đối"],
    channels: ["LinkedIn", "TopCV", "VietnamWorks", "Mạng lưới cá nhân", "Website doanh nghiệp"],
    tests: ["Role-play bán hàng", "Tình huống xử lý khách hàng", "Kiểm tra khả năng tư vấn"],
  },
  "tai-chinh-ke-toan-ngan-hang": {
    family: "data",
    skills: ["Excel", "Đọc số liệu tài chính", "Cẩn thận", "Báo cáo", "Kiểm soát rủi ro"],
    channels: ["TopCV", "VietnamWorks", "LinkedIn", "Cộng đồng kế toán", "Website ngân hàng"],
    tests: ["Bài test Excel/số liệu", "Case nghiệp vụ", "Trao đổi tình huống kiểm soát"],
  },
  "logistics-chuoi-cung-ung-ngoai-thuong": {
    family: "operation",
    skills: ["Điều phối", "Theo dõi chứng từ", "Quản lý tiến độ", "Excel", "Giao tiếp với đối tác"],
    channels: ["TopCV", "VietnamWorks", "LinkedIn", "Cộng đồng logistics", "Website công ty logistics"],
    tests: ["Case chứng từ/quy trình", "Bài test Excel", "Tình huống điều phối"],
  },
  "nhan-su-hanh-chinh-phap-ly-doanh-nghiep": {
    family: "people",
    skills: ["Giao tiếp", "Quản lý hồ sơ", "Hiểu chính sách", "Phỏng vấn / đánh giá", "Cẩn thận"],
    channels: ["LinkedIn", "TopCV", "VietnamWorks", "Cộng đồng HR", "Website doanh nghiệp"],
    tests: ["Case xử lý hồ sơ", "Role-play phỏng vấn", "Tình huống chính sách nội bộ"],
  },
  "co-khi-che-tao-san-xuat-cong-nghiep": {
    family: "technical",
    skills: ["Đọc bản vẽ kỹ thuật", "Hiểu máy móc", "An toàn sản xuất", "Cải tiến quy trình", "Kỷ luật vận hành"],
    channels: ["TopCV", "VietnamWorks", "Website nhà máy", "Cộng đồng kỹ thuật", "LinkedIn"],
    tests: ["Đọc bản vẽ / quy trình", "Tình huống sản xuất", "Kiểm tra hiểu biết máy móc"],
  },
};
