export type RatingValue = 1 | 2 | 3 | 4 | 5;

export type ReviewSortOption =
  "date_desc" | "date_asc" | "rating_desc" | "rating_asc";

export const REVIEW_SORT_OPTIONS = [
  { value: "date_desc", label: "Cele mai noi" },
  { value: "date_asc", label: "Cele mai vechi" },
  { value: "rating_desc", label: "Note descrescătoare" },
  { value: "rating_asc", label: "Note crescătoare" },
] as const satisfies ReadonlyArray<{
  value: ReviewSortOption;
  label: string;
}>;

export interface RatingSummary {
  average: number;
  count: number;
  distribution: Record<RatingValue, number>;
}

export interface ReviewUser {
  id: string;
  first_name: string;
  last_name: string;
}

interface ReviewBase {
  id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  updated_at: string;
  is_edited: boolean;
}

export interface ReviewDTO extends ReviewBase {
  reviewer: ReviewUser;
}

export interface WrittenReviewDTO extends ReviewBase {
  seller: ReviewUser;
}

export interface ReviewListParams {
  sort: ReviewSortOption;
  rating?: RatingValue;
}

export interface CreateReviewPayload {
  sellerId: string;
  rating: number;
  comment: string | null;
}

export interface UpdateReviewPayload {
  rating?: number;
  comment?: string | null;
}

export interface DeleteReviewResponse {
  message: string;
  sellerId: string;
}
