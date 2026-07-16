"use client";

import { PageHeader } from "@/components/common/page-header";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { DropzoneArea } from "@/features/import/components/dropzone-area";
import { ImportFileRow } from "@/features/import/components/import-file-row";
import { ImportSummary } from "@/features/import/components/import-summary";
import { useImportQueue } from "@/features/import/hooks/use-import-queue";
import { FolderInput, Trash2 } from "lucide-react";

export default function ImportPage() {
  const { files, addFiles, addSampleShoot, reset, stats } = useImportQueue();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader
        eyebrow="Import"
        title="Bring in a shoot"
        description="Drop RAW or JPEG files straight from your card — Mida.ai reads EXIF and checks for duplicates as they land."
        actions={
          files.length > 0 ? (
            <Button variant="outline" onClick={reset}>
              <Trash2 data-icon="inline-start" />
              Clear queue
            </Button>
          ) : undefined
        }
      />

      <DropzoneArea onFiles={addFiles} onSampleShoot={addSampleShoot} />

      {files.length === 0 ? (
        <EmptyState
          icon={FolderInput}
          title="No files queued yet"
          description="Drag files onto the panel above, browse from disk, or load a sample shoot to preview the pipeline."
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="flex flex-col gap-2 lg:col-span-2">
            {files.map((file) => (
              <ImportFileRow key={file.id} file={file} />
            ))}
          </div>
          <div>
            <ImportSummary
              total={stats.total}
              done={stats.done}
              duplicates={stats.duplicates}
              totalSizeMb={stats.totalSizeMb}
              allDone={stats.allDone}
            />
          </div>
        </div>
      )}
    </div>
  );
}
