import useCurrentUserId from "@/hooks/auth/useCurrentUserId";
import type { ReviewDTO } from "@/types/reviews.type";
import OwnReviewActions from "./OwnReviewActions";
import ReviewCard from "./ReviewCard";

type ReceivedReviewCardProps = {
  review: ReviewDTO;
  sellerId: string;
};

const ReceivedReviewCard = ({ review, sellerId }: ReceivedReviewCardProps) => {
  const currentUserId = useCurrentUserId();
  const isOwn = review.reviewer.id === currentUserId;

  return (
    <ReviewCard
      review={review}
      user={review.reviewer}
      actions={
        isOwn && <OwnReviewActions review={review} sellerId={sellerId} />
      }
    />
  );
};

export default ReceivedReviewCard;
