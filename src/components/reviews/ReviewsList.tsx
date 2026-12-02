import { Box, Button, Center, Stack } from "@mantine/core";
import { Fragment, type ReactNode } from "react";
import ReviewCardSkeleton from "./ReviewCardSkeleton";
import EmptyResults from "../ui/feedback/EmptyResults";
import RequestErrorAlert from "../ui/feedback/RequestErrorAlert";

type ReviewsListProps<T> = {
  list: {
    reviews: T[];
    isLoading: boolean;
    isRefreshing: boolean;
    error: string;
    refetch: () => unknown;
    fetchNextPage: () => unknown;
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
  };
  renderReview: (review: T) => ReactNode;
  emptyTitle: string;
  emptyMessage: string;
};

const ReviewsList = <T extends { id: string }>({
  list,
  renderReview,
  emptyTitle,
  emptyMessage,
}: ReviewsListProps<T>) => {
  const { reviews, isLoading, isRefreshing, error } = list;

  if (isLoading) {
    return (
      <Stack gap="md">
        {Array.from({ length: 3 }, (_, index) => (
          <ReviewCardSkeleton key={index} />
        ))}
      </Stack>
    );
  }

  if (error && reviews.length === 0) {
    return (
      <RequestErrorAlert message={error} onRetry={() => void list.refetch()} />
    );
  }

  if (reviews.length === 0) {
    return <EmptyResults title={emptyTitle} message={emptyMessage} />;
  }

  return (
    <Box
      opacity={isRefreshing ? 0.6 : 1}
      style={{ transition: "opacity 150ms ease" }}
    >
      <Stack gap="md">
        {reviews.map((review) => (
          <Fragment key={review.id}>{renderReview(review)}</Fragment>
        ))}

        {error && (
          <RequestErrorAlert
            compact
            message={error}
            onRetry={() => void list.refetch()}
          />
        )}

        {list.hasNextPage && (
          <Center>
            <Button
              variant="light"
              loading={list.isFetchingNextPage}
              disabled={isRefreshing}
              onClick={() => void list.fetchNextPage()}
            >
              Încarcă mai multe
            </Button>
          </Center>
        )}
      </Stack>
    </Box>
  );
};

export default ReviewsList;
