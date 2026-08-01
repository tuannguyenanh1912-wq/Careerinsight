import Link from "next/link";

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

const fieldDescriptions: Record<string, string> = {
  "xay-dung-kien-truc-noi-that":
    "Lĩnh vực dành cho người quan tâm đến công trình, không gian sống, hạ tầng, kỹ thuật xây dựng, thiết kế và quản lý thi công. Nhóm nghề này có cả công việc hiện trường, văn phòng kỹ thuật, thiết kế, quản lý chất lượng, an toàn và mô hình số như BIM.",
};

const careerDescriptions: Record<string, string> = {
  "thi-cong-hien-truong":
    "Phù hợp với người thích môi trường thực tế, theo sát công trình, phối hợp đội nhóm và xử lý vấn đề tại hiện trường.",
  "qs-quan-ly-khoi-luong-chi-phi-xay-dung":
    "Phù hợp với người cẩn thận, giỏi số liệu, bóc tách khối lượng, kiểm soát chi phí và làm việc với hồ sơ dự toán.",
  "qaqc-xay-dung":
    "Phù hợp với người kỹ tính, chú ý tiêu chuẩn, kiểm tra chất lượng vật liệu, quy trình thi công và nghiệm thu công trình.",
  "hse-cong-trinh":
    "Phù hợp với người quan tâm đến an toàn, quy trình, phòng ngừa rủi ro và bảo vệ sức khỏe người lao động tại công trường.",
  bim:
    "Phù hợp với người thích mô hình số, phối hợp thiết kế, quản lý dữ liệu công trình và ứng dụng công nghệ trong xây dựng.",
  "thiet-ke-ket-cau":
    "Phù hợp với người có tư duy kỹ thuật, tính toán tốt, hiểu tải trọng, vật liệu và đảm bảo công trình an toàn về kết cấu.",
  "giam-sat-cong-trinh":
    "Phù hợp với người có khả năng theo dõi tiến độ, kiểm tra thi công, phối hợp các bên và xử lý tình huống tại công trình.",
  "kien-truc-su":
    "Phù hợp với người có tư duy không gian, thẩm mỹ, khả năng thiết kế và kết nối nhu cầu sử dụng với giải pháp kiến trúc.",
  "thiet-ke-noi-that":
    "Phù hợp với người yêu thích không gian sống, vật liệu, màu sắc, công năng sử dụng và trải nghiệm trong nhà.",
  "thiet-ke-canh-quan":
    "Phù hợp với người quan tâm đến không gian ngoài trời, cây xanh, môi trường, cảnh quan đô thị và trải nghiệm cộng đồng.",
  "trac-dia":
    "Phù hợp với người thích đo đạc, dữ liệu không gian, bản đồ, tọa độ và làm việc gắn với hiện trường hoặc hạ tầng.",
  "quy-hoach-do-thi":
    "Phù hợp với người quan tâm đến phát triển đô thị, sử dụng đất, hạ tầng, giao thông, không gian công cộng và chính sách quy hoạch.",
  "ky-su-co-dien-cong-trinh":
    "Phù hợp với người thích hệ thống kỹ thuật trong công trình như điện, nước, điều hòa, thông gió, phòng cháy và vận hành tòa nhà.",
};

const guidesByField: Record<
  string,
  {
    intro: string;
    groups: {
      title: string;
      description: string;
    }[];
  }
> = {
  "xay-dung-kien-truc-noi-that": {
    intro:
      "Cùng thuộc xây dựng – kiến trúc – nội thất nhưng mỗi hướng có môi trường làm việc rất khác nhau. Người thích công trường, người mạnh về số liệu, người thiên về thiết kế và người thích hệ thống kỹ thuật nên chọn lộ trình khác nhau.",
    groups: [
      {
        title: "Hướng hiện trường",
        description:
          "Phù hợp với thi công hiện trường, giám sát công trình, HSE, QAQC, trắc địa và kỹ sư cơ điện công trình.",
      },
      {
        title: "Hướng thiết kế",
        description:
          "Phù hợp với kiến trúc sư, thiết kế kết cấu, thiết kế nội thất, thiết kế cảnh quan và quy hoạch đô thị.",
      },
      {
        title: "Hướng quản lý kỹ thuật – dữ liệu",
        description:
          "Phù hợp với QS, BIM, QAQC và các vị trí cần phối hợp hồ sơ, chi phí, mô hình, tiêu chuẩn và dữ liệu công trình.",
      },
    ],
  },
};

function CompassIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M16 8l-2.5 5.5L8 16l2.5-5.5L16 8z" />
    </svg>
  );
}

function LibraryIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5h6v2" />
      <path d="M3 12h18" />
    </svg>
  );
}

