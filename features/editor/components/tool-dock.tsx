"use client";

import { toast } from "sonner";
import { Crop, MousePointer2, Paintbrush, Wand2 } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useEditorStore } from "@/features/editor/editor-store";
import type { EditorTool } from "@/features/editor/types";
import { cn } from "@/lib/utils";

const TOOLS: { id: EditorTool; icon: typeof MousePointer2; label: string; hint: string }[] = [
  { id: "adjust", icon: MousePointer2, label: "Adjust", hint: "Select and adjust with the panel sliders" },
  { id: "crop", icon: Crop, label: "Crop", hint: "Drag the frame edges to recompose" },
  { id: "mask", icon: Wand2, label: "Mask", hint: "Paint an AI mask to target retouching" },
  { id: "brush", icon: Paintbrush, label: "Brush", hint: "Manually brush in local adjustments" },
];

export function ToolDock() {
  const tool = useEditorStore((s) => s.tool);
  const setTool = useEditorStore((s) => s.setTool);

  function handleSelect(id: EditorTool, hint: string) {
    setTool(id);
    if (id !== "adjust") toast.message(hint);
  }

  return (
    <div className="flex w-14 flex-col items-center gap-1 border-r border-white/10 bg-black/30 py-3">
      {TOOLS.map((t) => (
        <Tooltip key={t.id}>
          <TooltipTrigger
            render={
              <button
                onClick={() => handleSelect(t.id, t.hint)}
                className={cn(
                  "flex size-9 items-center justify-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white",
                  tool === t.id && "bg-primary/20 text-primary-dark",
                )}
              />
            }
          >
            <t.icon className="size-4.5" />
          </TooltipTrigger>
          <TooltipContent side="right">{t.label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
