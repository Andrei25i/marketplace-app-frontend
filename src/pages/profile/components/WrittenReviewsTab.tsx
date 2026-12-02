import OwnReviewActions from "@/components/reviews/OwnReviewActions";
import ReviewCard from "@/components/reviews/ReviewCard";
import ReviewsList from "@/components/reviews/ReviewsList";
import ReviewsToolbar from "@/components/reviews/ReviewsToolbar";
import useWrittenReviews from "@/hooks/reviews/useWrittenReviews";
import type { ReviewListParams } from "@/types/reviews.type";
import { getFilteredEmptyMessage } from "@/utils/review.util";
import { Stack } from "@mantine/core";

type WrittenReviewsTabProps = {
  params: ReviewListParams;
  onParamsChange: (params: ReviewListParams) => void;
};

const WrittenReviewsTab = ({
  params,
  onParamsChange,
}: WrittenReviewsTabProps) => {
  const list = useWrittenReviews(params);

  return (
    <Stack gap="lg">
      <ReviewsToolbar value={params} onChange={onParamsChange} />

      <ReviewsList
        list={list}
        renderReview={(review) => (
          <ReviewCard
            review={review}
            user={review.seller}
            actions={
              <OwnReviewActions review={review} sellerId={review.seller.id} />
            }
          />
        )}
        emptyTitle="Nicio recenzie scrisă"
        emptyMessage={
          params.rating
            ? getFilteredEmptyMessage(params.rating)
            : "Nu ai lăsat încă nicio recenzie. Poți lăsa una din profilul unui vânzător."
        }
      />
    </Stack>
  );
};

export default WrittenReviewsTab;
