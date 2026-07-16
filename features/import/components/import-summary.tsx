"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CopyCheck, ImageOff, Images, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/common/section-card";
import { formatFileSize, formatNumber } from "@/lib/format";

interface ImportSummaryProps {
  total: number;
  done: number;
  duplicates: number;
  totalSizeMb: number;
  allDone: boolean;
}

export function ImportSummary({ total, done, duplicates, totalSizeMb, allDone }: ImportSummaryProps) {
  const router = useRouter();

  function startCulling() {
    toast.success("Import complete — starting AI culling on Chen-Lin Garden Wedding");
    router.push("/culling?project=proj-9");
  }

  return (
    <SectionCard title="Import summary" description={`${done} of ${total} files processed`}>
      <div className="grid grid-cols-3 gap-3">
        <div className="flex flex-col gap-1 rounded-xl bg-muted/40 p-3">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Images className="size-3.5" />
            Total size
          </span>
          <span className="font-heading text-lg font-semibold">{formatFileSize(totalSizeMb)}</span>
        </div>
        <div className="flex flex-col gap-1 rounded-xl bg-muted/40 p-3">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ImageOff className="size-3.5" />
            Duplicates flagged
          </span>
          <span className="font-heading text-lg font-semibold">{formatNumber(duplicates)}</span>
        </div>
        <div className="flex flex-col gap-1 rounded-xl bg-muted/40 p-3">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CopyCheck className="size-3.5" />
            Ready to cull
          </span>
          <span className="font-heading text-lg font-semibold">{formatNumber(done)}</span>
        </div>
      </div>
      <Button className="glow-ring mt-4 w-full" disabled={!allDone} onClick={startCulling}>
        <Sparkles data-icon="inline-start" />
        Start AI culling
      </Button>
    </SectionCard>
  );
}
