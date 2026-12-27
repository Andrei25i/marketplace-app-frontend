import type { AdminActionDTO, AdminActionType } from "@/types/admin.type";
import { ADMIN_ACTION_META } from "@/utils/adminAction.util";
import { formatDateTime, timeAgo } from "@/utils/format.util";
import { Anchor, Badge, Group, Stack, Text, Tooltip } from "@mantine/core";
import { IconFileX } from "@tabler/icons-react";
import { Link } from "react-router-dom";

export const ActionBadge = ({ action }: { action: AdminActionType }) => {
  const { label, color, icon: Icon } = ADMIN_ACTION_META[action];

  return (
    <Badge
      color={color}
      variant="light"
      radius="sm"
      leftSection={<Icon size={12} />}
    >
      {label}
    </Badge>
  );
};

export const ActionTime = ({ date }: { date: string }) => (
  <Tooltip label={formatDateTime(date)} withinPortal>
    <Text size="sm" c="dimmed" style={{ whiteSpace: "nowrap" }}>
      {timeAgo(date)}
    </Text>
  </Tooltip>
);

export const ActionTarget = ({ item }: { item: AdminActionDTO }) => {
  const name = item.target_user_name ?? "Utilizator necunoscut";
  const isActive = item.target_user_status === "active";

  return (
    <Stack gap={2} miw={0}>
      <Group gap={6} wrap="nowrap">
        {isActive && item.target_user_id ? (
          <Anchor
            component={Link}
            to={`/user/${item.target_user_id}`}
            size="sm"
            fw={600}
            c="dark.8"
            truncate
          >
            {name}
          </Anchor>
        ) : (
          <Text size="sm" fw={600} c="dimmed" truncate>
            {name}
          </Text>
        )}

        {item.target_user_status === "deleted" && (
          <Badge size="xs" variant="light" color="gray" radius="sm">
            Cont șters
          </Badge>
        )}
        {item.target_user_status === "disabled" && (
          <Badge size="xs" variant="light" color="red" radius="sm">
            Dezactivat
          </Badge>
        )}
      </Group>

      {item.target_user_email && (
        <Text size="xs" c="dimmed" truncate>
          {item.target_user_email}
        </Text>
      )}

      {item.ad_title && (
        <Group gap={4} wrap="nowrap" c="dimmed">
          <IconFileX size={13} style={{ flexShrink: 0 }} />
          <Text
            size="xs"
            c="dimmed"
            td="line-through"
            truncate
            title={item.ad_title}
          >
            {item.ad_title}
          </Text>
        </Group>
      )}
    </Stack>
  );
};

export const ActionReason = ({ item }: { item: AdminActionDTO }) => {
  if (!item.reason && !item.note) {
    return (
      <Text size="sm" c="dimmed">
        —
      </Text>
    );
  }

  return (
    <Stack gap={2} miw={0}>
      {item.reason && <Text size="sm">{item.reason}</Text>}
      {item.note && (
        <Tooltip
          label={item.note}
          multiline
          w={320}
          withinPortal
          disabled={item.note.length < 90}
        >
          <Text size="xs" c="dimmed" lineClamp={2}>
            {item.note}
          </Text>
        </Tooltip>
      )}
    </Stack>
  );
};

export const ActionActor = ({
  item,
  isSelf,
}: {
  item: AdminActionDTO;
  isSelf: boolean;
}) => (
  <Group gap={4} wrap="nowrap">
    {item.actor_id ? (
      <Anchor
        component={Link}
        to={`/user/${item.actor_id}`}
        size="sm"
        c="dark.8"
        truncate
      >
        {item.actor_name}
      </Anchor>
    ) : (
      <Text size="sm" c="dimmed" truncate>
        {item.actor_name}
      </Text>
    )}
    {isSelf && (
      <Text span size="sm" c="dimmed">
        (tu)
      </Text>
    )}
  </Group>
);
