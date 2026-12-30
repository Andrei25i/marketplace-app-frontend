import RequestErrorAlert from "@/components/ui/feedback/RequestErrorAlert";
import { useAdminStats } from "@/hooks/admin/useAdminStats";
import { formatNumber } from "@/utils/format.util";
import { SimpleGrid, Skeleton, Stack, Title } from "@mantine/core";
import {
  IconActivity,
  IconMessages,
  IconSpeakerphone,
  IconUsers,
} from "@tabler/icons-react";
import StatTile from "./components/stats/StatTile";
import ActivityChart from "./components/stats/ActivityChart";
import StatCard from "./components/stats/StatCard";
import MeterList from "./components/stats/MeterList";
import RatingsCard from "./components/stats/RatingsCard";
import ModerationCard from "./components/stats/ModerationCard";

const KPI_COLS = { base: 1, xs: 2, md: 4 };
const CARD_COLS = { base: 1, md: 2 };

const StatsSkeleton = () => (
  <>
    <SimpleGrid cols={KPI_COLS}>
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={index} h={118} radius="md" />
      ))}
    </SimpleGrid>
    <Skeleton h={310} radius="md" />
    <SimpleGrid cols={CARD_COLS}>
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={index} h={260} radius="md" />
      ))}
    </SimpleGrid>
  </>
);

const AdminStats = () => {
  const { data, isLoading, error, refetch } = useAdminStats();

  const renderContent = () => {
    if (error) {
      return (
        <RequestErrorAlert message={error} onRetry={() => void refetch()} />
      );
    }

    if (isLoading || !data) return <StatsSkeleton />;

    const { totals } = data;
    const activeShare = totals.users
      ? Math.round((totals.active_users_7d / totals.users) * 100)
      : 0;
    const messagesPerDay = Math.round(totals.messages_30d / 30);

    return (
      <>
        <SimpleGrid cols={KPI_COLS}>
          <StatTile
            label="Utilizatori"
            value={totals.users}
            hint={`+${formatNumber(totals.new_users_30d)} în ultimele 30 de zile`}
            icon={IconUsers}
          />
          <StatTile
            label="Activi în ultimele 7 zile"
            value={totals.active_users_7d}
            hint={`${activeShare}% din utilizatori`}
            icon={IconActivity}
          />
          <StatTile
            label="Anunțuri active"
            value={totals.active_ads}
            hint={`+${formatNumber(totals.new_ads_30d)} în ultimele 30 de zile`}
            icon={IconSpeakerphone}
          />
          <StatTile
            label="Mesaje în 30 de zile"
            value={totals.messages_30d}
            hint={`~${formatNumber(messagesPerDay)} pe zi`}
            icon={IconMessages}
          />
        </SimpleGrid>

        <ActivityChart daily={data.daily} />

        <SimpleGrid cols={CARD_COLS}>
          <ModerationCard items={data.moderation_30d} />

          <StatCard title="Anunțuri pe categorii">
            <MeterList
              items={data.ads_by_category.map((row) => ({
                key: row.name,
                label: row.name,
                value: row.count,
              }))}
              emptyText="Încă nu există anunțuri active."
            />
          </StatCard>

          <StatCard title="Orașe cu cele mai multe anunțuri">
            <MeterList
              items={data.top_cities.map((row) => ({
                key: row.city,
                label: row.city,
                value: row.count,
              }))}
              emptyText="Încă nu există anunțuri active."
            />
          </StatCard>

          <RatingsCard reviews={data.reviews} />
        </SimpleGrid>
      </>
    );
  };

  return (
    <Stack gap="lg">
      <Stack gap={2}>
        <Title order={1} size="h3">
          Statistici
        </Title>
      </Stack>

      {renderContent()}
    </Stack>
  );
};

export default AdminStats;
