"use client";

import { useEffect, useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { CullingCell } from "@/features/culling/components/culling-cell";
import type { CullFlag, PhotoAsset } from "@/lib/types";

function useColumnCount() {
  const [columns, setColumns] = useState(4);
  useEffect(() => {
    function update() {
      const w = window.innerWidth;
      if (w >= 1536) setColumns(7);
      else if (w >= 1280) setColumns(6);
      else if (w >= 1024) setColumns(5);
      else if (w >= 768) setColumns(4);
      else if (w >= 640) setColumns(3);
      else setColumns(2);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return columns;
}

interface CullingGridProps {
  images: PhotoAsset[];
  getFlag: (image: PhotoAsset) => CullFlag;
  activeImageId: string | null;
  onActivate: (id: string) => void;
  onOpen: (id: string) => void;
  onFlag: (id: string, flag: CullFlag) => void;
}

export function CullingGrid({ images, getFlag, activeImageId, onActivate, onOpen, onFlag }: CullingGridProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  const columns = useColumnCount();
  const rowCount = Math.ceil(images.length / columns);

  const rowVirtualizer = useVirtualizer({
    count: rowCount,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 210,
    overscan: 4,
  });

  useEffect(() => {
    if (!activeImageId) return;
    const index = images.findIndex((img) => img.id === activeImageId);
    if (index === -1) return;
    rowVirtualizer.scrollToIndex(Math.floor(index / columns), { align: "auto" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeImageId]);

  return (
    <div ref={parentRef} className="h-[calc(100vh-19rem)] overflow-y-auto rounded-2xl border border-border/60 bg-muted/10 p-3">
      <div style={{ height: rowVirtualizer.getTotalSize(), position: "relative" }}>
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const start = virtualRow.index * columns;
          const rowImages = images.slice(start, start + columns);
          return (
            <div
              key={virtualRow.key}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: virtualRow.size,
                transform: `translateY(${virtualRow.start}px)`,
              }}
              className="grid gap-3 pb-3"
              data-columns={columns}
            >
              <div
                className="grid gap-3"
                style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
              >
                {rowImages.map((image) => (
                  <CullingCell
                    key={image.id}
                    image={image}
                    flag={getFlag(image)}
                    active={image.id === activeImageId}
                    onActivate={() => onActivate(image.id)}
                    onOpen={() => onOpen(image.id)}
                    onFlag={(flag) => onFlag(image.id, flag)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
