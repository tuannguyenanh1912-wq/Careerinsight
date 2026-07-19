import type { Metadata } from "next";
import Link from "next/link";
import fieldsData from "@/data/fields.json";

type CareerItem = {
  slug: string;
  title: string;
  careerUrl: string;
};

type FieldItem = {
  name: string;
  slug: string;
  url: string;
  count: number;
  careers: CareerItem[];
};

const fields = fieldsData as FieldItem[];

const SITE_URL = "https://careerinsight.vn";

export const metadata: Metadata = {
  title: "Lĩnh vực nghề nghiệp | CareerInsight.vn",
  description:
    "Khám phá 20 lĩnh vực nghề nghiệp chính tại CareerInsight.vn: công nghệ, tài chính, y tế, giáo dục, xây dựng, marketing, logistics và nhiều nhóm nghề khác.",
  alternates: {
    canonical: `${SITE_URL}/linh-vuc`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Lĩnh vực nghề nghiệp | CareerInsight.vn",
    description:
      "Khám phá các nhóm lĩnh vực nghề nghiệp để hiểu bức tranh rộng trước khi đi vào từng nghề cụ thể.",
    url: `${SITE_URL}/linh-vuc`,
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lĩnh vực nghề nghiệp | CareerInsight.vn",
    description:
      "Khám phá 20 lĩnh vực nghề nghiệp chính và các nghề thuộc từng lĩnh vực.",
  },
};

const iconBySlug: Record<string, string> = {
  "xay-dung-kien-truc-noi-that": "building",
  "bat-dong-san-quan-ly-tai-san": "home",
  "cong-nghe-thong-tin-du-lieu-ai": "code",
  "marketing-kinh-te-so": "megaphone",
  "ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang": "sales",
  "tai-chinh-ke-toan-ngan-hang": "finance",
  "logistics-chuoi-cung-ung-ngoai-thuong": "logistics",
  "nhan-su-hanh-chinh-phap-ly-doanh-nghiep": "hr",
  "co-khi-che-tao-san-xuat-cong-nghiep": "factory",
  "dien-dien-tu-ban-dan-tu-dong-hoa": "electric",
  "y-te-duoc-cham-soc-suc-khoe": "health",
  "giao-duc-dao-tao": "school",
  "khach-san-nha-hang-du-lich-hang-khong": "travel",
  "nghe-thuat-truyen-thong-giai-tri": "media",
  "thiet-ke-da-phuong-tien-sang-tao-so": "design",
  "lam-dep-thoi-trang-tham-my": "beauty",
  "nong-nghiep-thuc-pham-moi-truong": "agri",
  "khoa-hoc-nghien-cuu-cong-nghe-sinh-hoc": "science",
  "nha-nuoc-cong-quyen-an-ninh": "state",
  "nghe-ky-thuat-lao-dong-tay-nghe": "trade",
};

