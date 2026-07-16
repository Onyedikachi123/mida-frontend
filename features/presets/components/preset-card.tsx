import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { picsumUrl } from "@/lib/mock/images";
import { buildFilterCss } from "@/lib/filter-css";
import { formatNumber } from "@/lib/format";
import type { Preset } from "@/lib/types";

const CATEGORY_LABEL: Record<Preset["category"], string> = {
  signature: "Signature",
  wedding: "Wedding",
  portrait: "Portrait",
  editorial: "Editorial",
  film: "Film",
};

export function PresetCard({ preset, onOpen }: { preset: Preset; onOpen: () => void }) {
  const filter = buildFilterCss(preset.adjustments);

  return (
    <button
      onClick={onOpen}
      className="surface-card group flex flex-col overflow-hidden rounded-2xl text-left transition-transform hover:-translate-y-0.5"
    >
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={picsumUrl(preset.coverSeed, 480, 360)}
          alt={preset.name}
          fill
          sizes="280px"
          style={{ filter }}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {preset.isAiGenerated && (
          <Badge className="absolute top-2.5 left-2.5 gap-1 bg-primary text-primary-foreground">
            <Sparkles className="size-3" />
            AI generated
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-sm font-semibold text-foreground">{preset.name}</h3>
          <Badge variant="outline" className="shrink-0 text-[10px]">
            {CATEGORY_LABEL[preset.category]}
          </Badge>
        </div>
        <p className="line-clamp-2 text-xs text-muted-foreground">{preset.description}</p>
        <span className="mt-auto pt-2 text-[11px] text-muted-foreground/70">
          Used {formatNumber(preset.usageCount)} times
        </span>
      </div>
    </button>
  );
}
