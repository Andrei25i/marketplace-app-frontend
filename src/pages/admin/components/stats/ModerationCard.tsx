import type { AdminStatsDTO } from "@/types/stats.type";
import { formatNumber } from "@/utils/format.util";
import { Anchor, Group, Stack, Text } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { ActionBadge } from "../AdminActionParts";
import StatCard from "./StatCard";

type ModerationCardProps = {
  items: AdminStatsDTO["moderation_30d"];
};

const ModerationCard = ({ items }: ModerationCardProps) => (
  <StatCard
    title="Moderare în ultimele 30 de zile"
    action={
      <Anchor component={Link} to="/admin/actions" size="sm">
        <Group gap={4}>
          Vezi istoricul <IconArrowRight size={14} />
        </Group>
      </Anchor>
    }
  >
    {items.length === 0 ? (
      <Text size="sm" c="dimmed">
        Nicio acțiune în ultimele 30 de zile.
      </Text>
    ) : (
      <Stack gap="sm">
        {items.map((item) => (
          <Group key={item.action} justify="space-between">
            <ActionBadge action={item.action} />
            <Text size="sm" fw={600}>
              {formatNumber(item.count)}
            </Text>
          </Group>
        ))}
      </Stack>
    )}
  </StatCard>
);

export default ModerationCard;
