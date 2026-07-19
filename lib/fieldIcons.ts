import type { CareerIconName } from "@/types/field";

export const FIELD_ICON_MAP: Record<string, CareerIconName> = {
  "xay-dung-kien-truc-noi-that": "construction",
  "bat-dong-san-quan-ly-tai-san": "realEstate",
  "cong-nghe-thong-tin-du-lieu-ai": "it",
  "marketing-truyen-thong-kinh-te-so": "marketing",
  "ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang": "sales",
  "tai-chinh-ke-toan-ngan-hang": "finance",
  "logistics-chuoi-cung-ung-ngoai-thuong": "logistics",
  "nhan-su-hanh-chinh-phap-ly-doanh-nghiep": "hr",
  "co-khi-che-tao-san-xuat-cong-nghiep": "mechanical",
  "dien-dien-tu-ban-dan-tu-dong-hoa": "electronics",
  "y-te-duoc-cham-soc-suc-khoe": "health",
  "giao-duc-dao-tao": "education",
  "khach-san-nha-hang-du-lich-hang-khong": "hospitality",
  "nghe-thuat-giai-tri-bieu-dien": "arts",
  "thiet-ke-da-phuong-tien-sang-tao-so": "design",
  "lam-dep-thoi-trang-tham-my": "beauty",
  "nong-nghiep-thuc-pham-moi-truong": "agriculture",
  "khoa-hoc-nghien-cuu-cong-nghe-sinh-hoc": "science",
  "nha-nuoc-cong-quyen-an-ninh": "government",
  "nghe-ky-thuat-lao-dong-tay-nghe": "skilledTrades",
};

export function getFieldIcon(fieldSlug?: string): CareerIconName {
  if (!fieldSlug) return "it";
  return FIELD_ICON_MAP[fieldSlug] ?? "it";
}