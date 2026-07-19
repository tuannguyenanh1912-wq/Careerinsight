import type { Metadata } from "next";
import Link from "next/link";
import fields from "@/data/fields.json";
import JobPlanTool from "@/components/tools/job-plan/JobPlanTool";
import type { FieldIndexItem } from "@/types/job-plan";
import "@/styles/job-plan-tool.css";

const SITE_URL = "https://careerinsight.vn";
const PAGE_PATH = "/cong-cu/ke-hoach-xin-viec";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const FAQS = [
  {
    question: "Kế hoạch xin việc là gì?",
    answer:
      "Kế hoạch xin việc là danh sách các việc cần hoàn thành trước và trong quá trình ứng tuyển, chẳng hạn nghiên cứu mô tả công việc, điều chỉnh CV, chuẩn bị bằng chứng năng lực, tìm công ty phù hợp, luyện phỏng vấn và theo dõi phản hồi.",
  },
  {
    question: "Ai nên sử dụng công cụ Kế hoạch xin việc?",
    answer:
      "Công cụ phù hợp với sinh viên, người mới tốt nghiệp, người đang tìm việc, người muốn chuyển công ty và người chuyển nghề cần xác định khoảng cách giữa năng lực hiện tại với vị trí mục tiêu.",
  },
  {
    question: "Có nên ứng tuyển khi chưa đáp ứng đủ mọi yêu cầu trong JD không?",
    answer:
      "Có thể ứng tuyển khi bạn đáp ứng phần lớn yêu cầu cốt lõi và có khả năng chứng minh năng lực liên quan. Không nên chờ đến khi hoàn hảo, nhưng cũng không nên nộp hàng loạt vào những vị trí cách quá xa kinh nghiệm hiện tại.",
  },
  {
    question: "Có cần sửa CV theo từng vị trí ứng tuyển không?",
    answer:
      "Nên điều chỉnh phần giới thiệu, từ khóa, kỹ năng và trải nghiệm nổi bật theo từng nhóm vị trí. Không cần viết lại toàn bộ CV cho mỗi tin tuyển dụng, nhưng CV cần phản ánh đúng yêu cầu quan trọng của công việc.",
  },
  {
    question: "Portfolio có bắt buộc khi xin việc không?",
    answer:
      "Portfolio đặc biệt quan trọng với thiết kế, công nghệ, dữ liệu, marketing, nội dung và những nghề cần chứng minh sản phẩm đầu ra. Với nghề không yêu cầu portfolio, bạn vẫn nên chuẩn bị ví dụ công việc, tình huống hoặc kết quả cụ thể.",
  },
  {
    question: "Nên đọc bao nhiêu mô tả công việc trước khi viết CV?",
    answer:
      "Bạn nên đọc khoảng 10–15 mô tả công việc phù hợp để nhận ra những kỹ năng, công cụ, kinh nghiệm và từ khóa xuất hiện lặp lại. Đây là cơ sở tốt để điều chỉnh CV và xác định khoảng trống cần bổ sung.",
  },
  {
    question: "Làm sao biết mình đã sẵn sàng ứng tuyển?",
    answer:
      "Bạn tương đối sẵn sàng khi đã chọn đúng cấp độ vị trí, có CV phù hợp, hiểu yêu cầu công việc, có ít nhất hai bằng chứng năng lực và có thể trả lời các câu hỏi phỏng vấn cơ bản bằng ví dụ thực tế.",
  },
  {
    question: "Nên nộp bao nhiêu hồ sơ mỗi tuần?",
    answer:
      "Không có con số cố định. Chất lượng và mức phù hợp quan trọng hơn số lượng. Với nhiều người, 5–10 hồ sơ có chọn lọc mỗi tuần thường hiệu quả hơn nộp hàng chục hồ sơ giống nhau mà không theo dõi phản hồi.",
  },
  {
    question: "Công cụ có lưu tiến độ không?",
    answer:
      "Có. Các nhiệm vụ đã đánh dấu được lưu trên trình duyệt bằng localStorage. Tiến độ này chỉ tồn tại trên thiết bị và trình duyệt đang sử dụng.",
  },
  {
    question: "Kết quả của công cụ có đảm bảo nhận được việc không?",
    answer:
      "Không. Kết quả là lộ trình định hướng giúp bạn chuẩn bị có hệ thống hơn. Khả năng nhận việc còn phụ thuộc vào năng lực thực tế, chất lượng hồ sơ, thị trường tuyển dụng, doanh nghiệp và quá trình phỏng vấn.",
  },
];

