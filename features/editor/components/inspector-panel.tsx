"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdjustmentSlider } from "@/features/editor/components/adjustment-slider";
import { AiToolDock } from "@/features/editor/components/ai-tool-dock";
import { useEditorStore } from "@/features/editor/editor-store";
import {
  COLOR_SLIDERS,
  DETAIL_SLIDERS,
  EFFECTS_SLIDERS,
  LIGHT_SLIDERS,
} from "@/features/editor/constants";
import type { EditAdjustments, InspectorPanel as InspectorPanelType } from "@/features/editor/types";
import type { PhotoAsset } from "@/lib/types";
import { formatDate } from "@/lib/format";

function SliderGroup({ sliders }: { sliders: readonly { key: keyof EditAdjustments; label: string; min: number; max: number; step: number }[] }) {
  const adjustments = useEditorStore((s) => s.adjustments);
  const setAdjustment = useEditorStore((s) => s.setAdjustment);
  const commitHistory = useEditorStore((s) => s.commitHistory);

  return (
    <div className="flex flex-col gap-4">
      {sliders.map((slider) => (
        <AdjustmentSlider
          key={slider.key}
          label={slider.label}
          value={adjustments[slider.key]}
          min={slider.min}
          max={slider.max}
          step={slider.step}
          onChange={(v) => setAdjustment(slider.key, v)}
          onCommit={commitHistory}
        />
      ))}
    </div>
  );
}

export function InspectorPanel({ image }: { image: PhotoAsset }) {
  const panel = useEditorStore((s) => s.panel);
  const setPanel = useEditorStore((s) => s.setPanel);

  return (
    <Tabs value={panel} onValueChange={(v) => setPanel(v as InspectorPanelType)} className="h-full">
      <TabsList className="w-full">
        <TabsTrigger value="light">Light</TabsTrigger>
        <TabsTrigger value="color">Color</TabsTrigger>
        <TabsTrigger value="effects">Effects</TabsTrigger>
        <TabsTrigger value="detail">Detail</TabsTrigger>
        <TabsTrigger value="ai">AI</TabsTrigger>
        <TabsTrigger value="info">Info</TabsTrigger>
      </TabsList>

      <div className="mt-4 flex-1 overflow-y-auto pr-1">
        <TabsContent value="light">
          <SliderGroup sliders={LIGHT_SLIDERS} />
        </TabsContent>
        <TabsContent value="color">
          <SliderGroup sliders={COLOR_SLIDERS} />
        </TabsContent>
        <TabsContent value="effects">
          <SliderGroup sliders={EFFECTS_SLIDERS} />
        </TabsContent>
        <TabsContent value="detail">
          <SliderGroup sliders={DETAIL_SLIDERS} />
        </TabsContent>
        <TabsContent value="ai">
          <AiToolDock />
        </TabsContent>
        <TabsContent value="info">
          <dl className="grid grid-cols-2 gap-y-2 text-sm">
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
            <dt className="text-muted-foreground">AI score</dt>
            <dd className="text-right font-mono">{image.aiScore}/100</dd>
          </dl>
        </TabsContent>
      </div>
    </Tabs>
  );
}
