import DeleteReviewModal from "@/components/reviews/DeleteReviewModal";
import ReviewActionsMenu from "@/components/reviews/ReviewActionsMenu";
import ReviewCard from "@/components/reviews/ReviewCard";
import ReviewFormModal from "@/components/reviews/ReviewFormModal";
import ReviewsList from "@/components/reviews/ReviewsList";
import ReviewsToolbar from "@/components/reviews/ReviewsToolbar";
import useWrittenReviews from "@/hooks/reviews/useWrittenReviews";
import type { ReviewListParams, WrittenReviewDTO } from "@/types/reviews.type";
import { getFilteredEmptyMessage } from "@/utils/review.util";
import { Stack } from "@mantine/core";
import { useState } from "react";

type WrittenReviewsTabProps = {
  params: ReviewListParams;
  onParamsChange: (params: ReviewListParams) => void;
};

const WrittenReviewsTab = ({
  params,
  onParamsChange,
}: WrittenReviewsTabProps) => {
  const list = useWrittenReviews(params);
  const [selected, setSelected] = useState<WrittenReviewDTO | null>(null);
  const [modal, setModal] = useState<"edit" | "delete" | null>(null);

  const openModal = (review: WrittenReviewDTO, type: "edit" | "delete") => {
    setSelected(review);
    setModal(type);
  };

  const closeModal = () => setModal(null);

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
              <ReviewActionsMenu
                onEdit={() => openModal(review, "edit")}
                onDelete={() => openModal(review, "delete")}
              />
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

      {selected && (
        <>
          <ReviewFormModal
            opened={modal === "edit"}
            onClose={closeModal}
            sellerId={selected.seller.id}
            sellerName={`${selected.seller.first_name} ${selected.seller.last_name}`}
            review={selected}
          />

          <DeleteReviewModal
            opened={modal === "delete"}
            onClose={closeModal}
            reviewId={selected.id}
            sellerId={selected.seller.id}
          />
        </>
      )}
    </Stack>
  );
};

export default WrittenReviewsTab;
