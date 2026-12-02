import { api } from "@/api/api";
import type { Paginated } from "@/types/chat.type";
import type {
  CreateReviewPayload,
  DeleteReviewResponse,
  ReviewDTO,
  ReviewListParams,
  UpdateReviewPayload,
  WrittenReviewDTO,
} from "@/types/reviews.type";

export const reviewsService = {
  getForSeller: async (
    sellerId: string,
    params: ReviewListParams,
    cursor?: string | null,
  ): Promise<Paginated<ReviewDTO>> => {
    const { data } = await api.get<Paginated<ReviewDTO>>(
      `/reviews/seller/${sellerId}`,
      { params: { ...params, cursor: cursor ?? undefined } },
    );
    return data;
  },

  getWritten: async (
    params: ReviewListParams,
    cursor?: string | null,
  ): Promise<Paginated<WrittenReviewDTO>> => {
    const { data } = await api.get<Paginated<WrittenReviewDTO>>(
      `/reviews/mine`,
      { params: { ...params, cursor: cursor ?? undefined } },
    );
    return data;
  },

  getMineForSeller: async (sellerId: string): Promise<ReviewDTO | null> => {
    const { data } = await api.get<{ review: ReviewDTO | null }>(
      `/reviews/seller/${sellerId}/mine`,
    );
    return data.review;
  },

  create: async (payload: CreateReviewPayload): Promise<ReviewDTO> => {
    const { data } = await api.post<ReviewDTO>("/reviews", payload);
    return data;
  },

  update: async (
    reviewId: string,
    payload: UpdateReviewPayload,
  ): Promise<ReviewDTO> => {
    const { data } = await api.patch<ReviewDTO>(
      `/reviews/${reviewId}`,
      payload,
    );
    return data;
  },

  remove: async (reviewId: string): Promise<DeleteReviewResponse> => {
    const { data } = await api.delete<DeleteReviewResponse>(
      `/reviews/${reviewId}`,
    );
    return data;
  },
};
