"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { FolderOpen, Sparkles, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DropzoneAreaProps {
  onFiles: (files: File[]) => void;
  onSampleShoot: () => void;
}

export function DropzoneArea({ onFiles, onSampleShoot }: DropzoneAreaProps) {
  const onDrop = useCallback(
    (accepted: File[]) => {
      if (accepted.length) onFiles(accepted);
    },
    [onFiles],
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    noClick: true,
    accept: {
      "image/*": [".jpg", ".jpeg", ".png", ".tif", ".tiff", ".heic", ".webp"],
    },
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        "mesh-bg relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-border/70 px-6 py-16 text-center transition-colors",
        isDragActive && "border-primary bg-primary/5",
      )}
    >
      <input {...getInputProps()} />
      <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary-dark">
        <UploadCloud className="size-6" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-heading text-lg font-semibold text-foreground">
          {isDragActive ? "Drop to import" : "Drag RAW or JPEG files here"}
        </p>
        <p className="max-w-md text-sm text-muted-foreground">
          Mida.ai reads EXIF the moment files land and flags likely duplicates before you touch a single edit.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button onClick={open}>
          <FolderOpen data-icon="inline-start" />
          Browse files
        </Button>
        <Button variant="outline" onClick={onSampleShoot}>
          <Sparkles data-icon="inline-start" />
          Try a sample shoot
        </Button>
      </div>
    </div>
  );
}
