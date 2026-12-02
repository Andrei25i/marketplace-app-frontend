import type { UpdateReviewPayload } from "@/types/reviews.type";

export const REVIEW_COMMENT_MAX_LENGTH = 1000;

export const RATING_LABELS: Record<number, string> = {
  1: "Foarte slab",
  2: "Slab",
  3: "Acceptabil",
  4: "Bun",
  5: "Excelent",
};

const pluralRules = new Intl.PluralRules("ro");

export const formatReviewCount = (count: number): string => {
  switch (pluralRules.select(count)) {
    case "one":
      return `${count} recenzie`;
    case "few":
      return `${count} recenzii`;
    default:
      return `${count} de recenzii`;
  }
};

export const normalizeComment = (comment: string): string | null =>
  comment.trim() || null;

export const buildUpdatePayload = (
  initial: { rating: number; comment: string | null },
  values: { rating: number; comment: string },
): UpdateReviewPayload => {
  const payload: UpdateReviewPayload = {};
  const comment = normalizeComment(values.comment);

  if (values.rating !== initial.rating) payload.rating = values.rating;
  if (comment !== initial.comment) payload.comment = comment;

  return payload;
};

export const getFilteredEmptyMessage = (rating: number): string =>
  `Nu există recenzii cu ${rating} ${rating === 1 ? "stea" : "stele"}. Încearcă alt filtru.`;
