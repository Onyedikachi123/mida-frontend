"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { GridSkeleton } from "@/components/common/skeletons";
import { ErrorState } from "@/components/common/error-state";
import { Button } from "@/components/ui/button";
import { ApplyStyleDialog } from "@/components/common/apply-style-dialog";
import { LutCard } from "@/features/luts/components/lut-card";
import { useLuts } from "@/features/luts/hooks/use-luts";
import type { LutItem } from "@/lib/types";

export default function LutsPage() {
  const { data: luts, isPending, isError, refetch } = useLuts();
  const [activeLut, setActiveLut] = useState<LutItem | null>(null);

  return (
    <div className="mx-auto flex max-w-6xl flex-col">
      <PageHeader
        eyebrow="LUTs"
        title="LUT library"
        description="Upload and apply .cube LUTs across a project for a consistent cinematic grade."
        actions={
          <Button variant="outline" onClick={() => toast.message("LUT upload — drop a .cube file to add it to your library")}>
            <Upload data-icon="inline-start" />
            Upload LUT
          </Button>
        }
      />

      {isPending && <GridSkeleton count={8} />}
      {isError && <ErrorState onRetry={() => refetch()} />}

      {luts && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {luts.map((lut) => (
            <LutCard key={lut.id} lut={lut} onApply={() => setActiveLut(lut)} />
          ))}
        </div>
      )}

      <ApplyStyleDialog
        open={!!activeLut}
        onOpenChange={(open) => !open && setActiveLut(null)}
        itemLabel={activeLut?.name ?? ""}
      />
    </div>
  );
}
