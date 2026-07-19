import type { CareerData, PathItem } from "./types";

export function listify(value?: string[] | string) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

export function getStepYears(item: PathItem | undefined, absoluteIndex = 1) {
  if (item?.years) return item.years;

  // Career JSON hiện tại chưa có years trong path. Quy tắc fallback này giữ tinh thần prototype:
  // nấc đầu 1–3 năm, nấc giữa 2–4 năm, nấc quản lý/cao hơn 4–7 năm.
  if (absoluteIndex <= 1) return "1–3 năm";
  if (absoluteIndex <= 3) return "2–4 năm";
  return "4–7 năm";
}

export function parseYearRange(text: string) {
  const nums = String(text || "2–4 năm").match(/\d+/g) || [];
  if (nums.length >= 2) return [Number(nums[0]), Number(nums[1])];
  if (nums.length === 1) return [Number(nums[0]), Number(nums[0]) + 1];
  return [2, 4];
}

export function sumYears(steps: Array<{ item: PathItem; absoluteIndex: number }>) {
  let min = 0;
  let max = 0;

  steps.forEach(({ item, absoluteIndex }) => {
    const [a, b] = parseYearRange(getStepYears(item, absoluteIndex));
    min += a;
    max += b;
  });

  return `${min}–${max} năm`;
}

export function getCareerAdvice(career: CareerData, next: PathItem, target: PathItem) {
  const lowerTitle = career.title.toLowerCase();
  const tools =
    career.tools?.flatMap((group) =>
      group.items.map((item) => `${group.label}: ${item.text}`)
    ) || [];

  if (lowerTitle.includes("kế toán")) {
    return {
      experience: [
        "Làm chắc chứng từ, công nợ, kho hoặc phần hành được giao trước khi mở rộng sang tổng hợp.",
        "Có kinh nghiệm lập hoặc hỗ trợ lập báo cáo tài chính, báo cáo thuế, quyết toán và làm việc với kiểm toán/thuế.",
        "Nếu mục tiêu là kế toán trưởng, thường cần từng trải qua kế toán tổng hợp và có kinh nghiệm kiểm soát số liệu toàn doanh nghiệp.",
      ],
      skills: [
        "Excel nâng cao, báo cáo tài chính, thuế doanh nghiệp, kiểm soát nội bộ.",
        "Hiểu luồng chứng từ, giá vốn, dòng tiền, công nợ, tồn kho và rủi ro sai lệch số liệu.",
        "Có năng lực rà soát số liệu của người khác, giải thích số liệu cho quản lý và phối hợp với các bộ phận.",
      ],
      tools: tools.length
        ? tools.slice(0, 8)
        : [
            "Excel nâng cao, MISA/FAST/SAP hoặc ERP doanh nghiệp.",
            "Chứng chỉ kế toán trưởng nếu hướng tới vai trò kế toán trưởng.",
            "ACCA, CPA Việt Nam, CMA là lợi thế cho các vai trò tài chính/kế toán cấp cao.",
          ],
      barriers: [
        "Dừng quá lâu ở nhập liệu hoặc một phần hành hẹp.",
        "Thiếu năng lực tổng hợp báo cáo và xử lý thuế thực tế.",
        "Không có bằng chứng từng chịu trách nhiệm về số liệu quan trọng hoặc hướng dẫn người khác.",
      ],
      authority: [
        "Được giao kiểm soát phạm vi số liệu lớn hơn, không chỉ nhập và đối chiếu phần việc cá nhân.",
        "Có quyền đề xuất chỉnh sửa quy trình chứng từ, kiểm soát rủi ro và cách phối hợp với bộ phận khác.",
        "Ở cấp quản lý, chịu trách nhiệm về tính đúng đắn của báo cáo, thời hạn nộp và chất lượng đội nhóm.",
      ],
      benefits: [
        "Thu nhập và độ ổn định thường tăng rõ khi chuyển từ phần hành hẹp sang tổng hợp/quản lý.",
        "Có tiếng nói lớn hơn trong quản trị tài chính, thuế, dòng tiền và kiểm soát nội bộ.",
        "Mở ra hướng chuyển sang tài chính doanh nghiệp, kiểm toán nội bộ, thuế hoặc quản lý tài chính.",
      ],
    };
  }

  const baseSkills = [
    ...(next.skills || []),
    ...(career.skills?.map((skill) => skill.name) || []),
    "Tư duy hệ thống, giao tiếp rõ ràng, phối hợp liên bộ phận và quản lý tiến độ.",
  ];

  return {
    experience: [
      next.insight || next.desc || `Làm chủ các nhiệm vụ cốt lõi của vai trò ${next.title}.`,
      ...listify(next.next).slice(0, 3),
      "Có ít nhất một số kết quả đo lường được: chất lượng, tiến độ, doanh thu, chi phí, năng suất hoặc độ tin cậy.",
    ].slice(0, 5),
    skills: baseSkills.slice(0, 7),
    tools: tools.length
      ? tools.slice(0, 8)
      : [
          "Phần mềm/chứng chỉ chuyên ngành theo nghề.",
          "Công cụ quản lý công việc, báo cáo, dữ liệu hoặc phần mềm chuyên ngành đang dùng trong nghề.",
        ],
    barriers: [
      "Chỉ làm tốt phần việc cá nhân nhưng chưa chứng minh được năng lực xử lý phạm vi lớn hơn.",
      "Thiếu bằng chứng kết quả cụ thể khi trao đổi thăng tiến.",
      "Không hiểu rõ kỳ vọng thật sự của cấp độ tiếp theo trong tổ chức.",
    ],
    authority: [
      "Được giao phạm vi quyết định hoặc đề xuất lớn hơn trong công việc.",
      "Có trách nhiệm theo dõi chất lượng, tiến độ hoặc kết quả của một phần việc/nhóm nhỏ.",
      `Tham gia xử lý điểm nghẽn trước khi tiến gần hơn đến ${target.title}.`,
    ],
    benefits: [
      "Thu nhập, độ tin cậy và quyền chủ động trong công việc tăng lên.",
      "Có cơ hội nhận nhiệm vụ quan trọng hơn và được nhìn nhận như nhân sự nòng cốt.",
      "Mở rộng cơ hội chuyển sang vai trò cấp cao, trưởng nhóm hoặc quản lý tùy cấu trúc tổ chức.",
    ],
  };
}
