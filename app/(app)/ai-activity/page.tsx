"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { getAiActivity } from "@/lib/mock/ai-activity";
import { getProjectById } from "@/lib/mock/projects";
import { formatDuration, formatNumber, formatRelativeTime } from "@/lib/format";
import type { AiActivityEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_ICON: Record<AiActivityEntry["status"], typeof CheckCircle2> = {
  completed: CheckCircle2,
  processing: Loader2,
  failed: XCircle,
};

const STATUS_CLASS: Record<AiActivityEntry["status"], string> = {
  completed: "text-success",
  processing: "text-primary-dark animate-spin",
  failed: "text-destructive",
};

type Filter = "all" | AiActivityEntry["status"];

export default function AiActivityPage() {
  const activity = getAiActivity();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(
    () => (filter === "all" ? activity : activity.filter((a) => a.status === filter)),
    [activity, filter],
  );

  const counts = useMemo(
    () => ({
      completed: activity.filter((a) => a.status === "completed").length,
      processing: activity.filter((a) => a.status === "processing").length,
      failed: activity.filter((a) => a.status === "failed").length,
    }),
    [activity],
  );

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <PageHeader eyebrow="AI Activity" title="AI processing log" description="Every AI job run across your studio." />

      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Completed" value={formatNumber(counts.completed)} icon={CheckCircle2} />
        <StatCard label="Processing" value={formatNumber(counts.processing)} icon={Loader2} />
        <StatCard label="Failed" value={formatNumber(counts.failed)} icon={XCircle} />
      </div>

      <ToggleGroup variant="outline" size="sm" value={[filter]} onValueChange={(v) => v[0] && setFilter(v[0] as Filter)}>
        <ToggleGroupItem value="all">All</ToggleGroupItem>
        <ToggleGroupItem value="completed">Completed</ToggleGroupItem>
        <ToggleGroupItem value="processing">Processing</ToggleGroupItem>
        <ToggleGroupItem value="failed">Failed</ToggleGroupItem>
      </ToggleGroup>

      <div className="surface-card divide-y divide-border/60 rounded-2xl">
        {filtered.map((entry) => {
          const Icon = STATUS_ICON[entry.status];
          const project = getProjectById(entry.projectId);
          return (
            <div key={entry.id} className="flex items-center gap-3 p-4">
              <Icon className={cn("size-4 shrink-0", STATUS_CLASS[entry.status])} />
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-medium text-foreground">{entry.action}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {project?.name ?? "Unknown project"} · {formatNumber(entry.imageCount)} images
                </span>
              </div>
              <div className="flex flex-col items-end text-xs text-muted-foreground">
                <span>{formatDuration(entry.durationMs)}</span>
                <span>{formatRelativeTime(entry.createdAt)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
