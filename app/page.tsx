import type { Metadata } from "next";
import CareerIcon from "@/components/CareerIcons";
import type { CareerIconName } from "@/types/field";

export const metadata: Metadata = {
  title: "CareerInsight.vn | Hiểu nghề đúng hơn trước khi chọn đường đi",
  description:
    "CareerInsight.vn giúp bạn khám phá 177 nghề nghiệp, 20 lĩnh vực, so sánh lựa chọn, hiểu lộ trình thăng tiến, mức thu nhập, rủi ro AI và kỹ năng cần có.",
  alternates: {
    canonical: "https://careerinsight.vn",
  },
  openGraph: {
    title: "CareerInsight.vn | Hiểu nghề đúng hơn trước khi chọn đường đi",
    description:
      "Khám phá nghề nghiệp, so sánh lựa chọn, hiểu lộ trình thăng tiến, thu nhập, rủi ro AI và kỹ năng cần có cho từng nghề.",
    url: "https://careerinsight.vn",
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    type: "website",
  },
};

type HomeCard = [CareerIconName, string, string, string];

const hubs: HomeCard[] = [
  [
    "education",
    "Chọn nghề & Chọn trường",
    "Dành cho học sinh, phụ huynh và người đang định hướng lối đi ban đầu.",
    "/chon-nghe-chon-truong",
  ],
  [
    "sales",
    "Học việc & Xin việc",
    "Chuẩn bị kỹ năng, CV, phỏng vấn và hiểu thị trường tuyển dụng.",
    "/hoc-viec-xin-viec",
  ],
  [
    "marketing",
    "Phát triển & Thăng tiến",
    "Dành cho người muốn tăng thu nhập, lên cấp và tìm cơ hội mới.",
    "/phat-trien-nghe-nghiep",
  ],
  [
    "skilledTrades",
    "Chuyển nghề & Làm lại",
    "Phân tích nghề có thể chuyển ngang, kỹ năng cần bù và rủi ro cần biết.",
    "/chuyen-nghe",
  ],
  [
    "hr",
    "Sếp & HR",
    "Góc nhìn nhân sự, tuyển dụng, năng lực nghề và phát triển đội ngũ.",
    "/sep-va-hr",
  ],
  [
    "it",
    "Nghề nghiệp & AI",
    "Hiểu nghề nào bị AI ảnh hưởng, nghề nào cần nâng cấp kỹ năng.",
    "/nghe-nghiep-va-ai",
  ],
];

const whyCards = [
  [
    "Hồ sơ nghề rõ ràng",
    "Mỗi nghề có thông tin về công việc, kỹ năng, thu nhập, lộ trình, thị trường và câu hỏi thường gặp.",
    "#",
  ],
  [
    "So sánh trước khi quyết định",
    "Đặt các lựa chọn cạnh nhau để nhìn rõ điểm mạnh, rủi ro, áp lực và cơ hội phát triển.",
    "#",
  ],
  [
    "Hiểu tác động của AI",
    "Xem phần việc nào dễ bị tự động hóa, phần nào cần con người và kỹ năng nào nên nâng cấp.",
    "#",
  ],
];

const tools: HomeCard[] = [
  [
    "marketing",
    "So sánh 2 nghề",
    "So sánh thu nhập, áp lực, AI, độ ổn định và cơ hội phát triển.",
    "/cong-cu/so-sanh-nghe",
  ],
  [
    "skilledTrades",
    "Kế hoạch thăng tiến",
    "Chọn vị trí hiện tại và vị trí mục tiêu để nhận checklist phát triển.",
    "/cong-cu/ke-hoach-thang-tien",
  ],
  [
    "education",
    "Thư viện nghề nghiệp",
    "Tra cứu hồ sơ nghề, lộ trình, kỹ năng, vị trí việc làm và thị trường.",
    "/nghe-nghiep",
  ],
];

