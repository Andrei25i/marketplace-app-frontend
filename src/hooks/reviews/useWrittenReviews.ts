import type { ReviewListParams } from "@/types/reviews.type";
import useCurrentUserId from "../auth/useCurrentUserId";
import useReviewList from "./useReviewList";
import { reviewKeys } from "./reviewKeys";
import { reviewsService } from "@/services/reviews.service";

const useWrittenReviews = (params: ReviewListParams) => {
  const userId = useCurrentUserId();

  return useReviewList({
    queryKey: reviewKeys.written(userId ?? "", params),
    queryFn: (cursor) => reviewsService.getWritten(params, cursor),
    enabled: Boolean(userId),
  });
};

export default useWrittenReviews;
