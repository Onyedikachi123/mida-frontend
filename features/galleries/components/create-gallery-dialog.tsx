"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { fetchCullableProjects } from "@/lib/services/catalog-service";
import { useCreateGallery } from "@/features/galleries/hooks/use-galleries";

export function CreateGalleryDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter();
  const [projectId, setProjectId] = useState("");
  const [title, setTitle] = useState("");
  const { data: projects } = useQuery({ queryKey: ["catalog", "projects"], queryFn: fetchCullableProjects });
  const createMutation = useCreateGallery();

  const selectedProject = projects?.find((p) => p.id === projectId);

  function handleCreate() {
    if (!selectedProject) return;
    createMutation.mutate(
      { projectId, title: title || `${selectedProject.name} — Client Gallery` },
      {
        onSuccess: (gallery) => {
          toast.success("Gallery created", { description: gallery.title });
          onOpenChange(false);
          setProjectId("");
          setTitle("");
          router.push(`/galleries/${gallery.id}`);
        },
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create a client gallery</DialogTitle>
          <DialogDescription>Picks and non-blurry frames from the project are added automatically.</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label>Project</Label>
            <Select value={projectId} onValueChange={(v) => v && setProjectId(v)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a project" />
              </SelectTrigger>
              <SelectContent>
                {projects?.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>Gallery title (optional)</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={selectedProject ? `${selectedProject.name} — Client Gallery` : "Gallery title"}
            />
          </div>
        </div>

        <Button className="glow-ring w-full" disabled={!projectId || createMutation.isPending} onClick={handleCreate}>
          {createMutation.isPending ? <Loader2 className="size-4 animate-spin" /> : <Sparkles data-icon="inline-start" />}
          Create gallery
        </Button>
      </DialogContent>
    </Dialog>
  );
}
