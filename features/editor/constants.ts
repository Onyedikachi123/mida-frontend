import type { AiToolDefinition } from "@/features/editor/types";

export const AI_TOOLS: AiToolDefinition[] = [
  { id: "skin-retouch", label: "Skin Retouching", description: "Frequency-separation smoothing tuned per subject", durationMs: [1400, 2600] },
  { id: "teeth-whiten", label: "Teeth Whitening", description: "Brightens teeth without flattening natural tone", durationMs: [800, 1400] },
  { id: "eye-enhance", label: "Eye Enhancement", description: "Sharpens iris detail and lifts catchlights", durationMs: [900, 1500] },
  { id: "hair-enhance", label: "Hair Enhancement", description: "Fills flyaways and adds directional shine", durationMs: [1200, 2000] },
  { id: "outfit-smooth", label: "Outfit Smoothing", description: "Reduces fabric wrinkles and creases", durationMs: [1500, 2400] },
  { id: "background-clean", label: "Background Cleanup", description: "Removes distractions and evens tone behind the subject", durationMs: [1800, 3000] },
  { id: "glow", label: "Glow Effect", description: "Adds a soft highlight bloom for a bridal look", durationMs: [700, 1200] },
  { id: "sharpen", label: "AI Sharpening", description: "Edge-aware detail recovery beyond manual sharpening", durationMs: [900, 1600] },
];

export const LIGHT_SLIDERS = [
  { key: "exposure", label: "Exposure", min: -2, max: 2, step: 0.05 },
  { key: "contrast", label: "Contrast", min: -100, max: 100, step: 1 },
  { key: "highlights", label: "Highlights", min: -100, max: 100, step: 1 },
  { key: "shadows", label: "Shadows", min: -100, max: 100, step: 1 },
  { key: "whites", label: "Whites", min: -100, max: 100, step: 1 },
  { key: "blacks", label: "Blacks", min: -100, max: 100, step: 1 },
] as const;

export const COLOR_SLIDERS = [
  { key: "temperature", label: "Temperature", min: -100, max: 100, step: 1 },
  { key: "tint", label: "Tint", min: -100, max: 100, step: 1 },
  { key: "vibrance", label: "Vibrance", min: -100, max: 100, step: 1 },
  { key: "saturation", label: "Saturation", min: -100, max: 100, step: 1 },
] as const;

export const EFFECTS_SLIDERS = [
  { key: "clarity", label: "Clarity", min: -100, max: 100, step: 1 },
  { key: "grain", label: "Grain", min: 0, max: 100, step: 1 },
] as const;

export const DETAIL_SLIDERS = [
  { key: "sharpening", label: "Sharpening", min: 0, max: 150, step: 1 },
  { key: "noiseReduction", label: "Noise Reduction", min: 0, max: 100, step: 1 },
] as const;
