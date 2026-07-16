"use client";

import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import { Heart } from "lucide-react";
import { PhotoThumb } from "@/components/common/photo-thumb";
import { picsumUrl } from "@/lib/mock/images";
import { cn } from "@/lib/utils";
import type { PhotoAsset } from "@/lib/types";

interface PublicGalleryGridProps {
  images: PhotoAsset[];
  favoriteIds: string[];
  onToggleFavorite: (imageId: string) => void;
}

export function PublicGalleryGrid({ images, favoriteIds, onToggleFavorite }: PublicGalleryGridProps) {
  return (
    <PhotoProvider maskOpacity={0.9}>
      <div className="columns-2 gap-3 sm:columns-3 md:columns-4">
        {images.map((image) => {
          const favorited = favoriteIds.includes(image.id);
          return (
            <div key={image.id} className="group relative mb-3 break-inside-avoid overflow-hidden rounded-xl">
              <PhotoView src={picsumUrl(image.seed, 1600, Math.round((1600 * image.height) / image.width))}>
                <div className="cursor-zoom-in">
                  <PhotoThumb
                    seed={image.seed}
                    alt="Gallery photo"
                    width={480}
                    height={Math.round((480 * image.height) / image.width)}
                    sizes="(max-width: 640px) 45vw, 24vw"
                  />
                </div>
              </PhotoView>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(image.id);
                }}
                className={cn(
                  "absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-all hover:bg-black/60",
                  favorited && "bg-white text-red-500 hover:bg-white",
                )}
              >
                <Heart className={cn("size-4", favorited && "fill-current")} />
              </button>
            </div>
          );
        })}
      </div>
    </PhotoProvider>
  );
}