function getFieldDescription(field: FieldItem) {
  return (
    fieldDescriptions[field.slug] ||
    `Lĩnh vực ${field.name} bao gồm nhiều nghề có môi trường làm việc, yêu cầu kỹ năng và lộ trình phát triển khác nhau. Hãy bắt đầu từ danh sách nghề bên dưới để xem từng hồ sơ nghề chi tiết.`
  );
}

function getCareerDescription(career: CareerItem, field: FieldItem) {
  return (
    careerDescriptions[career.slug] ||
    `Tìm hiểu công việc chính, kỹ năng cần có, lộ trình phát triển và mức độ phù hợp của nghề ${career.title} trong lĩnh vực ${field.name}.`
  );
}

function getGuides(field: FieldItem) {
  return (
    guidesByField[field.slug] || {
      intro: `Trong lĩnh vực ${field.name}, mỗi nghề có môi trường làm việc, mức độ áp lực và lộ trình phát triển khác nhau. Bạn nên so sánh các nghề theo kỹ năng, sở thích, điều kiện học tập và mục tiêu dài hạn.`,
      groups: [
        {
          title: "Hướng chuyên môn",
          description:
            "Phù hợp với người muốn phát triển sâu năng lực nghề nghiệp, kỹ năng kỹ thuật hoặc nghiệp vụ cốt lõi.",
        },
        {
          title: "Hướng vận hành – quản lý",
          description:
            "Phù hợp với người có khả năng phối hợp đội nhóm, quản lý tiến độ, quy trình, chất lượng và hiệu quả công việc.",
        },
        {
          title: "Hướng chuyển ngang",
          description:
            "Phù hợp với người muốn mở rộng sang nghề gần kề trong cùng lĩnh vực hoặc sang lĩnh vực có kỹ năng liên quan.",
        },
      ],
    }
  );
}

export default function FieldDetailPage({ field }: { field: FieldItem }) {
  const guides = getGuides(field);

  return (
    <main id="ci-field-page">
     <section className="ci-field-hero">
  <div className="ci-field-hero-left">

    <div className="ci-page-breadcrumb">
      <Link href="/linh-vuc" className="ci-page-breadcrumb-badge">
        Lĩnh vực nghề nghiệp
      </Link>

      <span className="ci-page-breadcrumb-dot">•</span>

      <span className="ci-page-breadcrumb-current">
        {field.name}
      </span>
    </div>

    <h1>{field.name}</h1>

    <p>{getFieldDescription(field)}</p>

          <div className="ci-hero-actions">
            <Link href="/cong-cu/dinh-huong-nghe-nghiep" className="ci-main-btn">
              <CompassIcon />
              Tìm nghề phù hợp với bạn
            </Link>

            <Link href="/linh-vuc" className="ci-sub-btn">
              <LibraryIcon />
              Xem tất cả lĩnh vực
            </Link>
          </div>
        </div>

        <div className="ci-field-hero-right">
          <div className="ci-summary-card">
            <div>
              <span>{field.careers.length}</span>
              <p>nghề trong lĩnh vực</p>
            </div>
            <div>
              <span>3</span>
              <p>nhóm hướng chính để cân nhắc khi chọn nghề</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ci-field-section">
        <div className="ci-section-head">
          <h2>Các nghề trong lĩnh vực này</h2>
          <p>
            Danh sách dưới đây giúp bạn đi từ nhóm nghề rộng sang từng hồ sơ
            nghề cụ thể. Mỗi nghề nên được xem xét theo môi trường làm việc, áp
            lực, kỹ năng cần có, lộ trình phát triển và mức độ phù hợp với tính
            cách cá nhân.
          </p>
        </div>

        <div className="ci-career-grid">
          {field.careers.map((career) => (
            <Link
              key={career.slug}
              className="ci-career-card"
              href={career.careerUrl}
            >
              <b>
                <span className="ci-card-icon">
                  <BriefcaseIcon />
                </span>
                <span>{career.title}</span>
              </b>

              <p>{getCareerDescription(career, field)}</p>

              <small>Xem hồ sơ nghề →</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="ci-field-section ci-guide-section">
        <div className="ci-section-head">
          <h2>Nên chọn hướng nào trong lĩnh vực này?</h2>
          <p>{guides.intro}</p>
        </div>

        <div className="ci-guide-grid">
          {guides.groups.map((group) => (
            <div className="ci-guide-card" key={group.title}>
              <b>{group.title}</b>
              <p>{group.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ci-field-section ci-final-cta">
        <h2>Chưa chắc mình hợp nghề nào trong lĩnh vực này?</h2>
        <p>
          Nếu bạn đang phân vân giữa nhiều nghề trong lĩnh vực {field.name}, hãy
          làm bài định hướng để xem nhóm nghề nào phù hợp hơn với tính cách,
          năng lực và mục tiêu phát triển của bạn.
        </p>

        <Link href="/cong-cu/dinh-huong-nghe-nghiep">
          <CompassIcon />
          Tìm nghề phù hợp với bạn
        </Link>
      </section>
    </main>
  );
}