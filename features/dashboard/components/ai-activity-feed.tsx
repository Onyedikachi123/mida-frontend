import { CheckCircle2, Loader2, XCircle } from "lucide-react";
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

export function AiActivityFeed({ entries }: { entries: AiActivityEntry[] }) {
  return (
    <ul className="flex flex-col divide-y divide-border/60">
      {entries.slice(0, 6).map((entry) => {
        const Icon = STATUS_ICON[entry.status];
        const project = getProjectById(entry.projectId);
        return (
          <li key={entry.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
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
          </li>
        );
      })}
    </ul>
  );
}
