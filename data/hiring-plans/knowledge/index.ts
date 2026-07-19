import type { CareerKnowledge } from "@/types/hiring-plan";

/**
 * Chỉ lưu phần tri thức tuyển dụng cần ghi đè hoặc bổ sung.
 * Không sao chép toàn bộ JSON nghề. Khóa phải trùng career slug.
 */
export const HIRING_KNOWLEDGE: Record<string, CareerKnowledge> = {
  "account-management": {
    tasks: [
      "Quản lý danh mục khách hàng hiện hữu và theo dõi cam kết dịch vụ.",
      "Phát hiện rủi ro mất khách, cơ hội gia hạn, bán thêm và bán chéo.",
      "Phối hợp với bán hàng, vận hành, kỹ thuật, tài chính và pháp lý để xử lý vấn đề.",
      "Báo cáo doanh thu, mức độ hài lòng và kế hoạch phát triển từng tài khoản.",
    ],
    skills: ["Quản lý quan hệ khách hàng", "Đàm phán thương mại", "Phân tích nhu cầu và doanh thu", "Phối hợp liên phòng ban"],
    tools: ["HubSpot", "Salesforce", "Zoho CRM", "Excel / Google Sheets", "Power BI"],
    mistakes: [
      "Chỉ chăm sóc thụ động, không chủ động phát hiện rủi ro mất khách.",
      "Hứa với khách hàng quá mức nhưng không kiểm tra khả năng thực thi nội bộ.",
      "Không cập nhật dữ liệu khách hàng đầy đủ trên CRM.",
    ],
  },
};
