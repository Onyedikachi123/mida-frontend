"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Layers, Loader2, Play } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { fetchCullableProjects } from "@/lib/services/catalog-service";
import { getPresets } from "@/lib/mock/presets";
import { getAiActivity } from "@/lib/mock/ai-activity";
import { getProjectById } from "@/lib/mock/projects";
import { AI_TOOLS } from "@/features/editor/constants";
import { runBatchJob } from "@/features/batch/services/batch-service";
import { formatDuration, formatNumber, formatRelativeTime } from "@/lib/format";

export default function BatchEditingPage() {
  const { data: projects } = useQuery({ queryKey: ["catalog", "projects"], queryFn: fetchCullableProjects });
  const presets = getPresets();
  const recentRuns = getAiActivity().filter((a) => a.action === "Batch Export" || a.imageCount > 100).slice(0, 6);

  const [projectId, setProjectId] = useState("");
  const [presetId, setPresetId] = useState("");
  const [selectedActions, setSelectedActions] = useState<string[]>(["skin-retouch", "teeth-whiten"]);

  const batchMutation = useMutation({
    mutationFn: () => runBatchJob(projectId, selectedActions.length),
    onSuccess: (result) => {
      toast.success(`Batch complete on ${result.projectName}`, {
        description: `${formatNumber(result.imageCount)} images · ${result.actionCount} actions · ${formatDuration(result.durationMs)}`,
      });
    },
  });

  function toggleAction(id: string) {
    setSelectedActions((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <PageHeader
        eyebrow="Batch Editing"
        title="Apply edits to a whole shoot at once"
        description="Run a preset and a stack of AI actions across every pick in a project."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Configure batch run">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Project</Label>
              <Select value={projectId} onValueChange={(v) => v && setProjectId(v)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a project" />
                </SelectTrigger>
                <SelectContent>
                  {projects?.map((project) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name} · {formatNumber(project.pickCount)} picks
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label>Preset</Label>
              <Select value={presetId} onValueChange={(v) => v && setPresetId(v)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a preset" />
                </SelectTrigger>
                <SelectContent>
                  {presets.map((preset) => (
                    <SelectItem key={preset.id} value={preset.id}>
                      {preset.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label>AI actions</Label>
              {AI_TOOLS.slice(0, 5).map((tool) => (
                <label key={tool.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Checkbox
                    checked={selectedActions.includes(tool.id)}
                    onCheckedChange={() => toggleAction(tool.id)}
                  />
                  {tool.label}
                </label>
              ))}
            </div>

            <Button
              className="glow-ring"
              disabled={!projectId || batchMutation.isPending}
              onClick={() => batchMutation.mutate()}
            >
              {batchMutation.isPending ? <Loader2 className="size-4 animate-spin" /> : <Play data-icon="inline-start" />}
              Run batch
            </Button>
          </div>
        </SectionCard>

        <SectionCard title="Recent batch runs" description="Latest large-scale operations across your studio.">
          {recentRuns.length === 0 ? (
            <p className="text-sm text-muted-foreground">No batch runs yet.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-border/60">
              {recentRuns.map((run) => {
                const project = getProjectById(run.projectId);
                return (
                  <li key={run.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary-dark">
                      <Layers className="size-4" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-medium text-foreground">{project?.name ?? "Unknown"}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatNumber(run.imageCount)} images · {formatDuration(run.durationMs)}
                      </span>
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground">{formatRelativeTime(run.createdAt)}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </SectionCard>
      </div>
    </div>
  );
}
