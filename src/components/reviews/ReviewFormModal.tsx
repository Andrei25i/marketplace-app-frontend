import useReviewMutations from "@/hooks/reviews/useReviewMutations";
import type { ReviewFormValues } from "./ReviewForm";
import { buildUpdatePayload, normalizeComment } from "@/utils/review.util";
import { notifications } from "@mantine/notifications";
import { Modal, Text } from "@mantine/core";
import ReviewForm from "./ReviewForm";

type ReviewFormModalProps = {
  opened: boolean;
  onClose: () => void;
  sellerId: string;
  sellerName: string;
  review: { id: string; rating: number; comment: string | null } | null;
};

const ReviewFormModal = ({
  opened,
  onClose,
  sellerId,
  sellerName,
  review,
}: ReviewFormModalProps) => {
  const { createReview, updateReview } = useReviewMutations();
  const isSubmitting = createReview.isPending || updateReview.isPending;

  const handleClose = () => {
    if (!isSubmitting) onClose();
  };

  const handleSubmit = async (values: ReviewFormValues) => {
    if (review) {
      await updateReview.mutateAsync({
        reviewId: review.id,
        sellerId,
        payload: buildUpdatePayload(review, values),
      });
    } else {
      await createReview.mutateAsync({
        sellerId,
        rating: values.rating,
        comment: normalizeComment(values.comment),
      });
    }

    notifications.show({
      title: review ? "Recenzie modificată" : "Recenzie trimisă",
      message: review
        ? "Modificările au fost salvate."
        : "Îți mulțumim pentru recenzie.",
      color: "green",
    });
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      centered
      title={
        <Text fw={700} size="lg">
          {review ? "Modifică recenzia" : "Lasă o recenzie"} pentru {sellerName}
        </Text>
      }
      closeOnClickOutside={!isSubmitting}
      closeOnEscape={!isSubmitting}
      withCloseButton={!isSubmitting}
    >
      <ReviewForm
        initial={review}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        onCancel={handleClose}
      />
    </Modal>
  );
};

export default ReviewFormModal;