const descriptionBySlug: Record<string, string> = {
  "xay-dung-kien-truc-noi-that":
    "Các nghề liên quan đến công trình, thiết kế không gian, nội thất, kỹ thuật xây dựng và quản lý dự án.",
  "bat-dong-san-quan-ly-tai-san":
    "Các nghề liên quan đến giao dịch, vận hành, quản lý tài sản, phát triển dự án và dịch vụ bất động sản.",
  "cong-nghe-thong-tin-du-lieu-ai":
    "Các nghề về phần mềm, hệ thống, dữ liệu, bảo mật, AI và sản phẩm công nghệ.",
  "marketing-kinh-te-so":
    "Các nghề về thương hiệu, nội dung, quảng cáo, truyền thông, tăng trưởng và hoạt động kinh doanh số.",
  "ban-hang-phat-trien-kinh-doanh-dich-vu-khach-hang":
    "Các nghề tiếp xúc khách hàng, phát triển doanh thu, chăm sóc khách hàng và mở rộng thị trường.",
  "tai-chinh-ke-toan-ngan-hang":
    "Các nghề liên quan đến dòng tiền, báo cáo, kiểm soát tài chính, ngân hàng, đầu tư và quản trị rủi ro.",
  "logistics-chuoi-cung-ung-ngoai-thuong":
    "Các nghề về vận chuyển, kho vận, mua hàng, xuất nhập khẩu, điều phối và tối ưu chuỗi cung ứng.",
  "nhan-su-hanh-chinh-phap-ly-doanh-nghiep":
    "Các nghề hỗ trợ vận hành tổ chức, quản trị con người, hành chính, tuân thủ và pháp lý nội bộ.",
  "co-khi-che-tao-san-xuat-cong-nghiep":
    "Các nghề liên quan đến máy móc, dây chuyền, gia công, sản xuất, bảo trì và cải tiến công nghiệp.",
  "dien-dien-tu-ban-dan-tu-dong-hoa":
    "Các nghề về hệ thống điện, thiết bị điện tử, điều khiển, tự động hóa, bán dẫn và vận hành kỹ thuật.",
  "y-te-duoc-cham-soc-suc-khoe":
    "Các nghề chăm sóc, điều trị, dược, xét nghiệm, phục hồi chức năng và hỗ trợ sức khỏe cộng đồng.",
  "giao-duc-dao-tao":
    "Các nghề giảng dạy, đào tạo, phát triển học liệu, tư vấn học tập và quản lý giáo dục.",
  "khach-san-nha-hang-du-lich-hang-khong":
    "Các nghề dịch vụ, vận hành, trải nghiệm khách hàng, lưu trú, ẩm thực, du lịch và hàng không.",
  "nghe-thuat-truyen-thong-giai-tri":
    "Các nghề sáng tạo nội dung, sản xuất hình ảnh, âm thanh, biểu diễn, truyền thông hình ảnh và giải trí.",
  "thiet-ke-da-phuong-tien-sang-tao-so":
    "Các nghề thiết kế đồ họa, giao diện, trải nghiệm người dùng, sản phẩm số, video và nội dung đa phương tiện.",
  "lam-dep-thoi-trang-tham-my":
    "Các nghề về chăm sóc ngoại hình, thẩm mỹ, thời trang, dịch vụ cá nhân và tư vấn phong cách.",
  "nong-nghiep-thuc-pham-moi-truong":
    "Các nghề về sản xuất nông nghiệp, thực phẩm, kiểm soát chất lượng, tài nguyên và môi trường.",
  "khoa-hoc-nghien-cuu-cong-nghe-sinh-hoc":
    "Các nghề nghiên cứu, phân tích, thí nghiệm, phát triển công nghệ và ứng dụng khoa học vào thực tế.",
  "nha-nuoc-cong-quyen-an-ninh":
    "Các nghề trong khu vực công, quản lý nhà nước, hành chính công, an ninh, trật tự và dịch vụ công.",
  "nghe-ky-thuat-lao-dong-tay-nghe":
    "Các nghề cần kỹ năng thực hành, thao tác kỹ thuật, tay nghề, kinh nghiệm hiện trường hoặc vận hành thực tế.",
};

function FieldIcon({ name }: { name: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  };

  switch (name) {
    case "building":
      return <svg {...common}><path d="M4 21V5a2 2 0 0 1 2-2h8v18" /><path d="M14 9h4a2 2 0 0 1 2 2v10" /><path d="M8 7h2M8 11h2M8 15h2M17 13h1M17 17h1" /></svg>;
    case "home":
      return <svg {...common}><path d="M3 11l9-8 9 8" /><path d="M5 10v11h14V10" /><path d="M9 21v-6h6v6" /></svg>;
    case "code":
      return <svg {...common}><path d="M16 18l6-6-6-6" /><path d="M8 6l-6 6 6 6" /></svg>;
    case "megaphone":
      return <svg {...common}><path d="M3 11v2a2 2 0 0 0 2 2h2l4 5v-5h3l7 3V6l-7 3H5a2 2 0 0 0-2 2z" /></svg>;
    case "sales":
      return <svg {...common}><path d="M4 19h16" /><path d="M6 17l4-6 4 3 4-7" /><path d="M18 7h2v2" /></svg>;
    case "finance":
      return <svg {...common}><path d="M4 19h16" /><path d="M6 17V9" /><path d="M12 17V5" /><path d="M18 17v-6" /></svg>;
    case "logistics":
      return <svg {...common}><path d="M3 7h11v10H3z" /><path d="M14 11h4l3 3v3h-7z" /><circle cx="7" cy="19" r="2" /><circle cx="18" cy="19" r="2" /></svg>;
    case "hr":
      return <svg {...common}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case "factory":
      return <svg {...common}><path d="M3 21V9l6 4V9l6 4V9l6 4v8z" /><path d="M7 17h2M12 17h2M17 17h2" /></svg>;
    case "electric":
      return <svg {...common}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>;
    case "health":
      return <svg {...common}><path d="M12 21s-8-5.2-8-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.8-8 11-8 11z" /></svg>;
    case "school":
      return <svg {...common}><path d="M3 8l9-5 9 5-9 5-9-5z" /><path d="M7 10v5c0 2 2 4 5 4s5-2 5-4v-5" /></svg>;
    case "travel":
      return <svg {...common}><path d="M10 21h4" /><path d="M12 17v4" /><path d="M5 17h14l-2-10H7z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /></svg>;
    case "media":
      return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M10 9l5 3-5 3z" /></svg>;
    case "design":
      return <svg {...common}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></svg>;
    case "beauty":
      return <svg {...common}><path d="M12 3c3 4 6 6 6 10a6 6 0 0 1-12 0c0-4 3-6 6-10z" /><path d="M9 14c1 1 5 1 6 0" /></svg>;
    case "agri":
      return <svg {...common}><path d="M12 21V9" /><path d="M12 9c-4 0-7-2-8-6 4 0 7 2 8 6z" /><path d="M12 13c4 0 7-2 8-6-4 0-7 2-8 6z" /></svg>;
    case "science":
      return <svg {...common}><path d="M10 2v6L5 19a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3L14 8V2" /><path d="M8 2h8" /><path d="M7 16h10" /></svg>;
    case "state":
      return <svg {...common}><path d="M3 10l9-6 9 6" /><path d="M5 10h14" /><path d="M6 10v9M10 10v9M14 10v9M18 10v9" /><path d="M4 21h16" /></svg>;
    case "trade":
      return <svg {...common}><path d="M14 7l3 3-8 8H6v-3z" /><path d="M16 5l3 3" /><path d="M4 21h16" /></svg>;
    default:
      return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="M16 8l-2.5 5.5L8 16l2.5-5.5L16 8z" /></svg>;
  }
}

function CompassIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M16 8l-2.5 5.5L8 16l2.5-5.5L16 8z" />
    </svg>
  );
}

export default function FieldsPage() {
  const totalCareers = fields.reduce((sum, field) => sum + field.count, 0);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Lĩnh vực nghề nghiệp",
      description:
        "Danh sách các lĩnh vực nghề nghiệp chính trên CareerInsight.vn.",
      url: `${SITE_URL}/linh-vuc`,
      inLanguage: "vi-VN",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: fields.length,
        itemListElement: fields.map((field, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: field.name,
          url: `${SITE_URL}${field.url}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Trang chủ",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Lĩnh vực nghề nghiệp",
          item: `${SITE_URL}/linh-vuc`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "CareerInsight.vn có bao nhiêu lĩnh vực nghề nghiệp?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `CareerInsight.vn hiện có ${fields.length} lĩnh vực nghề nghiệp chính.`,
          },
        },
        {
          "@type": "Question",
          name: "Nên bắt đầu từ lĩnh vực hay từ nghề cụ thể?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nếu chưa biết nghề cụ thể, bạn nên bắt đầu từ lĩnh vực gần với sở thích, năng lực và môi trường làm việc mong muốn.",
          },
        },
      ],
    },
  ];

  return (
    <main id="ci-fields">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="ci-fields-hero">
        <div className="ci-fields-hero-left">
          <h1>Lĩnh vực nghề nghiệp</h1>

          <p>
            Khám phá các nhóm lĩnh vực nghề nghiệp để hiểu bức tranh rộng trước
            khi đi vào từng nghề cụ thể. Mỗi lĩnh vực giúp bạn nhìn rõ các hướng
            việc làm, môi trường làm việc, kỹ năng thường gặp và các nghề có thể
            phát triển lâu dài.
          </p>

          <div className="ci-hero-actions">
            <Link href="/cong-cu/dinh-huong-nghe-nghiep" className="ci-main-btn">
              <CompassIcon />
              Tìm nghề phù hợp với bạn
            </Link>

            <Link href="/nghe-nghiep" className="ci-sub-btn">
              Xem thư viện nghề
            </Link>
          </div>
        </div>

        <div className="ci-fields-hero-right">
          <div className="ci-summary-card">
            <div>
              <span>{fields.length}</span>
              <p>lĩnh vực nghề nghiệp chính</p>
            </div>
            <div>
              <span>{totalCareers}</span>
              <p>hồ sơ nghề trong thư viện</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ci-fields-section">
        <div className="ci-section-head">
          <h2>Chọn một lĩnh vực để bắt đầu</h2>
          <p>
            Nếu bạn chưa biết nghề cụ thể, hãy bắt đầu từ lĩnh vực gần với sở
            thích, năng lực, điều kiện học tập hoặc môi trường làm việc bạn mong
            muốn.
          </p>
        </div>

        <div className="ci-fields-grid">
          {fields.map((field) => (
            <Link key={field.slug} className="ci-field-card" href={field.url}>
              <b>
                <span className="ci-card-icon">
                  <FieldIcon name={iconBySlug[field.slug]} />
                </span>
                <span>{field.name}</span>
              </b>
              <p>{descriptionBySlug[field.slug]}</p>
              <small>
                {field.count} nghề · Xem lĩnh vực →
              </small>
            </Link>
          ))}
        </div>
      </section>

      <section className="ci-fields-section ci-final-cta">
        <h2>Chưa biết nên bắt đầu từ lĩnh vực nào?</h2>
        <p>
          Nếu bạn đang phân vân giữa nhiều hướng đi, hãy làm bài định hướng
          trước. CareerInsight sẽ gợi ý những nghề phù hợp để bạn quay lại khám
          phá lĩnh vực liên quan.
        </p>
        <Link href="/cong-cu/dinh-huong-nghe-nghiep">
          <CompassIcon />
          Tìm nghề phù hợp với bạn
        </Link>
      </section>
    </main>
  );
}