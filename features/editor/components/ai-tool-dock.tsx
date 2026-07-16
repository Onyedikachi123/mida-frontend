"use client";

import { toast } from "sonner";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { AI_TOOLS } from "@/features/editor/constants";
import { useEditorStore } from "@/features/editor/editor-store";
import { mockDelayInRange } from "@/lib/mock/delay";

export function AiToolDock() {
  const aiRunning = useEditorStore((s) => s.aiRunning);
  const aiCompleted = useEditorStore((s) => s.aiCompleted);
  const startAiJob = useEditorStore((s) => s.startAiJob);
  const completeAiJob = useEditorStore((s) => s.completeAiJob);

  async function runTool(id: string, label: string, range: [number, number]) {
    if (aiRunning[id]) return;
    startAiJob(id);
    const duration = await mockDelayInRange(range[0], range[1]);
    completeAiJob(id);
    toast.success(`${label} complete`, {
      description: `Processed in ${(duration / 1000).toFixed(1)}s`,
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs text-muted-foreground">
        Run AI retouching on this frame. Each pass is non-destructive and stacks with manual edits.
      </p>
      {AI_TOOLS.map((tool) => {
        const running = !!aiRunning[tool.id];
        const done = !!aiCompleted[tool.id];
        return (
          <button
            key={tool.id}
            onClick={() => runTool(tool.id, tool.label, tool.durationMs)}
            disabled={running}
            className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/50 p-3 text-left transition-colors hover:border-primary/40 hover:bg-primary/5 disabled:cursor-wait"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary-dark">
              {running ? (
                <Loader2 className="size-4 animate-spin" />
              ) : done ? (
                <CheckCircle2 className="size-4 text-success" />
              ) : (
                <Sparkles className="size-4" />
              )}
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-sm font-medium text-foreground">{tool.label}</span>
              <span className="truncate text-xs text-muted-foreground">{tool.description}</span>
            </div>
            {done && !running && (
              <span className="shrink-0 text-[10px] font-medium text-success">Applied</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
