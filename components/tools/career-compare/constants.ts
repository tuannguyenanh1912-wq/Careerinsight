import type { CompareSelection, QuickComparePair } from "./types";

export const CAREER_COMPARE_STORAGE_KEY = "ci-career-compare-state-v2";

export const EMPTY_COMPARE_SELECTION: CompareSelection = {
  fieldA: "",
  fieldB: "",
  jobA: "",
  jobB: "",
  hasResult: false,
};

export const QUICK_COMPARE_PAIRS: QuickComparePair[] = [
  { label: "Kế toán vs Kiểm toán", a: "ke-toan-doanh-nghiep", b: "kiem-toan" },
  { label: "SEO vs Content", a: "seo", b: "content-marketing" },
  { label: "Dev vs Data", a: "lap-trinh-phan-mem", b: "data-analyst" },
  {
    label: "Thi công vs QS",
    a: "thi-cong-hien-truong",
    b: "qs-quan-ly-khoi-luong-chi-phi-xay-dung",
  },
];
