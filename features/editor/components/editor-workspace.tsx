"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useHotkeys } from "react-hotkeys-hook";
import { Loader2 } from "lucide-react";
import { EditorTopbar } from "@/features/editor/components/editor-topbar";
import { ToolDock } from "@/features/editor/components/tool-dock";
import { EditorCanvas } from "@/features/editor/components/editor-canvas";
import { Filmstrip } from "@/features/editor/components/filmstrip";
import { InspectorPanel } from "@/features/editor/components/inspector-panel";
import { Histogram } from "@/features/editor/components/histogram";
import { useEditorProject, useEditorImages } from "@/features/editor/hooks/use-editor-data";
import { useEditorStore } from "@/features/editor/editor-store";
import { ErrorState } from "@/components/common/error-state";

function projectIdFromAsset(assetId: string): string {
  return assetId.replace(/-img-\d+$/, "");
}

export function EditorWorkspace({ assetId }: { assetId: string }) {
  const router = useRouter();
  const projectId = projectIdFromAsset(assetId);

  const { data: project, isError: projectError } = useEditorProject(projectId);
  const { data: images, isPending, isError: imagesError, refetch } = useEditorImages(projectId);

  const loadAsset = useEditorStore((s) => s.loadAsset);
  const storedAssetId = useEditorStore((s) => s.assetId);
  const adjustments = useEditorStore((s) => s.adjustments);
  const undo = useEditorStore((s) => s.undo);
  const redo = useEditorStore((s) => s.redo);

  useEffect(() => {
    if (storedAssetId !== assetId) loadAsset(assetId);
  }, [assetId, storedAssetId, loadAsset]);

  const index = useMemo(() => images?.findIndex((i) => i.id === assetId) ?? -1, [images, assetId]);
  const image = index >= 0 ? images?.[index] : undefined;

  function navigate(direction: "prev" | "next") {
    if (!images || index < 0) return;
    const nextIndex = direction === "next" ? Math.min(images.length - 1, index + 1) : Math.max(0, index - 1);
    router.push(`/editor/${images[nextIndex].id}`);
  }

  useHotkeys("mod+z", (e) => {
    e.preventDefault();
    undo();
  });
  useHotkeys("mod+shift+z", (e) => {
    e.preventDefault();
    redo();
  });
  useHotkeys("bracketleft", () => navigate("prev"));
  useHotkeys("bracketright", () => navigate("next"));

  if (projectError || imagesError) {
    return (
      <div className="flex h-dvh items-center justify-center bg-[#0a0a0a] p-6">
        <ErrorState
          title="Couldn't load this frame"
          description="The project or image data failed to load."
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  if (isPending || !project || !images || !image) {
    return (
      <div className="flex h-dvh items-center justify-center gap-2 bg-[#0a0a0a] text-white/70">
        <Loader2 className="size-4 animate-spin" />
        Loading editor…
      </div>
    );
  }

  return (
    <div className="flex h-dvh flex-col bg-[#0a0a0a]">
      <EditorTopbar project={project} index={index} total={images.length} />
      <div className="flex min-h-0 flex-1">
        <ToolDock />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="min-h-0 flex-1">
            <EditorCanvas image={image} />
          </div>
          <Filmstrip images={images} activeId={assetId} onSelect={(id) => router.push(`/editor/${id}`)} />
        </div>
        <div className="flex w-80 shrink-0 flex-col border-l border-white/10 bg-black/30 p-3 text-white">
          <Histogram seed={image.seed} adjustments={adjustments} />
          <div className="mt-3 min-h-0 flex-1">
            <InspectorPanel image={image} />
          </div>
        </div>
      </div>
    </div>
  );
}
