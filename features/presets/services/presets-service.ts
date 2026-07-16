import { getPresets } from "@/lib/mock/presets";
import { mockDelay, mockDelayInRange } from "@/lib/mock/delay";
import type { Preset, PresetAdjustments } from "@/lib/types";

let generatedPresets: Preset[] = [];

export async function fetchPresets(): Promise<Preset[]> {
  await mockDelay(350);
  return [...generatedPresets, ...getPresets()];
}

const STYLE_NAMES = ["Studio Signature", "Golden Hour Story", "Editorial Warmth", "Quiet Documentary"];

export async function generateStylePreset(projectName: string): Promise<{ preset: Preset; analyzedImages: number }> {
  const analyzedImages = 30 + Math.floor(Math.random() * 60);
  await mockDelayInRange(1800, 3200);

  const adjustments: PresetAdjustments = {
    exposure: 0.1,
    contrast: 12,
    highlights: -18,
    shadows: 22,
    whites: 8,
    blacks: -6,
    temperature: 14,
    tint: 2,
    vibrance: 18,
    saturation: -4,
    clarity: 10,
    grain: 6,
  };

  const preset: Preset = {
    id: `preset-generated-${Date.now()}`,
    name: `${STYLE_NAMES[generatedPresets.length % STYLE_NAMES.length]} (from ${projectName})`,
    category: "signature",
    description: `AI-learned style profile generated from ${analyzedImages} images in ${projectName}.`,
    coverSeed: `preset-generated-${generatedPresets.length}`,
    adjustments,
    usageCount: 0,
    isAiGenerated: true,
    createdAt: new Date().toISOString(),
  };

  generatedPresets = [preset, ...generatedPresets];
  return { preset, analyzedImages };
}
