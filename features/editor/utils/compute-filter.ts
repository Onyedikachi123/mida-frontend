import { buildFilterCss } from "@/lib/filter-css";
import type { EditAdjustments } from "@/features/editor/types";

export function computeFilterCss(adjustments: EditAdjustments, aiCompletedCount: number): string {
  const polish = Math.min(aiCompletedCount * 0.012, 0.08);
  return buildFilterCss(adjustments, polish);
}
