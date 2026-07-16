"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { Aperture, Download, Heart, Share2 } from "lucide-react";
import { GridSkeleton } from "@/components/common/skeletons";
import { ErrorState } from "@/components/common/error-state";
import { Button } from "@/components/ui/button";
import { PublicGalleryGrid } from "@/features/galleries/components/public-gallery-grid";
import { usePublicGallery, useToggleFavorite } from "@/features/galleries/hooks/use-galleries";
import { markGalleryViewed } from "@/features/galleries/services/galleries-service";
import { formatDate, formatNumber } from "@/lib/format";

export function PublicGalleryView({ token }: { token: string }) {
  const { data, isPending, isError, refetch } = usePublicGallery(token);
  const toggleFavoriteMutation = useToggleFavorite(token);
  const hasTrackedView = useRef(false);

  useEffect(() => {
    if (data && !hasTrackedView.current) {
      hasTrackedView.current = true;
      markGalleryViewed(token);
    }
  }, [data, token]);

  if (isPending) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <GridSkeleton count={12} />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <ErrorState title="Gallery not found" description="This link may have expired or been removed." onRetry={() => refetch()} />
      </div>
    );
  }

  const { gallery, images } = data;

  function share() {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    toast.success("Gallery link copied");
  }

  return (
    <div className="min-h-dvh bg-background">
      <header className="mesh-bg bg-surface-warm border-b border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Aperture className="size-4 text-primary-dark" />
            Mida.ai
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <h1 className="font-heading text-3xl font-semibold tracking-tight">{gallery.title}</h1>
              <p className="text-sm text-muted-foreground">
                Prepared for {gallery.clientName} · {formatNumber(images.length)} photos · expires{" "}
                {formatDate(gallery.expiresAt)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={share}>
                <Share2 data-icon="inline-start" />
                Share
              </Button>
              {gallery.downloadEnabled && (
                <Button
                  className="glow-ring"
                  onClick={() => toast.success("Preparing download", { description: `${images.length} full-resolution images` })}
                >
                  <Download data-icon="inline-start" />
                  Download all
                </Button>
              )}
            </div>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Heart className="size-3.5" />
            Tap the heart on any photo to favorite it for your photographer.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <PublicGalleryGrid
          images={images}
          favoriteIds={gallery.favoriteImageIds}
          onToggleFavorite={(imageId) => toggleFavoriteMutation.mutate(imageId)}
        />
      </main>
    </div>
  );
}
