import { chuanBiPhongVanGuide } from "@/data/guides/hoc-viec-xin-viec/chuan-bi-phong-van";
import { cvChoNguoiMoiGuide } from "@/data/guides/hoc-viec-xin-viec/cv-cho-nguoi-moi";
import { chuyenViTriChuyenCongTyGuide } from "@/data/guides/phat-trien-nghe-nghiep/chuyen-vi-tri-chuyen-cong-ty";
import { tangLuongThuongLuongGuide } from "@/data/guides/phat-trien-nghe-nghiep/tang-luong-thuong-luong";
import { hocLaiDeChuyenNgheGuide } from "@/data/guides/chuyen-nghe/hoc-lai-de-chuyen-nghe";
import { kyNangChuyenDoiNgheNghiepGuide } from "@/data/guides/chuyen-nghe/ky-nang-chuyen-doi-nghe-nghiep";
import { danhGiaHieuSuatNhanSuGuide } from "@/data/guides/sep-va-hr/danh-gia-hieu-suat-nhan-su";
import { onboardingNhanSuMoiGuide } from "@/data/guides/sep-va-hr/onboarding-nhan-su-moi";
import { kyNangAiChoCongViecGuide } from "@/data/guides/nghe-nghiep-va-ai/ky-nang-ai-cho-cong-viec";
import { ungDungAiTrongQuyTrinhLamViecGuide } from "@/data/guides/nghe-nghiep-va-ai/ung-dung-ai-trong-quy-trinh-lam-viec";
import { tuongLaiNgheNghiepTrongKyNguyenAiGuide } from "@/data/guides/nghe-nghiep-va-ai/tuong-lai-nghe-nghiep-trong-ky-nguyen-ai";
import type { GuideData, GuideHubSlug } from "./types";

export const guides: readonly GuideData[] = [
  cvChoNguoiMoiGuide,
  chuanBiPhongVanGuide,
  tangLuongThuongLuongGuide,
  chuyenViTriChuyenCongTyGuide,
  kyNangChuyenDoiNgheNghiepGuide,
  hocLaiDeChuyenNgheGuide,
  onboardingNhanSuMoiGuide,
  danhGiaHieuSuatNhanSuGuide,
  kyNangAiChoCongViecGuide,
  ungDungAiTrongQuyTrinhLamViecGuide,
  tuongLaiNgheNghiepTrongKyNguyenAiGuide,
];

const guideMap = new Map<string, GuideData>();

for (const guide of guides) {
  const key = `${guide.hubSlug}/${guide.slug}`;

  if (guideMap.has(key)) {
    throw new Error(`Guide bị trùng khóa: ${key}`);
  }

  guideMap.set(key, guide);
}

export function getGuide(
  hubSlug: GuideHubSlug,
  slug: string,
): GuideData | undefined {
  return guideMap.get(`${hubSlug}/${slug}`);
}

export function getGuidesByHub(hubSlug: GuideHubSlug): GuideData[] {
  return guides.filter((guide) => guide.hubSlug === hubSlug);
}

export function getFeaturedGuidesByHub(hubSlug: GuideHubSlug): GuideData[] {
  return getGuidesByHub(hubSlug).filter((guide) => guide.featured);
}