const careers: HomeCard[] = [
  [
    "it",
    "Phân tích dữ liệu",
    "Nghề nổi bật trong kỷ nguyên AI và chuyển đổi số.",
    "/nghe-nghiep/data-analyst",
  ],
  [
    "marketing",
    "Tiếp thị số",
    "Tăng trưởng mạnh nhờ thương mại điện tử và kinh tế số.",
    "/nghe-nghiep/digital-marketing",
  ],
  [
    "it",
    "Lập trình phần mềm",
    "Thu nhập cạnh tranh và nhu cầu tuyển dụng cao.",
    "/nghe-nghiep/lap-trinh-phan-mem",
  ],
  [
    "design",
    "Thiết kế đồ họa",
    "Kết hợp sáng tạo, công nghệ và truyền thông.",
    "/nghe-nghiep/thiet-ke-do-hoa",
  ],
  [
    "hr",
    "Tuyển dụng",
    "Nhu cầu ổn định tại hầu hết doanh nghiệp.",
    "/nghe-nghiep/tuyen-dung-talent-acquisition",
  ],
  [
    "sales",
    "Bán hàng doanh nghiệp",
    "Một trong những nhóm nghề tuyển dụng nhiều nhất.",
    "/nghe-nghiep/ban-hang-doanh-nghiep-b2b",
  ],
  [
    "health",
    "Điều dưỡng",
    "Nhân lực y tế có nhu cầu cao tại Việt Nam và quốc tế.",
    "/nghe-nghiep/dieu-duong",
  ],
  [
    "finance",
    "Kế toán doanh nghiệp",
    "Nghề nghiệp ổn định với nhu cầu tuyển dụng rộng khắp.",
    "/nghe-nghiep/ke-toan-doanh-nghiep",
  ],
];

