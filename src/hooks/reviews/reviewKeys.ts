import type { ReviewListParams } from "@/types/reviews.type";

export const reviewKeys = {
  all: ["reviews"] as const,
  seller: (sellerId: string, params: ReviewListParams) =>
    [...reviewKeys.all, "seller", sellerId, params] as const,
  written: (userId: string, params: ReviewListParams) =>
    [...reviewKeys.all, "written", userId, params] as const,
  mineForSeller: (userId: string, sellerId: string) =>
    [...reviewKeys.all, "mineForSeller", userId, sellerId] as const,
};
