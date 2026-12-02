import {
  REVIEW_SORT_OPTIONS,
  type RatingValue,
  type ReviewListParams,
  type ReviewSortOption,
} from "@/types/reviews.type";
import { useSearchParams } from "react-router-dom";

const DEFAULT_SORT: ReviewSortOption = "date_desc";
const SORTS = new Set<string>(
  REVIEW_SORT_OPTIONS.map((option) => option.value),
);

const parseSort = (value: string | null): ReviewSortOption =>
  value && SORTS.has(value) ? (value as ReviewSortOption) : DEFAULT_SORT;

const parseRating = (value: string | null): RatingValue | undefined => {
  const rating = Number(value);
  return Number.isInteger(rating) && rating >= 1 && rating <= 5
    ? (rating as RatingValue)
    : undefined;
};

const useReviewParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const params: ReviewListParams = {
    sort: parseSort(searchParams.get("sort")),
    rating: parseRating(searchParams.get("rating")),
  };

  const setParams = (next: ReviewListParams) => {
    setSearchParams(
      (current) => {
        const updated = new URLSearchParams(current);

        if (next.sort === DEFAULT_SORT) updated.delete("sort");
        else updated.set("sort", next.sort);

        if (next.rating) updated.set("rating", String(next.rating));
        else updated.delete("rating");

        return updated;
      },
      { replace: true },
    );
  };

  return { params, setParams };
};

export default useReviewParams;
