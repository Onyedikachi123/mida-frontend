"use client";

import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { getProjects } from "@/lib/mock/projects";
import type { ProjectType } from "@/lib/types";

const TYPE_LABEL: Record<ProjectType, string> = {
  wedding: "Wedding",
  portrait: "Portrait",
  fashion: "Fashion",
  event: "Event",
  content: "Content",
};

const chartConfig = {
  wedding: { label: "Wedding", color: "var(--chart-1)" },
  portrait: { label: "Portrait", color: "var(--chart-2)" },
  fashion: { label: "Fashion", color: "var(--chart-3)" },
  event: { label: "Event", color: "var(--chart-4)" },
  content: { label: "Content", color: "var(--chart-5)" },
} satisfies ChartConfig;

export function ProjectTypeChart() {
  const projects = getProjects();
  const byType = (Object.keys(TYPE_LABEL) as ProjectType[]).map((type) => {
    const inType = projects.filter((p) => p.type === type);
    return {
      type,
      label: TYPE_LABEL[type],
      images: inType.reduce((sum, p) => sum + p.imageCount, 0),
      fill: `var(--color-${type})`,
    };
  });

  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
      <BarChart data={byType} margin={{ left: 0, right: 8, top: 8 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" strokeOpacity={0.6} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} fontSize={11} />
        <YAxis tickLine={false} axisLine={false} width={40} fontSize={11} />
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Bar dataKey="images" radius={6}>
          {byType.map((entry) => (
            <Cell key={entry.type} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