export const metadata: Metadata = {
  title: "Kế hoạch xin việc theo nghề | Checklist ứng tuyển | CareerInsight.vn",
  description:
    "Đánh giá mức sẵn sàng và tạo kế hoạch xin việc theo nghề, kinh nghiệm và vị trí mục tiêu. Nhận checklist CV, kỹ năng, bằng chứng năng lực, ứng tuyển và phỏng vấn.",
  keywords: [
    "kế hoạch xin việc",
    "lập kế hoạch xin việc",
    "checklist xin việc",
    "chuẩn bị xin việc",
    "chuẩn bị CV",
    "chuẩn bị phỏng vấn",
    "ứng tuyển theo nghề",
    "tìm việc cho sinh viên",
    "lộ trình xin việc",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Kế hoạch xin việc theo nghề | CareerInsight.vn",
    description:
      "Tạo checklist và lộ trình chuẩn bị hồ sơ, năng lực, ứng tuyển và phỏng vấn theo nghề mục tiêu.",
    url: PAGE_URL,
    type: "website",
    siteName: "CareerInsight.vn",
    locale: "vi_VN",
    images: [
      {
        url: `${SITE_URL}/images/og/ke-hoach-xin-viec.jpg`,
        width: 1200,
        height: 630,
        alt: "Công cụ Kế hoạch xin việc theo nghề của CareerInsight.vn",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kế hoạch xin việc theo nghề | CareerInsight.vn",
    description:
      "Đánh giá mức sẵn sàng và nhận checklist xin việc cá nhân hóa theo nghề.",
    images: [`${SITE_URL}/images/og/ke-hoach-xin-viec.jpg`],
  },
};

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default async function JobPlanPage({
  searchParams,
}: {
  searchParams: Promise<{ career?: string }>;
}) {
  const { career = "" } = await searchParams;
  const fieldItems = fields as FieldIndexItem[];

  const validCareerSlug = fieldItems.some((field) =>
    field.careers.some((item) => item.slug === career),
  )
    ? career
    : "";

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: "Kế hoạch xin việc theo nghề",
    description:
      "Công cụ giúp đánh giá mức sẵn sàng và xây dựng checklist chuẩn bị xin việc theo nghề, kinh nghiệm và vị trí mục tiêu.",
    inLanguage: "vi-VN",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "CareerInsight.vn",
    },
    breadcrumb: {
      "@id": `${PAGE_URL}#breadcrumb`,
    },
    mainEntity: {
      "@id": `${PAGE_URL}#application`,
    },
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${PAGE_URL}#application`,
    name: "Kế hoạch xin việc",
    url: PAGE_URL,
    description:
      "Công cụ trực tuyến miễn phí giúp người dùng đánh giá mức sẵn sàng, xác định điểm yếu và tạo lộ trình xin việc theo nghề.",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Career planning tool",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript and a modern web browser",
    inLanguage: "vi-VN",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "VND",
    },
    provider: {
      "@type": "Organization",
      name: "CareerInsight.vn",
      url: SITE_URL,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${PAGE_URL}#breadcrumb`,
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
        name: "Công cụ nghề nghiệp",
        item: `${SITE_URL}/cong-cu`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Kế hoạch xin việc",
        item: PAGE_URL,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={webPageSchema} />
      <JsonLd data={softwareSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <main>
        <JobPlanTool
          fields={fieldItems}
          initialCareerSlug={validCareerSlug}
        />

        <div className="ci-job-plan-seo">
          <div className="ci-toc" aria-label="Mục lục trang">
            <b>Nội dung chính</b>
            <nav>
              <a href="#ke-hoach-xin-viec-la-gi">Kế hoạch xin việc là gì?</a>
              <a href="#cach-su-dung">Cách sử dụng</a>
              <a href="#ba-giai-doan">Ba giai đoạn chuẩn bị</a>
              <a href="#sai-lam-pho-bien">Sai lầm phổ biến</a>
              <a href="#cau-hoi-thuong-gap">Câu hỏi thường gặp</a>
            </nav>
          </div>

          <section className="ci-seo-section" id="ke-hoach-xin-viec-la-gi">
            <h2>Kế hoạch xin việc là gì?</h2>
            <p>
              Kế hoạch xin việc là một lộ trình hành động giúp bạn chuyển từ trạng
              thái muốn tìm việc sang trạng thái có thể ứng tuyển một cách có
              chuẩn bị. Một kế hoạch tốt không chỉ yêu cầu viết CV rồi nộp hồ sơ.
              Nó cần giúp bạn chọn đúng cấp độ vị trí, hiểu yêu cầu trong mô tả
              công việc, xác định kỹ năng còn thiếu, chuẩn bị bằng chứng năng lực,
              luyện phỏng vấn và theo dõi phản hồi từ thị trường tuyển dụng.
            </p>
            <p>
              CareerInsight xây dựng công cụ này theo từng nghề thay vì sử dụng
              một checklist giống nhau cho mọi người. Người ứng tuyển Data Analyst
              có thể cần chuẩn bị SQL, dashboard và case study dữ liệu; người làm
              thiết kế cần portfolio; người làm Account Management cần tình huống
              khách hàng, CRM và khả năng thương lượng. Vì vậy, nghề mục tiêu là
              cơ sở quan trọng để tạo ra một lộ trình thực tế hơn.
            </p>
          </section>

          <section className="ci-seo-section" id="cach-su-dung">
            <h2>Cách sử dụng công cụ hiệu quả</h2>
            <div className="ci-seo-copy">
              <article>
                <h3>Chọn đúng nghề và cấp độ</h3>
                <p>
                  Hãy chọn nghề cụ thể và cấp độ vị trí phù hợp với kinh nghiệm.
                  Việc ứng tuyển sai cấp độ thường làm giảm tỷ lệ phản hồi dù CV
                  không hoàn toàn yếu.
                </p>
              </article>
              <article>
                <h3>Đánh giá trung thực điểm yếu</h3>
                <p>
                  Chọn tối đa hai điểm nghẽn quan trọng nhất, chẳng hạn CV, kinh
                  nghiệm, kỹ năng, phỏng vấn hoặc khả năng tìm cơ hội phù hợp.
                </p>
              </article>
              <article>
                <h3>Hoàn thành theo điều kiện</h3>
                <p>
                  Thời gian trong kế hoạch chỉ mang tính tham khảo. Bạn nên chuyển
                  sang giai đoạn tiếp theo khi đã đạt các điều kiện hoàn thành.
                </p>
              </article>
              <article>
                <h3>Theo dõi phản hồi thực tế</h3>
                <p>
                  Ghi lại vị trí đã nộp, phiên bản CV, trạng thái hồ sơ và câu hỏi
                  phỏng vấn để biết phần nào trong chiến lược cần điều chỉnh.
                </p>
              </article>
            </div>
          </section>

          <section className="ci-seo-section" id="ba-giai-doan">
            <h2>Ba giai đoạn của một kế hoạch xin việc thực tế</h2>
            <ul className="ci-stage-overview">
              <li>
                <strong>Chuẩn bị nền tảng:</strong> nghiên cứu JD, xác định cấp độ,
                viết CV và chuẩn bị bằng chứng năng lực.
              </li>
              <li>
                <strong>Hoàn thiện hồ sơ và năng lực:</strong> xử lý khoảng trống
                kỹ năng, nhờ review CV, xây danh sách công ty và hoàn thiện hồ sơ
                trực tuyến.
              </li>
              <li>
                <strong>Ứng tuyển và phỏng vấn:</strong> nộp hồ sơ có chọn lọc,
                luyện tình huống, theo dõi phản hồi và điều chỉnh chiến lược.
              </li>
            </ul>
          </section>

          <section className="ci-seo-section" id="sai-lam-pho-bien">
            <h2>Những sai lầm phổ biến khi tìm việc</h2>
            <p>
              Nộp CV hàng loạt không đảm bảo tăng cơ hội. Nhiều ứng viên thất bại
              vì CV chỉ liệt kê nhiệm vụ, không có bằng chứng hoặc kết quả; chọn
              vị trí cao hơn nhiều so với kinh nghiệm; không nghiên cứu doanh
              nghiệp; và trả lời phỏng vấn bằng những nhận xét chung như chăm chỉ
              hay ham học hỏi nhưng không có ví dụ thực tế.
            </p>
            <p>
              Một sai lầm khác là chờ đến khi đáp ứng 100% yêu cầu mới ứng tuyển.
              Nhà tuyển dụng thường đánh giá tổng thể mức phù hợp, khả năng học và
              bằng chứng năng lực. Bạn có thể ứng tuyển khi đáp ứng phần lớn yêu
              cầu cốt lõi, nhưng cần hiểu rõ khoảng cách còn lại và biết giải thích
              cách mình sẽ bù đắp.
            </p>
          </section>

          <section
            className="ci-faq-section"
            id="cau-hoi-thuong-gap"
            aria-labelledby="faq-heading"
          >
            <h2 id="faq-heading">Câu hỏi thường gặp về kế hoạch xin việc</h2>
            <div className="ci-faq-list">
              {FAQS.map((item) => (
                <details className="ci-faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="ci-related-section">
            <h2>Khám phá thêm trên CareerInsight</h2>
            <p>
              Kết hợp công cụ này với hồ sơ nghề và các công cụ khác để đánh giá
              lựa chọn nghề nghiệp trước khi ứng tuyển.
            </p>
            <div className="ci-related-grid">
              <Link href="/nghe-nghiep">Thư viện nghề nghiệp</Link>
              <Link href="/cong-cu/so-sanh-nghe">So sánh nghề</Link>
              <Link href="/cong-cu/ke-hoach-thang-tien">Kế hoạch thăng tiến</Link>
              <Link href="/hoc-viec-xin-viec">Học việc và xin việc</Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
