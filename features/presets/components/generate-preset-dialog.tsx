"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2, ScanEye, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { fetchCullableProjects } from "@/lib/services/catalog-service";
import { useGeneratePreset } from "@/features/presets/hooks/use-presets";

export function GeneratePresetDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [projectId, setProjectId] = useState("");
  const { data: projects } = useQuery({ queryKey: ["catalog", "projects"], queryFn: fetchCullableProjects });
  const generateMutation = useGeneratePreset();

  const selectedProject = projects?.find((p) => p.id === projectId);

  function handleGenerate() {
    if (!selectedProject) return;
    generateMutation.mutate(selectedProject.name);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) {
          setProjectId("");
          generateMutation.reset();
        }
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Generate a preset from your style</DialogTitle>
          <DialogDescription>
            Mida.ai analyzes your finished edits from a catalog and produces a reusable preset.
          </DialogDescription>
        </DialogHeader>

        {generateMutation.isSuccess ? (
          <div className="flex flex-col items-center gap-3 rounded-xl bg-primary/5 p-6 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/15 text-primary-dark">
              <Sparkles className="size-5" />
            </div>
            <p className="font-heading text-sm font-semibold text-foreground">
              &ldquo;{generateMutation.data.preset.name}&rdquo; created
            </p>
            <p className="text-xs text-muted-foreground">
              Learned from {generateMutation.data.analyzedImages} images. It now appears in your preset library.
            </p>
            <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
              Done
            </Button>
          </div>
        ) : (
          <>
            <Select value={projectId} onValueChange={(v) => v && setProjectId(v)} disabled={generateMutation.isPending}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a catalog to learn from" />
              </SelectTrigger>
              <SelectContent>
                {projects?.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button className="glow-ring w-full" disabled={!projectId || generateMutation.isPending} onClick={handleGenerate}>
              {generateMutation.isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Analyzing {selectedProject?.imageCount ?? 0} images…
                </>
              ) : (
                <>
                  <ScanEye data-icon="inline-start" />
                  Analyze &amp; generate
                </>
              )}
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
