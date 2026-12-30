import { Group, Paper, Text } from "@mantine/core";
import type { ReactNode } from "react";

type StatCardProps = {
  title: string;
  action?: ReactNode;
  children: ReactNode;
};

const StatCard = ({ title, action, children }: StatCardProps) => (
  <Paper withBorder p="md" radius="md" h="100%">
    <Group justify="space-between" gap="sm" mb="md">
      <Text fw={600}>{title}</Text>
      {action}
    </Group>
    {children}
  </Paper>
);

export default StatCard;
