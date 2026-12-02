import useCurrentUserId from "@/hooks/auth/useCurrentUserId";
import { reviewsService } from "@/services/reviews.service";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import { useQuery } from "@tanstack/react-query";
import { reviewKeys } from "./reviewKeys";

const useMyReviewForSeller = (sellerId?: string) => {
  const userId = useCurrentUserId();

  const query = useQuery({
    queryKey: reviewKeys.mineForSeller(userId ?? "", sellerId ?? ""),
    queryFn: () => reviewsService.getMineForSeller(sellerId as string),
    enabled: Boolean(userId && sellerId && userId !== sellerId),
  });

  return {
    review: query.data ?? null,
    isLoading: query.isLoading,
    error: query.error
      ? getErrorMessage(query.error, "Nu s-a putut verifica recenzia ta.")
      : "",
    refetch: query.refetch,
  };
};

export default useMyReviewForSeller;
