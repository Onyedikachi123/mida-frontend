import Link from "next/link";
import { Eye, Heart, Images } from "lucide-react";
import { PhotoThumb } from "@/components/common/photo-thumb";
import { Badge } from "@/components/ui/badge";
import { formatNumber, formatRelativeTime } from "@/lib/format";
import type { Gallery } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<Gallery["status"], string> = {
  draft: "bg-muted text-muted-foreground",
  shared: "bg-info/10 text-info",
  viewed: "bg-warning/10 text-warning",
  finalized: "bg-success/10 text-success",
};

export function GalleryCard({ gallery }: { gallery: Gallery }) {
  return (
    <Link
      href={`/galleries/${gallery.id}`}
      className="surface-card group flex flex-col overflow-hidden rounded-2xl transition-transform hover:-translate-y-0.5"
    >
      <div className="relative aspect-16/10 overflow-hidden">
        <PhotoThumb
          seed={gallery.coverImageId}
          alt={gallery.title}
          width={480}
          height={300}
          className="transition-transform duration-300 group-hover:scale-105"
        />
        <Badge className={cn("absolute top-2.5 left-2.5 capitalize", STATUS_STYLE[gallery.status])}>
          {gallery.status}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-heading text-sm font-semibold text-foreground">{gallery.title}</h3>
        <p className="text-xs text-muted-foreground">{gallery.clientName}</p>
        <div className="mt-auto flex items-center gap-3 pt-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Images className="size-3.5" />
            {formatNumber(gallery.imageIds.length)}
          </span>
          <span className="flex items-center gap-1">
            <Heart className="size-3.5" />
            {formatNumber(gallery.favoriteImageIds.length)}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="size-3.5" />
            {formatNumber(gallery.viewCount)}
          </span>
        </div>
        <span className="text-[11px] text-muted-foreground/70">
          Created {formatRelativeTime(gallery.createdAt)}
        </span>
      </div>
    </Link>
  );
}
