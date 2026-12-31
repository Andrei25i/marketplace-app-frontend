import type { AdminStatsDTO } from "@/types/stats.type";
import StatCard from "./StatCard";
import { Group, Text } from "@mantine/core";
import { IconStarFilled } from "@tabler/icons-react";
import { formatCount } from "@/utils/format.util";
import MeterList from "./MeterList";

const averageFormat = new Intl.NumberFormat("ro-RO", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const RatingsCard = ({ reviews }: { reviews: AdminStatsDTO["reviews"] }) => (
  <StatCard title="Recenzii">
    {reviews.average !== null && (
      <Group gap={6} align="center" mb="md">
        <Text fz={28} fw={700} lh={1}>
          {averageFormat.format(reviews.average)}
        </Text>
        <IconStarFilled size={20} color="var(--mantine-color-yellow-5)" />
        <Text size="sm" c="dimmed">
          din {formatCount(reviews.total, "recenzie", "recenzii")}
        </Text>
      </Group>
    )}

    <MeterList
      items={reviews.distribution.map(({ rating, count }) => ({
        key: String(rating),
        label: rating === 1 ? "1 stea" : `${rating} stele`,
        value: count,
      }))}
      emptyText="Încă nu există recenzii."
    />
  </StatCard>
);
export default RatingsCard;
