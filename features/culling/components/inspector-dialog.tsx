"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Check, Copy, EyeOff, Pencil, Sparkles, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PhotoThumb } from "@/components/common/photo-thumb";
import { formatDate } from "@/lib/format";
import type { CullFlag, PhotoAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

interface InspectorDialogProps {
  image: PhotoAsset | null;
  flag: CullFlag;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onFlag: (flag: CullFlag) => void;
  onNavigate: (direction: "prev" | "next") => void;
}

export function InspectorDialog({ image, flag, open, onOpenChange, onFlag, onNavigate }: InspectorDialogProps) {
  if (!image) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="grid h-[88vh] w-full max-w-6xl grid-rows-[auto_1fr] gap-0 overflow-hidden p-0 sm:max-w-6xl">
        <DialogTitle className="sr-only">Photo inspector</DialogTitle>
        <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
          <div className="flex items-center gap-2">
            <Badge
              className={cn(
                image.aiScore >= 80
                  ? "bg-success text-white"
                  : image.aiScore >= 60
                    ? "bg-warning text-white"
                    : "bg-destructive text-white",
              )}
            >
              Score {image.aiScore}
            </Badge>
            {image.recommended && (
              <Badge variant="outline" className="gap-1 text-primary-dark">
                <Sparkles className="size-3" />
                AI recommended
              </Badge>
            )}
            {flag !== "unflagged" && (
              <Badge className={flag === "pick" ? "bg-success text-white" : "bg-destructive text-white"}>
                {flag === "pick" ? "Picked" : "Rejected"}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <Link href={`/editor/${image.id}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
              <Pencil data-icon="inline-start" />
              Open in editor
            </Link>
            <Button variant="outline" size="sm" onClick={() => onFlag("reject")}>
              <X data-icon="inline-start" />
              Reject
            </Button>
            <Button variant="outline" size="sm" onClick={() => onFlag("unflagged")}>
              Unflag
            </Button>
            <Button size="sm" className="glow-ring" onClick={() => onFlag("pick")}>
              <Check data-icon="inline-start" />
              Pick
            </Button>
          </div>
        </div>

        <div className="grid min-h-0 grid-cols-1 lg:grid-cols-[1fr_280px]">
          <div className="relative flex items-center justify-center bg-black/90">
            <button
              onClick={() => onNavigate("prev")}
              className="absolute left-3 z-10 flex size-9 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="relative aspect-3/2 w-full max-w-4xl">
              <PhotoThumb
                seed={image.seed}
                alt="Selected frame"
                width={1200}
                height={800}
                className="rounded-md object-contain"
                sizes="900px"
                priority
              />
              {image.faces.map((face) => (
                <div
                  key={face.id}
                  className={cn(
                    "absolute rounded-md border-2",
                    face.eyesOpen ? "border-success" : "border-destructive",
                  )}
                  style={{
                    left: `${face.box.x * 100}%`,
                    top: `${face.box.y * 100}%`,
                    width: `${face.box.w * 100}%`,
                    height: `${face.box.h * 100}%`,
                  }}
                >
                  <span
                    className={cn(
                      "absolute -top-5 left-0 flex items-center gap-1 rounded px-1 py-0.5 text-[10px] font-medium text-white",
                      face.eyesOpen ? "bg-success" : "bg-destructive",
                    )}
                  >
                    {!face.eyesOpen && <EyeOff className="size-2.5" />}
                    {face.personLabel}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => onNavigate("next")}
              className="absolute right-3 z-10 flex size-9 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div className="flex flex-col gap-4 overflow-y-auto border-t border-border/60 p-4 lg:border-t-0 lg:border-l">
            <div>
              <h3 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                AI analysis
              </h3>
              <dl className="grid grid-cols-2 gap-y-1.5 text-sm">
                <dt className="text-muted-foreground">Sharpness</dt>
                <dd className="text-right font-mono">{image.sharpness}/100</dd>
                <dt className="text-muted-foreground">Eyes open</dt>
                <dd className="text-right">{image.eyesOpen ? "Yes" : "No"}</dd>
                <dt className="text-muted-foreground">Duplicate</dt>
                <dd className="text-right">{image.isDuplicate ? "Yes" : "No"}</dd>
                <dt className="text-muted-foreground">Faces detected</dt>
                <dd className="text-right">{image.faces.length}</dd>
              </dl>
            </div>

            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                <Copy className="size-3" />
                Metadata
              </h3>
              <dl className="grid grid-cols-2 gap-y-1.5 text-sm">
                <dt className="text-muted-foreground">Camera</dt>
                <dd className="text-right">{image.exif.camera}</dd>
                <dt className="text-muted-foreground">Lens</dt>
                <dd className="text-right">{image.exif.lens}</dd>
                <dt className="text-muted-foreground">ISO</dt>
                <dd className="text-right font-mono">{image.exif.iso}</dd>
                <dt className="text-muted-foreground">Aperture</dt>
                <dd className="text-right font-mono">f/{image.exif.aperture}</dd>
                <dt className="text-muted-foreground">Shutter</dt>
                <dd className="text-right font-mono">{image.exif.shutterSpeed}s</dd>
                <dt className="text-muted-foreground">Focal length</dt>
                <dd className="text-right font-mono">{image.exif.focalLength}mm</dd>
                <dt className="text-muted-foreground">File</dt>
                <dd className="text-right">
                  {image.exif.fileType} · {image.exif.fileSize}MB
                </dd>
                <dt className="text-muted-foreground">Taken</dt>
                <dd className="text-right">{formatDate(image.takenAt, "MMM D, h:mm A")}</dd>
              </dl>
            </div>

            <p className="text-xs text-muted-foreground">
              Shortcuts: <kbd className="rounded bg-muted px-1">P</kbd> pick ·{" "}
              <kbd className="rounded bg-muted px-1">X</kbd> reject ·{" "}
              <kbd className="rounded bg-muted px-1">←/→</kbd> navigate
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
