import { formatNumber } from "@/utils/format.util";
import { Group, Paper, Stack, Text, ThemeIcon } from "@mantine/core";
import type { TablerIcon } from "@tabler/icons-react";

type StatTileProps = {
  label: string;
  value: number;
  hint: string;
  icon: TablerIcon;
};

const StatTile = ({ label, value, hint, icon: Icon }: StatTileProps) => (
  <Paper withBorder p="md" radius="md">
    <Group justify="space-between" align="flex-start" wrap="nowrap">
      <Stack gap={4}>
        <Text size="sm" c="dimmed" fw={500}>
          {label}
        </Text>
        <Text fz={28} fw={700} lh={1.1}>
          {formatNumber(value)}
        </Text>
      </Stack>
      <ThemeIcon variant="light" size={38} radius="md">
        <Icon size={20} />
      </ThemeIcon>
    </Group>
    <Text size="xs" c="dimmed" mt="sm">
      {hint}
    </Text>
  </Paper>
);

export default StatTile;
