import ReceivedReviewCard from "@/components/reviews/ReceivedReviewCard";
import ReviewCardSkeleton from "@/components/reviews/ReviewCardSkeleton";
import RequestErrorAlert from "@/components/ui/feedback/RequestErrorAlert";
import useSellerReviews from "@/hooks/reviews/useSellerReviews";
import type { ReviewListParams } from "@/types/reviews.type";
import {
  Anchor,
  Box,
  Card,
  Group,
  SimpleGrid,
  Text,
  Title,
} from "@mantine/core";
import { IconChevronRight } from "@tabler/icons-react";
import { Link } from "react-router-dom";

const PREVIEW_COUNT = 3;
const LATEST_FIRST: ReviewListParams = { sort: "date_desc" };
const GRID_COLS = { base: 1, sm: 2, md: 3 };

type UserReviewsSectionProps = {
  userId: string;
  reviewsTo: string;
  count?: number;
  isOwner?: boolean;
};

const UserReviewsSection = ({
  userId,
  reviewsTo,
  count,
  isOwner = false,
}: UserReviewsSectionProps) => {
  const { reviews, isLoading, error, refetch } = useSellerReviews(
    userId,
    LATEST_FIRST,
  );

  const emptyMessage = isOwner
    ? "Nu ai primit încă nicio recenzie."
    : "Utilizatorul nu a primit încă nicio recenzie.";

  return (
    <Box component="section">
      <Group justify="space-between" align="center" mb="lg">
        <Title order={2} size="h3" fw={600}>
          {count === undefined ? "Recenzii" : `Recenzii (${count})`}
        </Title>

        {reviews.length > 0 && (
          <Anchor
            component={Link}
            to={reviewsTo}
            c="primary"
            fw={600}
            size="sm"
            underline="hover"
            style={{ display: "flex", alignItems: "center", gap: 4 }}
          >
            Vezi toate
            <IconChevronRight size={16} />
          </Anchor>
        )}
      </Group>

      {isLoading ? (
        <SimpleGrid cols={GRID_COLS}>
          {Array.from({ length: PREVIEW_COUNT }, (_, index) => (
            <ReviewCardSkeleton key={index} />
          ))}
        </SimpleGrid>
      ) : error && reviews.length === 0 ? (
        <RequestErrorAlert
          compact
          message={error}
          onRetry={() => void refetch()}
        />
      ) : reviews.length === 0 ? (
        <Card
          p="sm"
          mt="sm"
          bg="#f1f5f5"
          style={{ border: "1px solid var(--mantine-color-gray-2)" }}
        >
          <Text c="dimmed" size="sm">
            {emptyMessage}
          </Text>
        </Card>
      ) : (
        <SimpleGrid cols={GRID_COLS}>
          {reviews.slice(0, PREVIEW_COUNT).map((review) => (
            <ReceivedReviewCard
              key={review.id}
              review={review}
              sellerId={userId}
            />
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
};

export default UserReviewsSection;
