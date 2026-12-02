import {
  REVIEW_SORT_OPTIONS,
  type RatingValue,
  type ReviewListParams,
  type ReviewSortOption,
} from "@/types/reviews.type";
import { Flex, SegmentedControl, Select, Stack, Text } from "@mantine/core";
import { IconArrowsSort } from "@tabler/icons-react";

const ALL_RATINGS = "all";

const RATING_OPTIONS = [
  { value: ALL_RATINGS, label: "Toate" },
  { value: "5", label: "5 ★" },
  { value: "4", label: "4 ★" },
  { value: "3", label: "3 ★" },
  { value: "2", label: "2 ★" },
  { value: "1", label: "1 ★" },
];

type ReviewsToolbarProps = {
  value: ReviewListParams;
  onChange: (value: ReviewListParams) => void;
};

const ReviewsToolbar = ({ value, onChange }: ReviewsToolbarProps) => {
  const handleRatingChange = (next: string) => {
    onChange({
      ...value,
      rating: next === ALL_RATINGS ? undefined : (Number(next) as RatingValue),
    });
  };

  return (
    <Flex
      direction={{ base: "column", sm: "row" }}
      align={{ base: "stretch", sm: "flex-end" }}
      justify="space-between"
      gap="md"
    >
      <Stack gap="xs">
        <Text fw={700} size="xs" c="dimmed" tt="uppercase">
          Filtrează
        </Text>
        <SegmentedControl
          data={RATING_OPTIONS}
          value={value.rating ? String(value.rating) : ALL_RATINGS}
          onChange={handleRatingChange}
        />
      </Stack>

      <Stack gap="xs" w={{ base: "100%", sm: 240 }}>
        <Text fw={700} size="xs" c="dimmed" tt="uppercase">
          Sortează
        </Text>
        <Select<ReviewSortOption>
          aria-label="Sortează recenziile"
          data={REVIEW_SORT_OPTIONS}
          value={value.sort}
          onChange={(sort) => sort && onChange({ ...value, sort })}
          allowDeselect={false}
          leftSection={<IconArrowsSort size={18} />}
        />
      </Stack>
    </Flex>
  );
};

export default ReviewsToolbar;
