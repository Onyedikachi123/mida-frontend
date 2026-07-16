"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Copy, ExternalLink, Eye, Heart, Images } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { GridSkeleton } from "@/components/common/skeletons";
import { ErrorState } from "@/components/common/error-state";
import { SectionCard } from "@/components/common/section-card";
import { StatCard } from "@/components/common/stat-card";
import { PhotoThumb } from "@/components/common/photo-thumb";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useGalleryDetail } from "@/features/galleries/hooks/use-galleries";
import { formatDate, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

export function GalleryDetail({ id }: { id: string }) {
  const { data, isPending, isError, refetch } = useGalleryDetail(id);
  const [downloadEnabled, setDownloadEnabled] = useState<boolean | null>(null);

  if (isPending) {
    return (
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <GridSkeleton count={1} />
        <GridSkeleton count={8} />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-6xl">
        <ErrorState onRetry={() => refetch()} />
      </div>
    );
  }

  const { gallery, images } = data;
  const publicUrl = `/gallery/${gallery.token}`;
  const downloads = downloadEnabled ?? gallery.downloadEnabled;

  function copyLink() {
    const url = `${window.location.origin}${publicUrl}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    toast.success("Client link copied", { description: url });
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader
        eyebrow="Client Gallery"
        title={gallery.title}
        description={`For ${gallery.clientName} · created ${formatDate(gallery.createdAt)} · expires ${formatDate(gallery.expiresAt)}`}
        actions={
          <>
            <Link href={publicUrl} target="_blank" className={buttonVariants({ variant: "outline" })}>
              <ExternalLink data-icon="inline-start" />
              Preview as client
            </Link>
            <Button className="glow-ring" onClick={copyLink}>
              <Copy data-icon="inline-start" />
              Copy client link
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label="Images" value={formatNumber(images.length)} icon={Images} />
        <StatCard label="Favorites" value={formatNumber(gallery.favoriteImageIds.length)} icon={Heart} />
        <StatCard label="Views" value={formatNumber(gallery.viewCount)} icon={Eye} />
        <div className="surface-card flex items-center justify-between rounded-xl p-4">
          <Label htmlFor="downloads" className="text-sm">
            Downloads
          </Label>
          <Switch id="downloads" checked={downloads} onCheckedChange={setDownloadEnabled} />
        </div>
      </div>

      <SectionCard title="Gallery images" description={`${formatNumber(images.length)} images shared with client`}>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {images.map((image) => {
            const favorited = gallery.favoriteImageIds.includes(image.id);
            return (
              <div key={image.id} className="relative aspect-square overflow-hidden rounded-lg">
                <PhotoThumb seed={image.seed} alt="Gallery frame" width={220} height={220} />
                {favorited && (
                  <Badge className={cn("absolute top-1.5 right-1.5 gap-1 bg-black/60 px-1.5 text-white")}>
                    <Heart className="size-3 fill-current text-red-400" />
                  </Badge>
                )}
              </div>
            );
          })}
        </div>
      </SectionCard>
    </div>
  );
}
