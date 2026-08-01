# Cài đặt nhánh Kiến thức nghề nghiệp

## Sao chép

Chép toàn bộ các thư mục trong ZIP vào root dự án. Bộ code không sửa hay ghi đè `data/career-knowledge`.

## Import CSS

Thêm vào `app/layout.tsx`:

```ts
import "@/styles/career-insights.css";
```

CSS được scope bằng `#ci-career-insights`, không rò sang các tool khác.

## Package scripts

Gộp nội dung `snippets/package-json-scripts.json` vào `package.json`.

Nếu đã có `predev` hoặc `prebuild`, nối thêm lệnh thay vì ghi đè script hiện tại.

## Chạy

```bash
npm run sync:career-insights
npx tsc --noEmit
npm run dev
```

Mở:

```text
/kien-thuc-nghe-nghiep
/kien-thuc-nghe-nghiep/cac-vi-tri-trong-cong-ty-xay-dung-ha-tang
```

## Thêm bài mới

Tạo:

```text
data/career-insights/articles/<category>/<slug>.json
```

Copy bài mẫu và sửa nội dung. Không cần import JSON, sửa route hay đăng ký thủ công.

## Internal link một lần duy nhất

Trong paragraph, bullet hoặc callout:

```text
[[career:ke-toan-doanh-nghiep|Kế toán doanh nghiệp]]
[[tool:career-growth|Kế hoạch thăng tiến]]
```

Renderer dùng một `Set` chung cho toàn bài. Mỗi career slug và tool key chỉ được tạo link ở lần xuất hiện đầu tiên; các lần sau chỉ hiển thị chữ.

Các block `career-list` và `organization-map` dùng cùng bộ nhớ này.

## Tool key

```text
career-direction
career-compare
career-growth
career-change
job-plan
hiring-plan
ai-career
```

Kiểm tra URL thật trong `lib/career-insights/tool-registry.ts`.

## Resolver nghề

Resolver đọc `data/careers/**/*.json`, lấy slug từ `slug`, `careerSlug` hoặc tên file; lấy tên từ `name`, `title`, `careerName`, `jobTitle`.

Nếu JSON nghề của dự án dùng field khác, sửa duy nhất `extractCareerEntity()` trong `lib/career-insights/career-registry.ts`.

## Mở rộng section

Đã có:

```text
rich-text
organization-map
career-list
steps
comparison-table
callout
```

Muốn thêm dạng mới chỉ cần:
1. thêm type;
2. thêm renderer;
3. mở rộng schema.

Bài cũ không cần sửa.

## Sitemap

Gộp `snippets/sitemap-integration.ts` vào sitemap hiện tại.

## Next.js

Các page động dùng `params: Promise<...>` cho App Router mới. Nếu dự án dùng Next.js cũ, đổi `params` về object đồng bộ và bỏ `await params`.
