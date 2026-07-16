"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fetchCullableProjects, applyStyleToProject } from "@/lib/services/catalog-service";
import { formatNumber } from "@/lib/format";

interface ApplyStyleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  itemLabel: string;
}

export function ApplyStyleDialog({ open, onOpenChange, itemLabel }: ApplyStyleDialogProps) {
  const [projectId, setProjectId] = useState<string>("");
  const { data: projects } = useQuery({ queryKey: ["catalog", "projects"], queryFn: fetchCullableProjects });

  const applyMutation = useMutation({
    mutationFn: () => applyStyleToProject(projectId),
    onSuccess: ({ project, imageCount }) => {
      toast.success(`Applied "${itemLabel}" to ${project.name}`, {
        description: `${formatNumber(imageCount)} images updated`,
      });
      onOpenChange(false);
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Apply &ldquo;{itemLabel}&rdquo;</DialogTitle>
          <DialogDescription>Choose a project to apply this style across every image.</DialogDescription>
        </DialogHeader>

        <Select value={projectId} onValueChange={(v) => v && setProjectId(v)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a project" />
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
          className="glow-ring w-full"
          disabled={!projectId || applyMutation.isPending}
          onClick={() => applyMutation.mutate()}
        >
          {applyMutation.isPending ? <Loader2 className="size-4 animate-spin" /> : <Sparkles data-icon="inline-start" />}
          Apply to project
        </Button>
      </DialogContent>
    </Dialog>
  );
}
