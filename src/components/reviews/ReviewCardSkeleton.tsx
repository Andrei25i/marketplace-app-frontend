import { Card, Group, Skeleton, Stack } from "@mantine/core";

const ReviewCardSkeleton = () => {
  return (
    <Card withBorder aria-hidden>
      <Stack gap="sm">
        <Group gap="sm" wrap="nowrap">
          <Skeleton height={40} circle />
          <Stack gap={6} style={{ flex: 1 }}>
            <Skeleton height={12} width={140} maw="100%" />
            <Skeleton height={10} width={80} />
          </Stack>
        </Group>

        <Skeleton height={14} width={100} />
        <Skeleton height={12} />
        <Skeleton height={12} width="70%" />
      </Stack>
    </Card>
  );
};

export default ReviewCardSkeleton;
