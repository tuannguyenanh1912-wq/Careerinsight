import type { CompanyContext, FieldOption, HiringLevel, HiringPain, HiringProfile, JdReview, CareerOption } from "@/types/hiring-plan";

const LEVEL_WEIGHT: Record<HiringLevel, number> = { intern:-12, junior:-5, mid:4, senior:16, lead:22 };
const COMPANY_WEIGHT: Record<CompanyContext, number> = { startup:8, sme:3, corporate:-3, factory:0, agency:5 };

export function calculateHiringDifficulty(profile:HiringProfile, level:HiringLevel, company:CompanyContext, pain:HiringPain) {
  let score=42+LEVEL_WEIGHT[level]+COMPANY_WEIGHT[company];
  if(company==="factory"&&profile.family==="technical") score-=5;
  if(profile.family==="digital") score+=10;
  if(profile.family==="technical") score+=6;
  if(pain==="source") score+=10; if(pain==="offer") score+=12; if(pain==="screen") score+=6;
  score=Math.max(18,Math.min(92,score));
  const reasons:string[]=[];
  if(level==="senior"||level==="lead") reasons.push("Ứng viên phù hợp thường đang có việc và ít chủ động ứng tuyển.");
  if(profile.family==="digital") reasons.push("Thị trường cạnh tranh cao về kỹ năng cập nhật và mức đãi ngộ.");
  if(profile.family==="technical") reasons.push("Năng lực thực tế khó xác minh chỉ qua CV, cần case hoặc bài kiểm tra chuyên môn.");
  if(company==="startup") reasons.push("Startup phải cạnh tranh với doanh nghiệp lớn về độ ổn định, thương hiệu và phúc lợi.");
  if(pain==="offer") reasons.push("Điểm nghẽn hiện tại nằm ở tốc độ phản hồi hoặc sức cạnh tranh của offer.");
  if(pain==="source") reasons.push("Nguồn hồ sơ thụ động chưa đủ, cần sourcing chủ động và referral.");
  let label="Trung bình",time="2–5 tuần",note="Có thể tuyển được nếu JD rõ, kênh tìm ứng viên phù hợp và quy trình phản hồi nhanh.";
  if(score<35){label="Dễ hơn trung bình";time="1–3 tuần";note="Vị trí không quá hiếm hoặc cấp độ chưa quá cao.";}
  else if(score>=65){label="Khó";time="6–10 tuần";note="Nên chuẩn hóa JD, sourcing, phỏng vấn và offer trước khi mở tuyển rộng.";}
  return {score,label,time,note,reasons:reasons.slice(0,4)};
}

export function getPainContent(pain:HiringPain):[string,string]{return ({
 jd:["Làm rõ JD trước","Tách rõ kết quả đầu ra, tiêu chí bắt buộc và tiêu chí có thể đào tạo."],
 source:["Mở rộng nguồn ứng viên","Kết hợp đăng tuyển, tìm chủ động, referral và cộng đồng nghề."],
 screen:["Thiết kế bước sàng lọc","Dùng checklist và case ngắn để phân biệt ứng viên phù hợp."],
 interview:["Chuẩn hóa phỏng vấn","Dùng câu hỏi theo năng lực, case thực tế và thang điểm thống nhất."],
 offer:["Tối ưu offer","Rút ngắn phản hồi, làm rõ thu nhập, lộ trình và giá trị công việc."]
 } as Record<HiringPain,[string,string]>)[pain];}

export function buildSuggestedJd(field:FieldOption, role:CareerOption, levelLabel:string, companyLabel:string, profile:HiringProfile){
 const k=role.knowledge; const tasks=(k?.tasks?.length?k.tasks:[`Thực hiện các công việc chuyên môn của ${role.title}.`,`Phối hợp với các bộ phận liên quan để đảm bảo tiến độ và chất lượng.`,`Theo dõi, báo cáo kết quả và đề xuất cải thiện.`]).slice(0,5);
 const skills=[...(k?.skills||[]),...profile.skills].filter((x,i,a)=>a.indexOf(x)===i).slice(0,7);
 const tools=(k?.tools||[]).slice(0,6);
 return `TIN TUYỂN DỤNG: ${role.title}\n\n1. Mục tiêu vị trí\nĐảm nhiệm vai trò ${role.title} ở cấp độ ${levelLabel}, tạo ra kết quả rõ ràng trong môi trường ${companyLabel}.\n\n2. Nhiệm vụ chính\n- ${tasks.join("\n- ")}\n\n3. Yêu cầu năng lực\n- ${skills.join("\n- ")}\n${tools.length?`\n4. Công cụ / nền tảng ưu tiên\n- ${tools.join("\n- ")}\n`:""}\n5. Cách đánh giá\n- CV cần nêu rõ phạm vi công việc, vai trò cá nhân và kết quả đo lường được.\n- Ứng viên thực hiện một bài test hoặc case ngắn liên quan trực tiếp đến công việc.\n\n6. Quyền lợi và môi trường\n- Thu nhập, phúc lợi và phạm vi trách nhiệm trao đổi theo năng lực.\n- Có mục tiêu thử việc và tiêu chí đánh giá minh bạch.\n\n7. Cách ứng tuyển\nGửi CV và sản phẩm/dự án liên quan nếu có.`;
}

