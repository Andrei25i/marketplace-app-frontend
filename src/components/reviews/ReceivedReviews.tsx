import useSellerReviews from "@/hooks/reviews/useSellerReviews";
import type { RatingSummary, ReviewListParams } from "@/types/reviews.type";
import { Skeleton, Stack } from "@mantine/core";
import RatingSummaryCard from "./RatingSummaryCard";
import ReviewsToolbar from "./ReviewsToolbar";
import ReviewsList from "./ReviewsList";
import { getFilteredEmptyMessage } from "@/utils/review.util";
import ReceivedReviewCard from "./ReceivedReviewCard";

type ReceivedReviewsProps = {
  sellerId: string;
  rating: RatingSummary | null;
  params: ReviewListParams;
  onParamsChange: (params: ReviewListParams) => void;
  emptyMessage: string;
};

const ReceivedReviews = ({
  sellerId,
  rating,
  params,
  onParamsChange,
  emptyMessage,
}: ReceivedReviewsProps) => {
  const list = useSellerReviews(sellerId, params);

  return (
    <Stack gap="lg">
      {rating ? (
        <RatingSummaryCard
          rating={rating}
          selected={params.rating}
          onSelect={(value) => onParamsChange({ ...params, rating: value })}
        />
      ) : (
        <Skeleton height={180} radius="md" />
      )}

      <ReviewsToolbar value={params} onChange={onParamsChange} />

      <ReviewsList
        list={list}
        renderReview={(review) => (
          <ReceivedReviewCard review={review} sellerId={sellerId} />
        )}
        emptyTitle="Nicio recenzie"
        emptyMessage={
          params.rating ? getFilteredEmptyMessage(params.rating) : emptyMessage
        }
      />
    </Stack>
  );
};

export default ReceivedReviews;
