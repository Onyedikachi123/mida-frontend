"use client";

import { useEffect, useRef } from "react";
import { PhotoThumb } from "@/components/common/photo-thumb";
import { cn } from "@/lib/utils";
import type { PhotoAsset } from "@/lib/types";

interface FilmstripProps {
  images: PhotoAsset[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function Filmstrip({ images, activeId, onSelect }: FilmstripProps) {
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeId]);

  return (
    <div className="flex h-24 items-center gap-1.5 overflow-x-auto border-t border-white/10 bg-black/40 px-2">
      {images.map((image) => {
        const active = image.id === activeId;
        return (
          <button
            key={image.id}
            ref={active ? activeRef : undefined}
            onClick={() => onSelect(image.id)}
            className={cn(
              "relative h-16 w-20 shrink-0 overflow-hidden rounded-md ring-2 ring-transparent transition-all",
              active && "ring-primary",
            )}
          >
            <PhotoThumb seed={image.seed} alt="Filmstrip frame" width={160} height={128} sizes="80px" />
          </button>
        );
      })}
    </div>
  );
}
