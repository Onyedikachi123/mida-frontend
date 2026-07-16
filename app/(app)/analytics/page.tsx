import { Clock3, Heart, Repeat, Timer } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { SectionCard } from "@/components/common/section-card";
import { AreaTrendChart } from "@/components/common/area-trend-chart";
import { ProjectTypeChart } from "@/features/analytics/components/project-type-chart";
import { getTurnaroundTrend } from "@/features/analytics/analytics-data";

export default function AnalyticsPage() {
  const trend = getTurnaroundTrend();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader
        eyebrow="Analytics"
        title="Studio performance"
        description="How much time Mida.ai is saving your studio, and where your volume comes from."
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label="Avg turnaround" value={`${trend[trend.length - 1].hours}h`} icon={Timer} trend={{ value: "-38% vs 12wk ago", direction: "up" }} />
        <StatCard label="Editing time saved" value="90%" icon={Clock3} trend={{ value: "vs. manual workflow", direction: "up" }} />
        <StatCard label="Client satisfaction" value="95%" icon={Heart} trend={{ value: "+2pts this quarter", direction: "up" }} />
        <StatCard label="Subscription retention" value="92%" icon={Repeat} trend={{ value: "+4pts this quarter", direction: "up" }} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Turnaround time" description="Average hours from import to delivered gallery, per week.">
          <AreaTrendChart data={trend} dataKey="hours" xKey="week" label="Avg hours" />
        </SectionCard>
        <SectionCard title="Volume by shoot type" description="Total images processed, grouped by project type.">
          <ProjectTypeChart />
        </SectionCard>
      </div>
    </div>
  );
}
