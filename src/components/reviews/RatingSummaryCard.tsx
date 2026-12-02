import type { RatingSummary, RatingValue } from "@/types/reviews.type";
import { formatReviewCount } from "@/utils/review.util";
import {
  Card,
  Flex,
  Group,
  Progress,
  Rating,
  Stack,
  Text,
  UnstyledButton,
} from "@mantine/core";

const STARS: RatingValue[] = [5, 4, 3, 2, 1];

type RatingSummaryCardProps = {
  rating: RatingSummary;
  selected?: RatingValue;
  onSelect?: (rating: RatingValue | undefined) => void;
};

const RatingSummaryCard = ({
  rating,
  selected,
  onSelect,
}: RatingSummaryCardProps) => {
  return (
    <Card withBorder p={{ base: "md", sm: "xl" }}>
      <Flex
        direction={{ base: "column", sm: "row" }}
        align={{ base: "stretch", sm: "center" }}
        gap="xl"
      >
        <Stack gap={4} align="center" miw={150}>
          <Text fz={44} fw={700} lh={1}>
            {rating.count > 0 ? rating.average.toFixed(1) : "–"}
          </Text>
          <Rating
            value={rating.average}
            fractions={2}
            readOnly
            color="primary.6"
          />
          <Text size="sm" c="dimmed">
            {rating.count > 0
              ? formatReviewCount(rating.count)
              : "Fără recenzii"}
          </Text>
        </Stack>

        <Stack gap={4} style={{ flex: 1 }}>
          {STARS.map((star) => {
            const count = rating.distribution[star];
            const percent = rating.count > 0 ? (count / rating.count) * 100 : 0;
            const isSelected = selected === star;

            return (
              <UnstyledButton
                key={star}
                onClick={() => onSelect?.(isSelected ? undefined : star)}
                disabled={!onSelect}
                aria-pressed={isSelected}
                aria-label={`${star} stele: ${formatReviewCount(count)}`}
                py={2}
                opacity={selected && !isSelected ? 0.5 : 1}
              >
                <Group gap="sm" wrap="nowrap">
                  <Text size="sm" w={28}>
                    {star} ★
                  </Text>
                  <Progress value={percent} style={{ flex: 1 }} aria-hidden />
                  <Text size="sm" c="dimmed" w={32} ta="right">
                    {count}
                  </Text>
                </Group>
              </UnstyledButton>
            );
          })}
        </Stack>
      </Flex>
    </Card>
  );
};

export default RatingSummaryCard;