export function reviewJd(text:string):JdReview|null{
 if(!text.trim()) return null; const t=text.toLowerCase(); let score=35; const strengths:string[]=[],missing:string[]=[],recommendations:string[]=[];
 const checks:[RegExp,string,string,number][]=[[/mô tả|nhiệm vụ|trách nhiệm/,"Có mô tả công việc","Mô tả công việc",15],[/yêu cầu|kỹ năng|kinh nghiệm/,"Có yêu cầu ứng viên","Yêu cầu ứng viên",15],[/lương|thu nhập|salary/,"Có thông tin thu nhập","Mức lương hoặc khoảng thu nhập",10],[/quyền lợi|phúc lợi|benefit/,"Có quyền lợi","Quyền lợi và phúc lợi",8],[/kpi|mục tiêu|kết quả/,"Có kết quả đầu ra","KPI hoặc kết quả đầu ra",10],[/địa điểm|location|làm việc tại/,"Có địa điểm làm việc","Địa điểm hoặc hình thức làm việc",6],[/báo cáo cho|reporting|quản lý trực tiếp/,"Có tuyến báo cáo","Tuyến báo cáo",6],[/thử việc|30 ngày|60 ngày|90 ngày/,"Có kỳ vọng thử việc","Mục tiêu thử việc",5]];
 for(const [r,ok,miss,pts] of checks){if(r.test(t)){score+=pts;strengths.push(ok);}else missing.push(miss);} score=Math.min(100,score);
 if(missing.includes("Mức lương hoặc khoảng thu nhập")) recommendations.push("Bổ sung khoảng thu nhập để giảm hồ sơ không phù hợp và tăng tỷ lệ phản hồi.");
 if(missing.includes("KPI hoặc kết quả đầu ra")) recommendations.push("Đổi các câu mô tả chung thành 3–5 kết quả ứng viên phải tạo ra.");
 if(missing.includes("Mục tiêu thử việc")) recommendations.push("Nêu kỳ vọng trong 30–60 ngày đầu để ứng viên hiểu tiêu chuẩn thành công.");
 return {score,strengths:strengths.slice(0,5),missing:missing.slice(0,6),recommendations:recommendations.slice(0,3)};
}

export function buildInterviewQuestions(role:CareerOption, profile:HiringProfile, level:HiringLevel){
 const skills=[...(role.knowledge?.skills||[]),...profile.skills].filter((x,i,a)=>a.indexOf(x)===i).slice(0,4);
 const qs=skills.map(s=>`Hãy kể một tình huống thực tế bạn đã sử dụng ${s}. Bạn chịu trách nhiệm phần nào và kết quả ra sao?`);
 qs.push(`Với một nhiệm vụ quan trọng của ${role.title}, bạn sẽ bắt đầu từ đâu và đo chất lượng bằng chỉ số nào?`);
 qs.push("Hãy kể một lần công việc không đạt kỳ vọng. Bạn phát hiện nguyên nhân và điều chỉnh như thế nào?");
 if(level==="senior"||level==="lead") qs.push("Bạn đã hướng dẫn, ra quyết định hoặc ảnh hưởng đến đồng nghiệp và các bên liên quan như thế nào?");
 return [...qs,...(profile.interviewQuestions||[])].slice(0,8);
}

export function buildSourcing(profile:HiringProfile){
 if(profile.sourcing?.length) return profile.sourcing;
 const weights=[35,25,20,12,8]; return profile.channels.slice(0,5).map((name,i)=>({name,weight:weights[i]||5,note:i===0?"Kênh ưu tiên để tạo nguồn chính":i===1?"Dùng cho tìm kiếm chủ động":"Kênh bổ trợ và kiểm chứng thị trường"}));
}
