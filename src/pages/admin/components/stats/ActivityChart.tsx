import type { AdminStatsDaily, AdminStatsSeries } from "@/types/stats.type";
import { formatNumber, formatShortDate } from "@/utils/format.util";
import { useState } from "react";
import StatCard from "./StatCard";
import { BarChart } from "@mantine/charts";
import { SegmentedControl } from "@mantine/core";

const SERIES_OPTIONS: { value: AdminStatsSeries; label: string }[] = [
  { value: "ads", label: "Anunțuri" },
  { value: "users", label: "Utilizatori" },
  { value: "messages", label: "Mesaje" },
];

const TOOLTIP_LABELS: Record<AdminStatsSeries, string> = {
  ads: "Anunțuri noi",
  users: "Utilizatori noi",
  messages: "Mesaje",
};

const ActivityChart = ({ daily }: { daily: AdminStatsDaily[] }) => {
  const [series, setSeries] = useState<AdminStatsSeries>("ads");

  const data = daily.map((day) => ({
    day: formatShortDate(day.date),
    value: day[series],
  }));

  return (
    <StatCard
      title="Activitate în ultimele 30 de zile"
      action={
        <SegmentedControl
          size="xs"
          data={SERIES_OPTIONS}
          value={series}
          onChange={(value) => setSeries(value as AdminStatsSeries)}
        />
      }
    >
      <BarChart
        h={240}
        data={data}
        dataKey="day"
        series={[
          { name: "value", label: TOOLTIP_LABELS[series], color: "primary.6" },
        ]}
        tickLine="none"
        gridAxis="y"
        valueFormatter={formatNumber}
        maxBarWidth={16}
        barProps={{ radius: [4, 4, 0, 0] }}
        yAxisProps={{ allowDecimals: false, width: 32 }}
        xAxisProps={{ interval: "preserveStartEnd", minTickGap: 24 }}
      />
    </StatCard>
  );
};

export default ActivityChart;
