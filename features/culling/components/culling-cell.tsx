"use client";

import { AlertTriangle, Check, Copy, EyeOff, X } from "lucide-react";
import { PhotoThumb } from "@/components/common/photo-thumb";
import { cn } from "@/lib/utils";
import type { CullFlag, PhotoAsset } from "@/lib/types";

interface CullingCellProps {
  image: PhotoAsset;
  flag: CullFlag;
  active: boolean;
  onActivate: () => void;
  onOpen: () => void;
  onFlag: (flag: CullFlag) => void;
}

export function CullingCell({ image, flag, active, onActivate, onOpen, onFlag }: CullingCellProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onActivate}
      onDoubleClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter") onOpen();
        if (e.key === " ") {
          e.preventDefault();
          onActivate();
        }
      }}
      className={cn(
        "group relative aspect-4/3 cursor-pointer overflow-hidden rounded-lg outline-none ring-2 ring-transparent transition-all",
        active && "ring-primary",
        flag === "reject" && "opacity-40",
      )}
    >
      <PhotoThumb seed={image.seed} alt="Shoot frame" width={360} height={270} sizes="220px" />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-1.5">
        <span
          className={cn(
            "rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-sm",
            image.aiScore >= 80
              ? "bg-success/80"
              : image.aiScore >= 60
                ? "bg-warning/80"
                : "bg-destructive/80",
          )}
        >
          {image.aiScore}
        </span>
        <div className="flex gap-1">
          {image.isBlurry && (
            <span className="flex size-5 items-center justify-center rounded-full bg-black/60 text-white">
              <AlertTriangle className="size-3" />
            </span>
          )}
          {!image.eyesOpen && image.faces.length > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-black/60 text-white">
              <EyeOff className="size-3" />
            </span>
          )}
          {image.isDuplicate && (
            <span className="flex size-5 items-center justify-center rounded-full bg-black/60 text-white">
              <Copy className="size-3" />
            </span>
          )}
        </div>
      </div>

      {flag !== "unflagged" && (
        <div
          className={cn(
            "absolute top-1.5 left-1.5 flex size-5 items-center justify-center rounded-full text-white",
            flag === "pick" ? "bg-success" : "bg-destructive",
          )}
        >
          {flag === "pick" ? <Check className="size-3" /> : <X className="size-3" />}
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-linear-to-t from-black/70 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFlag("reject");
          }}
          className="flex size-7 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm hover:bg-destructive"
        >
          <X className="size-3.5" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFlag("unflagged");
          }}
          className="flex size-7 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm hover:bg-white/30"
        >
          <span className="text-[10px] font-medium">U</span>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFlag("pick");
          }}
          className="flex size-7 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm hover:bg-success"
        >
          <Check className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
