import { queryClient } from "@/api/queryClient";
import type {
  CreateReviewPayload,
  UpdateReviewPayload,
} from "@/types/reviews.type";
import { reviewKeys } from "./reviewKeys";
import { useMutation } from "@tanstack/react-query";
import { reviewsService } from "@/services/reviews.service";

type UpdateVariables = {
  reviewId: string;
  sellerId: string;
  payload: UpdateReviewPayload;
};

type DeleteVariables = {
  reviewId: string;
  sellerId: string;
};

const invalidateReviews = (sellerId: string) => {
  void queryClient.invalidateQueries({ queryKey: reviewKeys.all });
  void queryClient.invalidateQueries({ queryKey: ["publicUser", sellerId] });
  void queryClient.invalidateQueries({ queryKey: ["ad"] });
};

const useReviewMutations = () => {
  const createReview = useMutation({
    mutationFn: (payload: CreateReviewPayload) =>
      reviewsService.create(payload),
    onSettled: (_data, _error, { sellerId }) => invalidateReviews(sellerId),
  });

  const updateReview = useMutation({
    mutationFn: ({ reviewId, payload }: UpdateVariables) =>
      reviewsService.update(reviewId, payload),
    onSettled: (_data, _error, { sellerId }) => invalidateReviews(sellerId),
  });

  const deleteReview = useMutation({
    mutationFn: ({ reviewId }: DeleteVariables) =>
      reviewsService.remove(reviewId),
    onSettled: (_data, _error, { sellerId }) => invalidateReviews(sellerId),
  });

  return { createReview, updateReview, deleteReview };
};

export default useReviewMutations;
