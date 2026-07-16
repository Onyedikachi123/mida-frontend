import Image from "next/image";
import { AlertTriangle, CheckCircle2, Loader2, ScanEye, UploadCloud } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { formatFileSize } from "@/lib/format";
import type { ImportFile } from "@/features/import/types";

const STATUS_LABEL: Record<ImportFile["status"], string> = {
  queued: "Queued",
  reading: "Reading EXIF…",
  uploading: "Uploading…",
  analyzing: "Scanning for duplicates…",
  done: "Ready",
  error: "Failed",
};

export function ImportFileRow({ file }: { file: ImportFile }) {
  const inProgress = file.status !== "done" && file.status !== "error";

  return (
    <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/60 p-2.5">
      <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
        {file.isSample ? (
          <Image src={file.previewUrl} alt={file.name} fill sizes="56px" className="object-cover" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={file.previewUrl} alt={file.name} className="size-full object-cover" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-medium text-foreground">{file.name}</span>
          {file.isDuplicate && (
            <Badge variant="outline" className="shrink-0 gap-1 text-warning">
              <AlertTriangle className="size-3" />
              Possible duplicate
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{formatFileSize(file.sizeMb)}</span>
          {file.exif?.camera && (
            <>
              <span>·</span>
              <span className="truncate">{file.exif.camera}</span>
            </>
          )}
          {file.exif?.iso && (
            <>
              <span>·</span>
              <span>ISO {file.exif.iso}</span>
            </>
          )}
        </div>
        {inProgress && <Progress value={file.status === "uploading" ? file.progress : null} className="h-1" />}
      </div>

      <div className="flex w-32 shrink-0 items-center justify-end gap-1.5 text-xs">
        {file.status === "reading" && <UploadCloud className="size-3.5 animate-pulse text-muted-foreground" />}
        {file.status === "uploading" && <Loader2 className="size-3.5 animate-spin text-primary-dark" />}
        {file.status === "analyzing" && <ScanEye className="size-3.5 animate-pulse text-primary-dark" />}
        {file.status === "done" && <CheckCircle2 className="size-3.5 text-success" />}
        {file.status === "error" && <AlertTriangle className="size-3.5 text-destructive" />}
        <span className="text-muted-foreground">{STATUS_LABEL[file.status]}</span>
      </div>
    </div>
  );
}
