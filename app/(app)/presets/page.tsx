"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { GridSkeleton } from "@/components/common/skeletons";
import { ErrorState } from "@/components/common/error-state";
import { Button } from "@/components/ui/button";
import { PresetCard } from "@/features/presets/components/preset-card";
import { PresetDetailDialog } from "@/features/presets/components/preset-detail-dialog";
import { GeneratePresetDialog } from "@/features/presets/components/generate-preset-dialog";
import { usePresets } from "@/features/presets/hooks/use-presets";
import type { Preset } from "@/lib/types";

export default function PresetsPage() {
  const { data: presets, isPending, isError, refetch } = usePresets();
  const [activePreset, setActivePreset] = useState<Preset | null>(null);
  const [generateOpen, setGenerateOpen] = useState(false);

  return (
    <div className="mx-auto flex max-w-6xl flex-col">
      <PageHeader
        eyebrow="Presets"
        title="Preset library"
        description="Reusable color grades — apply one across a whole project in seconds."
        actions={
          <Button className="glow-ring" onClick={() => setGenerateOpen(true)}>
            <Sparkles data-icon="inline-start" />
            Generate from my style
          </Button>
        }
      />

      {isPending && <GridSkeleton count={8} />}
      {isError && <ErrorState onRetry={() => refetch()} />}

      {presets && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {presets.map((preset) => (
            <PresetCard key={preset.id} preset={preset} onOpen={() => setActivePreset(preset)} />
          ))}
        </div>
      )}

      <PresetDetailDialog preset={activePreset} open={!!activePreset} onOpenChange={(open) => !open && setActivePreset(null)} />
      <GeneratePresetDialog open={generateOpen} onOpenChange={setGenerateOpen} />
    </div>
  );
}
