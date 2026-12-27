import type { AdminActionDTO } from "@/types/admin.type";
import { Group, Paper, Stack, Text } from "@mantine/core";
import {
  ActionActor,
  ActionBadge,
  ActionReason,
  ActionTarget,
  ActionTime,
} from "./AdminActionParts";

type AdminActionCardProps = {
  item: AdminActionDTO;
  isSelf: boolean;
};

const AdminActionCard = ({ item, isSelf }: AdminActionCardProps) => (
  <Paper withBorder p="sm" radius="md">
    <Stack gap="xs">
      <Group justify="space-between" wrap="nowrap">
        <ActionBadge action={item.action} />
        <ActionTime date={item.created_at} />
      </Group>

      <ActionTarget item={item} />

      {(item.reason || item.note) && <ActionReason item={item} />}

      <Group gap={4} wrap="nowrap">
        <Text size="sm" c="dimmed">
          de către
        </Text>
        <ActionActor item={item} isSelf={isSelf} />
      </Group>
    </Stack>
  </Paper>
);

export default AdminActionCard;
