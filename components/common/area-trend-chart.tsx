"use client";

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

interface AreaTrendChartProps<T> {
  data: T[];
  dataKey: Extract<keyof T, string>;
  xKey: Extract<keyof T, string>;
  label: string;
  height?: number;
  color?: string;
}

export function AreaTrendChart<T extends object>({
  data,
  dataKey,
  xKey,
  label,
  height = 224,
  color = "var(--chart-1)",
}: AreaTrendChartProps<T>) {
  const chartConfig = {
    [dataKey]: { label, color },
  } satisfies ChartConfig;
  const gradientId = `fill-${dataKey}`;

  return (
    <ChartContainer config={chartConfig} className="aspect-auto w-full" style={{ height }}>
      <AreaChart data={data as Record<string, unknown>[]} margin={{ left: 0, right: 8, top: 8 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={`var(--color-${dataKey})`} stopOpacity={0.35} />
            <stop offset="100%" stopColor={`var(--color-${dataKey})`} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--border)" strokeOpacity={0.6} />
        <XAxis dataKey={xKey} tickLine={false} axisLine={false} tickMargin={8} interval={2} fontSize={11} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
        <Area
          dataKey={dataKey}
          type="monotone"
          stroke={`var(--color-${dataKey})`}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
        />
      </AreaChart>
    </ChartContainer>
  );
}
