import type {
  CareerFamily,
  DeadlineMonths,
  ExperienceLevel,
  TransitionBuffer,
  TransitionReason,
} from "./types";

export const STORAGE_KEY = "careerinsight-career-change-plan-v1";

export const EXPERIENCE_OPTIONS: Array<{ value: ExperienceLevel; label: string }> = [
  { value: "student", label: "Sinh viên / chưa có kinh nghiệm" },
  { value: "fresh", label: "Mới ra trường / dưới 1 năm" },
  { value: "junior", label: "1–3 năm kinh nghiệm" },
  { value: "mid", label: "3–5 năm kinh nghiệm" },
  { value: "senior", label: "Trên 5 năm kinh nghiệm" },
];

export const BUFFER_OPTIONS: Array<{ value: TransitionBuffer; label: string }> = [
  { value: "low", label: "Chỉ chịu được rủi ro thấp" },
  { value: "medium", label: "Có thể dành 3–6 tháng chuẩn bị" },
  { value: "high", label: "Có thể dành 6–12 tháng học và thử" },
  { value: "veryhigh", label: "Sẵn sàng chuyển đổi dài hạn 1–2 năm" },
];

export const DEADLINE_OPTIONS: Array<{ value: DeadlineMonths; label: string }> = [3, 6, 9, 12, 18, 24].map(
  (value) => ({ value: value as DeadlineMonths, label: `${value} tháng` }),
);

export const REASON_OPTIONS: Array<{ value: TransitionReason; label: string }> = [
  { value: "fit", label: "Không còn phù hợp" },
  { value: "income", label: "Muốn cải thiện thu nhập" },
  { value: "future", label: "Muốn nghề có tương lai hơn" },
  { value: "health", label: "Áp lực / sức khỏe" },
  { value: "growth", label: "Muốn học hướng mới" },
];

export const FIELD_FAMILIES: Record<string, CareerFamily> = {
  "xay-dung-kien-truc-noi-that": "technical",
  "bat-dong-san-quan-ly-tai-san": "business",
  "cong-nghe-thong-tin-du-lieu-ai": "digital",
  "marketing-kinh-te-so": "business",
  "ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang": "business",
  "tai-chinh-ke-toan-ngan-hang": "data",
  "logistics-chuoi-cung-ung-ngoai-thuong": "operation",
  "nhan-su-hanh-chinh-phap-ly-doanh-nghiep": "people",
  "co-khi-che-tao-san-xuat-cong-nghiep": "technical",
  "dien-dien-tu-ban-dan-tu-dong-hoa": "technical",
  "y-te-duoc-cham-soc-suc-khoe": "specialized",
  "giao-duc-dao-tao": "people",
  "khach-san-nha-hang-du-lich-hang-khong": "people",
  "nghe-thuat-truyen-thong-giai-tri": "creative",
  "thiet-ke-da-phuong-tien-sang-tao-so": "creative",
  "lam-dep-thoi-trang-tham-my": "creative",
  "nong-nghiep-thuc-pham-moi-truong": "technical",
  "khoa-hoc-nghien-cuu-cong-nghe-sinh-hoc": "specialized",
  "nha-nuoc-cong-quyen-an-ninh": "specialized",
  "nghe-ky-thuat-lao-dong-tay-nghe": "technical",
};
