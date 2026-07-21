# lib/shared

Các helper thuần, không phụ thuộc React, Next.js, filesystem hoặc dữ liệu nghề.

## Quy tắc

- Chỉ đặt helper thực sự dùng chung bởi ít nhất hai module.
- Không import từ `app`, `components`, `data` hoặc module nghiệp vụ.
- Không đọc file, không truy cập `window`, `document`, `localStorage`.
- Không đặt business logic như chấm điểm nghề, tạo kế hoạch hoặc SEO schema.
- URL nội bộ của CareerInsight không có trailing slash.

## Import

```ts
import {
  normalizeSearchText,
  normalizeInternalPath,
  unique,
} from "@/lib/shared";
```
