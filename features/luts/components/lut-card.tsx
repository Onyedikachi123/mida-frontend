import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { picsumUrl } from "@/lib/mock/images";
import { formatNumber } from "@/lib/format";
import type { LutItem } from "@/lib/types";

export function LutCard({ lut, onApply }: { lut: LutItem; onApply: () => void }) {
  return (
    <button
      onClick={onApply}
      className="surface-card group flex flex-col overflow-hidden rounded-2xl text-left transition-transform hover:-translate-y-0.5"
    >
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={picsumUrl(lut.coverSeed, 480, 360)}
          alt={lut.name}
          fill
          sizes="280px"
          className="object-cover contrast-110 saturate-125 transition-transform duration-300 group-hover:scale-105"
        />
        <Badge variant="outline" className="absolute top-2.5 left-2.5 bg-background/80 capitalize">
          {lut.intensity}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="font-heading text-sm font-semibold text-foreground">{lut.name}</h3>
        <p className="text-xs text-muted-foreground">{lut.mood}</p>
        <span className="mt-auto pt-2 text-[11px] text-muted-foreground/70">
          Used {formatNumber(lut.usageCount)} times · {lut.fileFormat}
        </span>
      </div>
    </button>
  );
}
