export type NavigationLink = {
  label: string;
  href: string;
};

export const headerFieldLinks: NavigationLink[] = [
  { label: "Xây dựng - Kiến trúc - Nội thất", href: "/linh-vuc/xay-dung-kien-truc-noi-that" },
  { label: "Bất động sản - Quản lý tài sản", href: "/linh-vuc/bat-dong-san-quan-ly-tai-san" },
  { label: "Công nghệ thông tin - Dữ liệu - AI", href: "/linh-vuc/cong-nghe-thong-tin-du-lieu-ai" },
  { label: "Marketing - Kinh tế số", href: "/linh-vuc/marketing-kinh-te-so" },
  { label: "Bán hàng - Phát triển kinh doanh - Dịch vụ khách hàng", href: "/linh-vuc/ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang" },
  { label: "Tài chính - Kế toán - Ngân hàng", href: "/linh-vuc/tai-chinh-ke-toan-ngan-hang" },
  { label: "Logistics - Chuỗi cung ứng - Ngoại thương", href: "/linh-vuc/logistics-chuoi-cung-ung-ngoai-thuong" },
  { label: "Nhân sự - Hành chính - Pháp lý doanh nghiệp", href: "/linh-vuc/nhan-su-hanh-chinh-phap-ly-doanh-nghiep" },
  { label: "Cơ khí - Chế tạo - Sản xuất công nghiệp", href: "/linh-vuc/co-khi-che-tao-san-xuat-cong-nghiep" },
  { label: "Điện - Điện tử - Bán dẫn - Tự động hóa", href: "/linh-vuc/dien-dien-tu-ban-dan-tu-dong-hoa" },
  { label: "Y tế - Dược - Chăm sóc sức khỏe", href: "/linh-vuc/y-te-duoc-cham-soc-suc-khoe" },
  { label: "Giáo dục - Đào tạo", href: "/linh-vuc/giao-duc-dao-tao" },
  { label: "Khách sạn - Nhà hàng - Du lịch - Hàng không", href: "/linh-vuc/khach-san-nha-hang-du-lich-hang-khong" },
  { label: "Nghệ thuật - Truyền thông - Giải trí", href: "/linh-vuc/nghe-thuat-truyen-thong-giai-tri" },
  { label: "Thiết kế - Đa phương tiện - Sáng tạo số", href: "/linh-vuc/thiet-ke-da-phuong-tien-sang-tao-so" },
  { label: "Làm đẹp - Thời trang - Thẩm mỹ", href: "/linh-vuc/lam-dep-thoi-trang-tham-my" },
  { label: "Nông nghiệp - Thực phẩm - Môi trường", href: "/linh-vuc/nong-nghiep-thuc-pham-moi-truong" },
  { label: "Khoa học - Nghiên cứu - Công nghệ sinh học", href: "/linh-vuc/khoa-hoc-nghien-cuu-cong-nghe-sinh-hoc" },
  { label: "Nhà nước - Công quyền - An ninh", href: "/linh-vuc/nha-nuoc-cong-quyen-an-ninh" },
  { label: "Nghề kỹ thuật - Lao động tay nghề", href: "/linh-vuc/nghe-ky-thuat-lao-dong-tay-nghe" },
];

export const headerToolLinks: NavigationLink[] = [
  { label: "Định hướng nghề nghiệp", href: "/cong-cu/dinh-huong-nghe-nghiep" },
  { label: "So sánh nghề", href: "/cong-cu/so-sanh-nghe" },
  { label: "Kế hoạch thăng tiến", href: "/cong-cu/ke-hoach-thang-tien" },
  { label: "Kế hoạch xin việc", href: "/cong-cu/ke-hoach-xin-viec" },
  { label: "Kế hoạch chuyển nghề", href: "/cong-cu/ke-hoach-chuyen-nghe" },
  { label: "Kế hoạch tuyển dụng", href: "/cong-cu/ke-hoach-tuyen-dung" },
  { label: "AI và nghề nghiệp", href: "/cong-cu/ai-va-nghe-nghiep" },
];

export const footerSections = [
  {
    title: "Khám phá",
    links: [
      { label: "Thư viện nghề nghiệp", href: "/nghe-nghiep" },
      { label: "Lĩnh vực nghề nghiệp", href: "/linh-vuc" },
      { label: "Nghề nghiệp & AI", href: "/nghe-nghiep-va-ai" },
      { label: "Công cụ nghề nghiệp", href: "/cong-cu" },
      { label: "Kiến thức nghề nghiệp", href: "/kien-thuc-nghe-nghiep" },
    ],
  },
  {
    title: "Công cụ",
    links: [
      { label: "Định hướng nghề nghiệp", href: "/cong-cu/dinh-huong-nghe-nghiep" },
      { label: "So sánh nghề", href: "/cong-cu/so-sanh-nghe" },
      { label: "Kế hoạch thăng tiến", href: "/cong-cu/ke-hoach-thang-tien" },
      { label: "Kế hoạch xin việc", href: "/cong-cu/ke-hoach-xin-viec" },
      { label: "Kế hoạch chuyển nghề", href: "/cong-cu/ke-hoach-chuyen-nghe" },
      { label: "Kế hoạch tuyển dụng", href: "/cong-cu/ke-hoach-tuyen-dung" },
      { label: "AI và nghề nghiệp", href: "/cong-cu/ai-va-nghe-nghiep" },
    ],
  },
  {
    title: "Thông tin & Pháp lý",
    links: [
      { label: "Giới thiệu", href: "/gioi-thieu" },
      { label: "Liên hệ", href: "/lien-he" },
      { label: "Chính sách biên tập nội dung", href: "/chinh-sach-bien-tap-noi-dung" },
      { label: "Tuyên bố miễn trừ trách nhiệm", href: "/tuyen-bo-mien-tru-trach-nhiem" },
      { label: "Chính sách quyền riêng tư", href: "/chinh-sach-quyen-rieng-tu" },
      { label: "Điều khoản sử dụng", href: "/dieu-khoan-su-dung" },
      { label: "Chính sách Cookie", href: "/chinh-sach-cookie" },
    ],
  },
] as const;
