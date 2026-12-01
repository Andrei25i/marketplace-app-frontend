import { reviewsService } from "@/services/reviews.service";
import type { ReviewListParams } from "@/types/reviews.type";
import { reviewKeys } from "./reviewKeys";
import useReviewList from "./useReviewList";

const useSellerReviews = (
  sellerId: string | undefined,
  params: ReviewListParams,
) =>
  useReviewList({
    queryKey: reviewKeys.seller(sellerId ?? "", params),
    queryFn: (cursor) =>
      reviewsService.getForSeller(sellerId as string, params, cursor),
    enabled: Boolean(sellerId),
  });

export default useSellerReviews;
