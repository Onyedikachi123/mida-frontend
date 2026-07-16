"use client";

import { useCallback, useRef } from "react";
import Image from "next/image";
import { GripVertical } from "lucide-react";
import { picsumUrl } from "@/lib/mock/images";
import { useEditorStore } from "@/features/editor/editor-store";
import { computeFilterCss } from "@/features/editor/utils/compute-filter";
import type { PhotoAsset } from "@/lib/types";

export function EditorCanvas({ image }: { image: PhotoAsset }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const adjustments = useEditorStore((s) => s.adjustments);
  const compareValue = useEditorStore((s) => s.compareValue);
  const setCompareValue = useEditorStore((s) => s.setCompareValue);
  const zoom = useEditorStore((s) => s.zoom);
  const tool = useEditorStore((s) => s.tool);
  const aiCompleted = useEditorStore((s) => s.aiCompleted);

  const filter = computeFilterCss(adjustments, Object.keys(aiCompleted).length);
  const src = picsumUrl(image.seed, 1400, Math.round((1400 * image.height) / image.width));

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      const container = containerRef.current;
      if (!container) return;

      function updateFromClientX(clientX: number) {
        const rect = container!.getBoundingClientRect();
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setCompareValue(Math.min(100, Math.max(0, pct)));
      }

      updateFromClientX(e.clientX);

      function handleMove(ev: PointerEvent) {
        updateFromClientX(ev.clientX);
      }
      function handleUp() {
        window.removeEventListener("pointermove", handleMove);
        window.removeEventListener("pointerup", handleUp);
      }
      window.addEventListener("pointermove", handleMove);
      window.addEventListener("pointerup", handleUp);
    },
    [setCompareValue],
  );

  return (
    <div className="flex h-full items-center justify-center overflow-hidden bg-[#0a0a0a] p-6">
      <div
        ref={containerRef}
        className="relative aspect-3/2 max-h-full max-w-full overflow-hidden rounded-md shadow-2xl"
        style={{ transform: `scale(${zoom})`, width: "min(100%, 1100px)" }}
      >
        <Image src={src} alt="Original frame" fill sizes="1100px" className="object-cover" priority />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - compareValue}% 0 0)` }}
        >
          <Image
            src={src}
            alt="Edited frame"
            fill
            sizes="1100px"
            className="object-cover"
            style={{ filter }}
            priority
          />
        </div>

        {tool === "crop" && (
          <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i} className="border border-white/40" />
            ))}
          </div>
        )}

        <div
          className="absolute inset-y-0 z-10 flex w-0 -translate-x-1/2 cursor-ew-resize items-center justify-center"
          style={{ left: `${compareValue}%` }}
          onPointerDown={handlePointerDown}
        >
          <div className="h-full w-0.5 bg-white/80" />
          <div className="absolute flex size-7 items-center justify-center rounded-full bg-white text-black shadow-lg">
            <GripVertical className="size-4" />
          </div>
        </div>

        <span className="absolute top-3 left-3 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white">
          After
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white">
          Before
        </span>
      </div>
    </div>
  );
}
