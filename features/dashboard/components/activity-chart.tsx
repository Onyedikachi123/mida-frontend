"use client";

import { AreaTrendChart } from "@/components/common/area-trend-chart";
import type { DashboardSeriesPoint } from "@/features/dashboard/services/dashboard-service";

export function ActivityChart({ data }: { data: DashboardSeriesPoint[] }) {
  return <AreaTrendChart data={data} dataKey="images" xKey="date" label="Images processed" height={224} />;
}
