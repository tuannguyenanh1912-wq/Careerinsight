export function downloadGrowthPdf() {
  const printable = document.getElementById("resultPanel");

  if (!printable) {
    alert("Vui lòng tạo kế hoạch thăng tiến trước khi tải PDF.");
    return;
  }

  const printWindow = window.open("", "_blank", "width=1100,height=800");

  if (!printWindow) {
    alert("Trình duyệt đang chặn cửa sổ in. Vui lòng cho phép popup để tải PDF.");
    return;
  }

  const html = `
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <title>Kế hoạch thăng tiến nghề nghiệp</title>
  <style>
    @page {
      size: A4;
      margin: 18mm 14mm 20mm;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      font-family: Arial, sans-serif;
      color: #111827;
      line-height: 1.55;
      background: #fff;
    }

    .pdf-page {
      max-width: 780px;
      margin: 0 auto;
    }

    .pdf-header {
      border-bottom: 2px solid #cf3f74;
      padding-bottom: 14px;
      margin-bottom: 22px;
    }

    .pdf-brand {
      color: #9f2958;
      font-weight: 800;
      font-size: 18px;
      margin-bottom: 8px;
    }

    h1 {
      font-size: 30px;
      line-height: 1.2;
      margin: 0;
    }

    h2 {
      font-size: 22px;
      margin: 24px 0 10px;
      page-break-after: avoid;
    }

    h3 {
      font-size: 18px;
      margin: 18px 0 8px;
      page-break-after: avoid;
    }

    p {
      margin: 0 0 10px;
    }

    ul {
      margin: 8px 0 14px;
      padding-left: 22px;
    }

    li {
      margin: 5px 0;
    }

    .ci-form-actions,
    .ci-footer-actions,
    .ci-context-row,
    button,
    .ci-main-btn,
    .ci-sub-btn,
    .ci-link-btn {
      display: none !important;
    }

    .ci-result-wrap,
    .ci-result-hero,
    .ci-result-module,
    .ci-info-box,
    .ci-phase-card,
    .ci-metric-card {
      border: 1px solid #ead8e2;
      border-radius: 14px;
      padding: 16px;
      margin: 14px 0;
      background: #fff;
      box-shadow: none !important;
      page-break-inside: avoid;
    }

    .ci-result-wrap {
      border: none;
      padding: 0;
      margin: 0;
    }

    .ci-grid-2,
    .ci-grid-3,
    .ci-metric-row,
    .ci-phase-grid,
    .ci-next-card-v7 {
      display: block !important;
    }

    .ci-ladder-arc svg,
    .ci-ladder-track-v7,
    .ci-ladder-vertical:before {
      display: none !important;
    }

    .ci-ladder-card-v7,
    .ci-ladder-v-card {
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 12px;
      margin: 8px 0;
      page-break-inside: avoid;
    }

    .ci-ladder-role,
    .ci-kicker,
    .ci-chip,
    .ci-phase-label {
      font-size: 12px;
      font-weight: 700;
      color: #9f2958;
    }

    .ci-ladder-income,
    .ci-big-number {
      color: #047857 !important;
      font-weight: 800;
    }

    .pdf-footer {
      position: fixed;
      bottom: 8mm;
      left: 14mm;
      right: 14mm;
      border-top: 1px solid #e5e7eb;
      padding-top: 6px;
      font-size: 11px;
      color: #6b7280;
      display: flex;
      justify-content: space-between;
    }

    .pdf-footer:after {
      content: "Trang " counter(page);
    }
  </style>
</head>
<body>
  <div class="pdf-page">
    <div class="pdf-header">
      <div class="pdf-brand">CareerInsight.vn</div>
      <h1>Kế hoạch thăng tiến nghề nghiệp</h1>
    </div>

    ${printable.outerHTML}
  </div>

  <div class="pdf-footer">
    <span>CareerInsight.vn</span>
  </div>

  <script>
    window.onload = function () {
      setTimeout(function () {
        window.focus();
        window.print();
      }, 500);
    };
  </script>
</body>
</html>
`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

