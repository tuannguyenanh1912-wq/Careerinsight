import type { AiCareerProfile, AiCareerResult, CareerLevel, WorkType } from "./types";

const workImpact: Record<WorkType, number> = {
  routine: 22,
  analysis: 15,
  people: -9,
  creative: 13,
  field: -15,
};

const levelImpact: Record<CareerLevel, number> = {
  student: 10,
  junior: 7,
  mid: 1,
  senior: -7,
  lead: -12,
};

const readinessBase: Record<CareerLevel, number> = {
  student: 36,
  junior: 43,
  mid: 55,
  senior: 64,
  lead: 70,
};

const aiLevelScore: Record<string, number> = {
  "rất cao": 88,
  cao: 76,
  "trung bình – cao": 67,
  "trung bình - cao": 67,
  "trung bình": 55,
  "trung bình – thấp": 43,
  "trung bình - thấp": 43,
  thấp: 30,
  "rất thấp": 18,
};

const clamp = (value: number, min = 10, max = 95) =>
  Math.max(min, Math.min(max, Math.round(value)));

function profileBase(profile?: AiCareerProfile) {
  if (!profile?.ai.length) return 52;
  return (
    profile.ai.reduce(
      (total, [, level]) => total + (aiLevelScore[level.trim().toLowerCase()] ?? 55),
      0,
    ) / profile.ai.length
  );
}

function impactLabel(score: number) {
  if (score < 35) return "Thấp";
  if (score < 55) return "Vừa phải";
  if (score < 75) return "Cao";
  return "Rất cao";
}

const genericAi: Record<WorkType, string[]> = {
  routine: ["Chuẩn hóa biểu mẫu và dữ liệu", "Tạo email, biên bản và báo cáo nháp", "Nhắc việc và theo dõi trạng thái"],
  analysis: ["Tổng hợp dữ liệu và tạo báo cáo ban đầu", "Phát hiện mẫu và bất thường", "Làm sạch và kiểm tra logic dữ liệu"],
  people: ["Chuẩn bị nội dung trước cuộc họp", "Tóm tắt trao đổi và cam kết", "Gợi ý kịch bản giao tiếp"],
  creative: ["Tạo ý tưởng và bản nháp", "Biến đổi nội dung sang nhiều định dạng", "Hỗ trợ nghiên cứu tham khảo"],
  field: ["Tra cứu hướng dẫn và checklist", "Ghi nhận, tổng hợp nhật ký hiện trường", "Hỗ trợ kiểm tra hồ sơ"],
};

const genericHuman: Record<WorkType, string[]> = {
  routine: ["Xử lý ngoại lệ", "Chịu trách nhiệm với kết quả", "Hiểu bối cảnh thực tế"],
  analysis: ["Đặt đúng câu hỏi", "Diễn giải kết quả", "Ra quyết định"],
  people: ["Xây dựng lòng tin", "Thương lượng", "Xử lý cảm xúc"],
  creative: ["Định hướng sáng tạo", "Gu thẩm mỹ", "Hiểu sâu đối tượng"],
  field: ["Tay nghề thực tế", "An toàn", "Xử lý sự cố tại chỗ"],
};

export function evaluateAiCareer(input: {
  profile?: AiCareerProfile;
  workType: WorkType;
  level: CareerLevel;
  mainTask: WorkType;
}): AiCareerResult {
  const impactScore = clamp(
    profileBase(input.profile) +
      workImpact[input.workType] * 0.62 +
      workImpact[input.mainTask] * 0.38 +
      levelImpact[input.level],
  );
  const opportunityScore = clamp(54 + Math.max(0, impactScore - 42) * 0.72);
  const readinessScore = clamp(
    readinessBase[input.level] - Math.max(0, impactScore - 55) * 0.27,
  );

  const aiCanDo = input.profile?.ai.length
    ? input.profile.ai
        .filter(([, level]) => (aiLevelScore[level.toLowerCase()] ?? 55) >= 50)
        .map(([task, , explanation]) => `${task}: ${explanation}`)
        .slice(0, 5)
    : genericAi[input.workType];

  const humanValue = input.profile?.survival.length
    ? input.profile.survival.slice(0, 5)
    : genericHuman[input.mainTask];

  const reasons = input.profile?.ai.length
    ? input.profile.ai.slice(0, 4).map(([task, level]) => `${task} có mức tác động ${level.toLowerCase()}.`)
    : [
        "Tính chất công việc có tỷ trọng tác vụ mà AI có thể hỗ trợ.",
        "Cấp độ hiện tại ảnh hưởng đến tỷ trọng thao tác và trách nhiệm ra quyết định.",
        "Điểm số phản ánh phần việc thay đổi, không phải xác suất nghề biến mất.",
      ];

  const confidenceLabel: AiCareerResult["confidenceLabel"] =
    (input.profile?.ai.length ?? 0) >= 4 && (input.profile?.forecast.length ?? 0) >= 2
      ? "Cao"
      : (input.profile?.ai.length ?? 0) >= 2
        ? "Khá"
        : "Trung bình";

  return {
    impactScore,
    impactLabel: impactLabel(impactScore),
    opportunityScore,
    readinessScore,
    confidenceLabel,
    summary:
      impactScore >= 75
        ? "AI có thể thay đổi mạnh cách thực hiện nhiều phần việc. Lợi thế thuộc về người biết dùng AI, kiểm soát chất lượng và nâng cấp vai trò."
        : impactScore >= 55
          ? "AI sẽ rút ngắn một phần đáng kể công việc, nhưng chuyên môn và trách nhiệm con người vẫn giữ vai trò trung tâm."
          : "AI chủ yếu đóng vai trò trợ lý tăng năng suất; kinh nghiệm thực tế và xử lý ngoại lệ vẫn là lợi thế lớn.",
    reasons,
    aiCanDo,
    humanValue,
    skillsToBuild: input.profile?.skills.slice(0, 6) ?? ["Kiểm tra kết quả AI", "Thiết kế workflow", "Phân tích dữ liệu", "Ra quyết định", "Giao tiếp đa bên"],
    recommendedTools: input.profile?.tools.slice(0, 6) ?? ["ChatGPT", "Microsoft Copilot", "Google Gemini", "Notion AI"],
    timeline: [
      { label: "1–2 năm", score: clamp(impactScore - 8), description: "AI tăng tốc tác vụ chuẩn bị, lặp lại và tạo bản nháp." },
      { label: "3–5 năm", score: impactScore, description: "Quy trình thay đổi rõ; kiểm duyệt và phối hợp trở nên quan trọng." },
      { label: "5–10 năm", score: clamp(impactScore + 10), description: "Vai trò dịch chuyển sang thiết kế quy trình, giám sát và ra quyết định." },
    ],
    roadmap: [
      { period: "30 ngày", title: "Nhận diện tác vụ", description: "Chọn một việc lặp lại, ít rủi ro để thử AI hỗ trợ." },
      { period: "60 ngày", title: "Tạo quy trình", description: "Tạo mẫu yêu cầu và tiêu chí kiểm tra kết quả." },
      { period: "90 ngày", title: "Đo hiệu quả", description: "So sánh thời gian, chất lượng và tỷ lệ lỗi." },
      { period: "180 ngày", title: "Nâng cấp vai trò", description: "Dịch chuyển sang phân tích, kiểm duyệt và chịu trách nhiệm kết quả." },
    ],
  };
}
