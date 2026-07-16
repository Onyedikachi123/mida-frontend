"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Aperture, ChevronLeft, Download, Redo2, RotateCcw, Undo2, ZoomIn, ZoomOut } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useEditorStore } from "@/features/editor/editor-store";
import type { Project } from "@/lib/types";

export function EditorTopbar({ project, index, total }: { project: Project; index: number; total: number }) {
  const router = useRouter();
  const historyIndex = useEditorStore((s) => s.historyIndex);
  const history = useEditorStore((s) => s.history);
  const undo = useEditorStore((s) => s.undo);
  const redo = useEditorStore((s) => s.redo);
  const resetAdjustments = useEditorStore((s) => s.resetAdjustments);
  const zoom = useEditorStore((s) => s.zoom);
  const setZoom = useEditorStore((s) => s.setZoom);

  return (
    <header className="flex h-13 items-center gap-3 border-b border-white/10 bg-black/40 px-3 text-white">
      <Link
        href={`/culling?project=${project.id}`}
        className={buttonVariants({ variant: "ghost", size: "icon-sm", className: "text-white/70 hover:bg-white/10 hover:text-white" })}
      >
        <ChevronLeft />
      </Link>

      <div className="flex items-center gap-1.5 text-sm">
        <Aperture className="size-3.5 text-primary-dark" />
        <span className="font-medium">{project.name}</span>
        <span className="text-white/40">
          · frame {index + 1} of {total}
        </span>
      </div>

      <div className="ml-auto flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-white/70 hover:bg-white/10 hover:text-white disabled:opacity-30"
          disabled={historyIndex <= 0}
          onClick={undo}
        >
          <Undo2 />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-white/70 hover:bg-white/10 hover:text-white disabled:opacity-30"
          disabled={historyIndex >= history.length - 1}
          onClick={redo}
        >
          <Redo2 />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-white/70 hover:bg-white/10 hover:text-white"
          onClick={resetAdjustments}
          title="Reset all adjustments"
        >
          <RotateCcw />
        </Button>

        <div className="mx-2 h-5 w-px bg-white/15" />

        <Button
          variant="ghost"
          size="icon-sm"
          className="text-white/70 hover:bg-white/10 hover:text-white"
          onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
        >
          <ZoomOut />
        </Button>
        <span className="w-10 text-center font-mono text-xs text-white/70">{Math.round(zoom * 100)}%</span>
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-white/70 hover:bg-white/10 hover:text-white"
          onClick={() => setZoom(Math.min(2, zoom + 0.1))}
        >
          <ZoomIn />
        </Button>

        <div className="mx-2 h-5 w-px bg-white/15" />

        <Button
          size="sm"
          className="glow-ring"
          onClick={() =>
            toast.success("Queued for export", {
              description: `${project.name} · frame ${index + 1}`,
              action: { label: "View exports", onClick: () => router.push("/exports") },
            })
          }
        >
          <Download data-icon="inline-start" />
          Export
        </Button>
      </div>
    </header>
  );
}
