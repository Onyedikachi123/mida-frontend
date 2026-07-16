export interface ToneAdjustments {
  exposure: number;
  contrast: number;
  highlights: number;
  shadows: number;
  whites: number;
  blacks: number;
  temperature: number;
  tint: number;
  vibrance: number;
  saturation: number;
  clarity: number;
  noiseReduction?: number;
}

export function buildFilterCss(adjustments: ToneAdjustments, polish = 0): string {
  const brightness =
    1 + adjustments.exposure * 0.25 + adjustments.highlights / 800 - adjustments.blacks / 900 + polish;
  const contrast = 1 + adjustments.contrast / 180 + adjustments.clarity / 400;
  const saturate = Math.max(0, 1 + (adjustments.vibrance + adjustments.saturation) / 220);
  const hueRotate = adjustments.tint * 0.3 - adjustments.temperature * 0.15;
  const sepia = Math.max(0, adjustments.temperature) / 260;
  const blur = (adjustments.noiseReduction ?? 0) > 60 ? 0.25 : 0;

  return [
    `brightness(${brightness.toFixed(3)})`,
    `contrast(${contrast.toFixed(3)})`,
    `saturate(${saturate.toFixed(3)})`,
    `hue-rotate(${hueRotate.toFixed(1)}deg)`,
    sepia > 0 ? `sepia(${sepia.toFixed(3)})` : "",
    blur > 0 ? `blur(${blur}px)` : "",
  ]
    .filter(Boolean)
    .join(" ");
}
