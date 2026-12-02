import { useState } from "react";
import DeleteReviewModal from "./DeleteReviewModal";
import ReviewActionsMenu from "./ReviewActionsMenu";
import ReviewFormModal from "./ReviewFormModal";

type OwnReviewActionsProps = {
  review: { id: string; rating: number; comment: string | null };
  sellerId: string;
};

const OwnReviewActions = ({ review, sellerId }: OwnReviewActionsProps) => {
  const [modal, setModal] = useState<"edit" | "delete" | null>(null);
  const closeModal = () => setModal(null);

  return (
    <>
      <ReviewActionsMenu
        onEdit={() => setModal("edit")}
        onDelete={() => setModal("delete")}
      />

      <ReviewFormModal
        opened={modal === "edit"}
        onClose={closeModal}
        sellerId={sellerId}
        review={review}
      />

      <DeleteReviewModal
        opened={modal === "delete"}
        onClose={closeModal}
        reviewId={review.id}
        sellerId={sellerId}
      />
    </>
  );
};

export default OwnReviewActions;