function CardIcon({ name }: { name: CareerIconName }) {
  return (
    <span className="ci-card-icon">
      <CareerIcon name={name} size={20} />
    </span>
  );
}

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://careerinsight.vn/#organization",
        name: "CareerInsight.vn",
        url: "https://careerinsight.vn/",
        email: "contact@careerinsight.vn",
        description:
          "Nền tảng dữ liệu nghề nghiệp, định hướng học tập và phát triển sự nghiệp dành cho thị trường Việt Nam.",
      },
      {
        "@type": "WebSite",
        "@id": "https://careerinsight.vn/#website",
        url: "https://careerinsight.vn/",
        name: "CareerInsight.vn",
        publisher: {
          "@id": "https://careerinsight.vn/#organization",
        },
        inLanguage: "vi-VN",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://careerinsight.vn/tim-kiem?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "WebPage",
        "@id": "https://careerinsight.vn/#webpage",
        url: "https://careerinsight.vn/",
        name: "CareerInsight.vn | Hiểu nghề đúng hơn trước khi chọn đường đi",
        description:
          "CareerInsight.vn giúp bạn khám phá nghề nghiệp, so sánh lựa chọn, hiểu lộ trình thăng tiến, mức thu nhập, rủi ro AI, kỹ năng cần có và hướng phát triển phù hợp.",
        isPartOf: {
          "@id": "https://careerinsight.vn/#website",
        },
        inLanguage: "vi-VN",
      },
    ],
  };

  return (
    <main id="ci-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="ci-home-hero">
        <div className="ci-hero-content">
          <h1>Hiểu nghề đúng hơn trước khi chọn đường đi</h1>

          <p>
            CareerInsight.vn giúp bạn khám phá nghề nghiệp, so sánh lựa chọn,
            hiểu lộ trình thăng tiến, rủi ro AI, mức thu nhập, áp lực công việc
            và con đường phát triển phù hợp với bản thân.
          </p>

          <form className="ci-home-search" action="/tim-kiem" method="get" role="search">
            <input
              type="search"
              name="q"
              placeholder="Tìm nghề, kỹ năng, chứng chỉ hoặc lĩnh vực..."
              aria-label="Từ khóa tìm kiếm"
              required
            />
            <button type="submit">Tìm kiếm</button>
          </form>

          <div className="ci-home-quick">
            <a href="/nghe-nghiep">Khám phá nghề</a>
            <a href="/cong-cu/so-sanh-nghe">So sánh nghề</a>
            <a href="/cong-cu/ke-hoach-thang-tien">Kế hoạch thăng tiến</a>
          </div>
        </div>

        <div className="ci-hero-visual">
          <div className="ci-visual-card">
            <div className="ci-visual-head">
              <span>CareerInsight.vn</span>
              <b>Dữ liệu nghề</b>
            </div>

            <div className="ci-visual-row">
              <span>Hồ sơ nghề nghiệp</span>
              <b>177+</b>
            </div>

            <div className="ci-visual-row">
              <span>Lĩnh vực nghề nghiệp</span>
              <b>20</b>
            </div>

            <div className="ci-visual-row">
              <span>Công cụ hỗ trợ</span>
              <b>7</b>
            </div>

            <div className="ci-visual-note">
              Thu nhập, kỹ năng, lộ trình, thị trường lao động và tác động AI.
            </div>
          </div>
        </div>
      </section>

      <section className="ci-home-section">
        <div className="ci-section-head">
          <h2>Bạn đang ở giai đoạn nào?</h2>
          <p>Chọn đúng điểm bắt đầu để nhận nội dung phù hợp hơn.</p>
        </div>

        <div className="ci-hub-grid">
          {hubs.map(([icon, title, desc, url]) => (
            <a className="ci-hub-card" href={url} key={title}>
              <b className="ci-card-title">
                <CardIcon name={icon} />
                {title}
              </b>
              <p>{desc}</p>
              <small>Khám phá →</small>
            </a>
          ))}
        </div>
      </section>


<div className="ci-insight-zone">
      <section className="ci-home-section">
        <div className="ci-section-head">
          <h2>Không chỉ đọc mô tả nghề</h2>
          <p>
            CareerInsight giúp bạn nhìn nghề nghiệp bằng dữ liệu, lộ trình và
            các câu hỏi thực tế trước khi ra quyết định.
          </p>
        </div>

        <div className="ci-why-grid">
  {whyCards.map(([title, desc]) => (
    <div className="ci-why-card" key={title}>
      <b className="ci-card-title">
        {title}
      </b>

      <p>{desc}</p>
    </div>
  ))}
</div>
      </section>

      <section className="ci-home-section ci-two-col">
        <div className="ci-home-panel">
          <h2>Ra quyết định nghề nghiệp bằng dữ liệu</h2>
          <p>
            So sánh lựa chọn, lập kế hoạch thăng tiến và hiểu mình cần làm gì để
            đi từ vị trí hiện tại đến mục tiêu mới.
          </p>

          <div className="ci-tool-list">
            {tools.map(([icon, title, desc, url]) => (
              <a href={url} key={title}>
                <b className="ci-card-title">
                  <span className="ci-card-icon ci-tool-icon">
                    <CareerIcon name={icon} size={27} />
                  </span>
                  {title}
                </b>
                <small>{desc}</small>
              </a>
            ))}
          </div>
        </div>

        <div className="ci-home-panel ci-highlight-panel">
          <h2>Hiểu nghề trước khi đưa ra quyết định</h2>

          <p>
            Mỗi hồ sơ nghề được chuẩn hóa với dữ liệu về thu nhập, kỹ năng, lộ
            trình phát triển, chứng chỉ, mức độ AI ảnh hưởng và nhu cầu tuyển
            dụng trên thị trường lao động.
          </p>

          <div className="ci-highlight-features">
            <span>✓ Thu nhập & cơ hội việc làm</span>
            <span>✓ Kỹ năng & chứng chỉ</span>
            <span>✓ Lộ trình phát triển</span>
            <span>✓ Tác động của AI</span>
            <span>✓ Thị trường lao động</span>
            <span>✓ Sự thật nghề nghiệp</span>
          </div>

          <div className="ci-highlight-stats">
            <div>
              <strong>177+</strong>
              <span>Nghề nghiệp</span>
            </div>

            <div>
              <strong>20</strong>
              <span>Lĩnh vực</span>
            </div>

            <div>
              <strong>7</strong>
              <span>Công cụ</span>
            </div>
          </div>

          <a className="ci-main-btn" href="/nghe-nghiep">
            Xem 177 hồ sơ nghề
          </a>
        </div>
      </section>
</div>


      <section className="ci-home-section">
        <div className="ci-section-head">
          <h2>Khám phá các nghề phổ biến</h2>
          <p>
            Chọn một nghề để xem hồ sơ chi tiết, lộ trình phát triển và mức độ
            AI ảnh hưởng.
          </p>
        </div>

        <div className="ci-career-grid">
          {careers.map(([icon, title, desc, url]) => (
            <a href={url} className="ci-career-card" key={title}>
              <b className="ci-card-title">
                <CardIcon name={icon} />
                {title}
              </b>
              <p>{desc}</p>
              <small>Xem nghề →</small>
            </a>
          ))}
        </div>
      </section>

      <section className="ci-home-section ci-final-cta">
        <h2>Bắt đầu bằng một nghề bạn đang quan tâm</h2>
        <p>
          Chọn một nghề để xem lộ trình thăng tiến, vị trí việc làm, kỹ năng cần
          có, mức độ AI ảnh hưởng và hướng phát triển phù hợp.
        </p>
        <a href="/nghe-nghiep">Khám phá nghề nghiệp</a>
      </section>
    </main>
  );
}