import fieldsData from "@/data/fields.json";
import {
  COMPANY_OPTIONS,
  HIRING_PROFILES,
  LEVEL_OPTIONS,
} from "@/data/hiring-plans/profiles";
import { HIRING_KNOWLEDGE } from "@/data/hiring-plans/knowledge";
import type { FieldOption, HiringProfile } from "@/types/hiring-plan";

export const HIRING_FIELDS: FieldOption[] = (fieldsData as FieldOption[]).map((field) => ({
  ...field,
  careers: field.careers.map((career) => ({
    ...career,
    knowledge: HIRING_KNOWLEDGE[career.slug],
  })),
}));
export { COMPANY_OPTIONS, LEVEL_OPTIONS };

function inferProfile(field: FieldOption): HiringProfile {
  const slug = field.slug;
  if (HIRING_PROFILES[slug]) return HIRING_PROFILES[slug];

  if (/dien|ky-thuat|nong-nghiep|y-te|khoa-hoc/.test(slug)) {
    return {
      family: "technical",
      skills: ["Kiến thức chuyên môn", "Tuân thủ quy trình", "Giải quyết vấn đề", "Phối hợp công việc", "An toàn và chất lượng"],
      channels: ["LinkedIn", "TopCV", "VietnamWorks", "Cộng đồng chuyên môn", "Website doanh nghiệp"],
      tests: ["Case chuyên môn", "Tình huống thực tế", "Trao đổi kinh nghiệm dự án"],
    };
  }
  if (/thiet-ke|nghe-thuat|lam-dep/.test(slug)) {
    return {
      family: "creative",
      skills: ["Tư duy thẩm mỹ", "Portfolio", "Hiểu yêu cầu khách hàng", "Quản lý thời hạn", "Khả năng chỉnh sửa"],
      channels: ["LinkedIn", "Behance / portfolio", "Facebook group ngành", "TopCV", "Mạng lưới giới thiệu"],
      tests: ["Review portfolio", "Bài test ngắn", "Case xử lý yêu cầu sáng tạo"],
    };
  }
  if (/khach-san|giao-duc/.test(slug)) {
    return {
      family: "service",
      skills: ["Giao tiếp", "Tư duy dịch vụ", "Xử lý tình huống", "Kỷ luật công việc", "Phối hợp đội nhóm"],
      channels: ["TopCV", "VietnamWorks", "Facebook group ngành", "Website doanh nghiệp", "Giới thiệu nội bộ"],
      tests: ["Role-play tình huống", "Trao đổi kinh nghiệm thực tế", "Bài test nghiệp vụ ngắn"],
    };
  }

  return {
    family: "general",
    skills: ["Kiến thức chuyên môn", "Giao tiếp", "Giải quyết vấn đề", "Phối hợp đội nhóm", "Tinh thần trách nhiệm"],
    channels: ["LinkedIn", "TopCV", "VietnamWorks", "Cộng đồng nghề nghiệp", "Website doanh nghiệp"],
    tests: ["Case công việc", "Phỏng vấn theo năng lực", "Trao đổi kinh nghiệm thực tế"],
  };
}

export function getHiringProfile(field: FieldOption): HiringProfile {
  return inferProfile(field);
}
