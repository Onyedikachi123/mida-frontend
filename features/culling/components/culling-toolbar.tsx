"use client";

import { CheckCheck, RotateCcw, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Button } from "@/components/ui/button";
import type { CullingFilter } from "@/features/culling/culling-store";
import type { Project } from "@/lib/types";

interface CullingToolbarProps {
  projects: Project[];
  projectId: string;
  onProjectChange: (id: string) => void;
  filter: CullingFilter;
  onFilterChange: (filter: CullingFilter) => void;
  counts: Record<CullingFilter, number>;
  onAcceptRecommended: () => void;
  onRejectFlagged: () => void;
  onResetAll: () => void;
}

const FILTERS: { value: CullingFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "recommended", label: "Recommended" },
  { value: "pick", label: "Picked" },
  { value: "reject", label: "Rejected" },
  { value: "unflagged", label: "Unflagged" },
  { value: "duplicate", label: "Duplicates" },
  { value: "blurry", label: "Blurry" },
];

export function CullingToolbar({
  projects,
  projectId,
  onProjectChange,
  filter,
  onFilterChange,
  counts,
  onAcceptRecommended,
  onRejectFlagged,
  onResetAll,
}: CullingToolbarProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Select value={projectId} onValueChange={(v) => v && onProjectChange(v)}>
          <SelectTrigger className="min-w-56">
            <SelectValue placeholder="Select a project" />
          </SelectTrigger>
          <SelectContent>
            {projects.map((project) => (
              <SelectItem key={project.id} value={project.id}>
                {project.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={onRejectFlagged}>
            <Trash2 data-icon="inline-start" />
            Reject blurry &amp; duplicates
          </Button>
          <Button size="sm" className="glow-ring" onClick={onAcceptRecommended}>
            <CheckCheck data-icon="inline-start" />
            Accept AI recommendations
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={onResetAll} title="Clear all flags">
            <RotateCcw />
          </Button>
        </div>
      </div>

      <ToggleGroup
        variant="outline"
        size="sm"
        value={[filter]}
        onValueChange={(v) => {
          const next = v[0];
          if (next) onFilterChange(next as CullingFilter);
        }}
        className="flex-wrap"
      >
        {FILTERS.map((f) => (
          <ToggleGroupItem key={f.value} value={f.value} className="gap-1.5">
            {f.label}
            <span className="text-muted-foreground">{counts[f.value]}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
