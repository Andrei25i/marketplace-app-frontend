import { formatNumber } from "@/utils/format.util";
import { Group, Progress, Stack, Text } from "@mantine/core";

export type MeterItem = {
  key: string;
  label: string;
  value: number;
};

type MeterListProps = {
  items: MeterItem[];
  emptyText: string;
};

const MeterList = ({ items, emptyText }: MeterListProps) => {
  const max = Math.max(0, ...items.map((item) => item.value));

  if (max === 0) {
    return (
      <Text size="sm" c="dimmed">
        {emptyText}
      </Text>
    );
  }

  return (
    <Stack gap="sm">
      {items.map((item) => (
        <div key={item.key}>
          <Group justify="space-between" gap="xs" mb={4} wrap="nowrap">
            <Text size="sm" truncate>
              {item.label}
            </Text>
            <Text size="sm" fw={600}>
              {formatNumber(item.value)}
            </Text>
          </Group>
          <Progress
            value={(item.value / max) * 100}
            size="sm"
            radius="xl"
            aria-label={`${item.label}: ${item.value}`}
          />
        </div>
      ))}
    </Stack>
  );
};

export default MeterList;
