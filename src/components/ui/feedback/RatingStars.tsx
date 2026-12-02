import { formatReviewCount } from "@/utils/review.util";
import { Group, Rating, Text } from "@mantine/core";

type RatingStarsProps = {
  score: number;
  reviewCount: number;
};

const RatingStars = ({ score, reviewCount }: RatingStarsProps) => {
  if (reviewCount === 0) {
    return (
      <Text size="xs" c="dimmed">
        Fără recenzii
      </Text>
    );
  }

  return (
    <Group gap={6} wrap="nowrap">
      <Rating
        value={score}
        fractions={2}
        readOnly
        size="xs"
        color="primary.6"
      />
      <Text size="xs" fw={600} c="dark.6">
        {score.toFixed(1)}
      </Text>
      <Text size="xs" c="dimmed">
        ({formatReviewCount(reviewCount)})
      </Text>
    </Group>
  );
};

export default RatingStars;
