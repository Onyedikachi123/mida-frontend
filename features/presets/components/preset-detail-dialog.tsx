"use client";

import { useState } from "react";
import Image from "next/image";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { picsumUrl } from "@/lib/mock/images";
import { buildFilterCss } from "@/lib/filter-css";
import { formatNumber } from "@/lib/format";
import { fetchCullableProjects, applyStyleToProject } from "@/lib/services/catalog-service";
import type { Preset } from "@/lib/types";

const ADJUSTMENT_LABELS: Record<keyof Preset["adjustments"], string> = {
  exposure: "Exposure",
  contrast: "Contrast",
  highlights: "Highlights",
  shadows: "Shadows",
  whites: "Whites",
  blacks: "Blacks",
  temperature: "Temperature",
  tint: "Tint",
  vibrance: "Vibrance",
  saturation: "Saturation",
  clarity: "Clarity",
  grain: "Grain",
};

export function PresetDetailDialog({ preset, open, onOpenChange }: { preset: Preset | null; open: boolean; onOpenChange: (open: boolean) => void }) {
  const [projectId, setProjectId] = useState("");
  const { data: projects } = useQuery({ queryKey: ["catalog", "projects"], queryFn: fetchCullableProjects });

  const applyMutation = useMutation({
    mutationFn: () => applyStyleToProject(projectId),
    onSuccess: ({ project, imageCount }) => {
      toast.success(`Applied "${preset?.name}" to ${project.name}`, {
        description: `${formatNumber(imageCount)} images updated`,
      });
      onOpenChange(false);
      setProjectId("");
    },
  });

  if (!preset) return null;
  const filter = buildFilterCss(preset.adjustments);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="grid gap-0 overflow-hidden p-0 sm:max-w-2xl">
        <div className="relative aspect-16/9">
          <Image src={picsumUrl(preset.coverSeed, 960, 540)} alt={preset.name} fill style={{ filter }} className="object-cover" />
        </div>
        <div className="flex flex-col gap-4 p-5">
          <DialogHeader>
            <DialogTitle>{preset.name}</DialogTitle>
            <DialogDescription>{preset.description}</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-3 gap-x-4 gap-y-2 rounded-xl bg-muted/30 p-3 text-xs sm:grid-cols-4">
            {(Object.keys(preset.adjustments) as Array<keyof Preset["adjustments"]>).map((key) => (
              <div key={key} className="flex flex-col">
                <span className="text-muted-foreground">{ADJUSTMENT_LABELS[key]}</span>
                <span className="font-mono font-medium text-foreground">
                  {preset.adjustments[key] > 0 ? "+" : ""}
                  {preset.adjustments[key]}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Select value={projectId} onValueChange={(v) => v && setProjectId(v)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a project to apply to" />
              </SelectTrigger>
              <SelectContent>
                {projects?.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.name} · {formatNumber(project.imageCount)} images
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              className="glow-ring shrink-0"
              disabled={!projectId || applyMutation.isPending}
              onClick={() => applyMutation.mutate()}
            >
              {applyMutation.isPending ? <Loader2 className="size-4 animate-spin" /> : <Sparkles data-icon="inline-start" />}
              Apply
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
