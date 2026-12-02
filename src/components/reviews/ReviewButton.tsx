import useCurrentUserId from "@/hooks/auth/useCurrentUserId";
import useMyReviewForSeller from "@/hooks/reviews/useMyReviewForSeller";
import type { ReviewDTO } from "@/types/reviews.type";
import { Button } from "@mantine/core";
import { IconPencil, IconStar } from "@tabler/icons-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ReviewFormModal from "./ReviewFormModal";

type ReviewButtonProps = {
  sellerId: string;
  sellerName: string;
  fullWidth?: boolean;
};

const ReviewButton = ({
  sellerId,
  sellerName,
  fullWidth = false,
}: ReviewButtonProps) => {
  const currentUserId = useCurrentUserId();
  const navigate = useNavigate();
  const location = useLocation();
  const { review, isLoading } = useMyReviewForSeller(sellerId);

  const [opened, setOpened] = useState(false);
  const [editing, setEditing] = useState<ReviewDTO | null>(null);

  if (currentUserId === sellerId) return null;

  const handleClick = () => {
    if (!currentUserId) {
      navigate("/login", { state: { from: location } });
      return;
    }

    setEditing(review);
    setOpened(true);
  };

  return (
    <>
      <Button
        fullWidth={fullWidth}
        variant="default"
        leftSection={review ? <IconPencil size={16} /> : <IconStar size={16} />}
        loading={isLoading}
        onClick={handleClick}
      >
        {review ? "Modifică recenzia" : "Lasă recenzie"}
      </Button>

      <ReviewFormModal
        opened={opened}
        onClose={() => setOpened(false)}
        sellerId={sellerId}
        sellerName={sellerName}
        review={editing}
      />
    </>
  );
};

export default ReviewButton;
