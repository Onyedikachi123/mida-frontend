"use client";

import { useMemo } from "react";
import { Bar, BarChart } from "recharts";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import { seededRng } from "@/lib/mock/rng";
import type { EditAdjustments } from "@/features/editor/types";

const chartConfig = {
  count: { label: "Pixels", color: "var(--chart-1)" },
} satisfies ChartConfig;

function buildHistogram(seed: string, adjustments: EditAdjustments) {
  const rng = seededRng(seed);
  const bins = Array.from({ length: 32 }, () => 0);
  for (let i = 0; i < 600; i++) {
    let lum = (rng.float(0, 1) + rng.float(0, 1) + rng.float(0, 1)) / 3;
    lum += adjustments.exposure * 0.15;
    lum += (lum - 0.5) * (adjustments.contrast / 150);
    lum += (adjustments.whites / 600) * lum;
    lum -= (adjustments.blacks / 600) * (1 - lum);
    lum = Math.min(1, Math.max(0, lum));
    const bin = Math.min(31, Math.max(0, Math.floor(lum * 32)));
    bins[bin]++;
  }
  return bins.map((count, i) => ({ bin: i, count }));
}

export function Histogram({ seed, adjustments }: { seed: string; adjustments: EditAdjustments }) {
  const data = useMemo(() => buildHistogram(seed, adjustments), [seed, adjustments]);

  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-20 w-full">
      <BarChart data={data} margin={{ left: 0, right: 0, top: 0, bottom: 0 }}>
        <Bar dataKey="count" fill="var(--color-count)" radius={1} isAnimationActive={false} />
      </BarChart>
    </ChartContainer>
  );
}
