import { seededRng } from "./rng";
import { PRESET_NAMES } from "./constants";
import type { Preset, PresetAdjustments } from "@/lib/types";

const CATEGORIES: Preset["category"][] = [
  "signature",
  "wedding",
  "portrait",
  "editorial",
  "film",
];

const DESCRIPTIONS: Record<string, string> = {
  "Golden Hour Editorial": "Warm highlight roll-off with lifted amber shadows for backlit ceremonies.",
  "Moody Film 400": "Desaturated push with deep blacks, modeled after pushed Portra 400.",
  "Quiet Portrait": "Neutral skin tones, gentle contrast — built for studio headshots.",
  "Coastal Fade": "Cool highlights, soft matte blacks for beach and coastal light.",
  "Amber Wedding": "Signature warm-toned wedding grade with soft highlight bloom.",
  "Slate & Ash": "Desaturated blue-grey grade for overcast editorial work.",
  "Sunbleached": "High-key, airy grade with lifted whites for daylight sessions.",
  "Studio Clean": "Flat, accurate color for product and catalog delivery.",
  "Vintage Kodachrome": "Punchy reds and deep greens modeled on classic slide film.",
  "Editorial Contrast": "Crushed blacks and clarity boost for fashion campaigns.",
};

function buildAdjustments(rng: ReturnType<typeof seededRng>): PresetAdjustments {
  return {
    exposure: rng.float(-0.4, 0.6),
    contrast: rng.int(-15, 30),
    highlights: rng.int(-60, 10),
    shadows: rng.int(-10, 55),
    whites: rng.int(-20, 25),
    blacks: rng.int(-30, 15),
    temperature: rng.int(-25, 35),
    tint: rng.int(-10, 10),
    vibrance: rng.int(0, 40),
    saturation: rng.int(-15, 20),
    clarity: rng.int(0, 35),
    grain: rng.int(0, 25),
  };
}

function buildPresets(): Preset[] {
  return PRESET_NAMES.map((name, i) => {
    const rng = seededRng(`preset:${name}`);
    return {
      id: `preset-${i}`,
      name,
      category: CATEGORIES[i % CATEGORIES.length],
      description: DESCRIPTIONS[name] ?? "Custom color grade tuned from studio catalogs.",
      coverSeed: `preset-cover-${i}`,
      adjustments: buildAdjustments(rng),
      usageCount: rng.int(12, 940),
      isAiGenerated: rng.bool(0.4),
      createdAt: new Date(Date.now() - rng.int(3, 300) * 86_400_000).toISOString(),
    } satisfies Preset;
  });
}

let cache: Preset[] | null = null;

export function getPresets(): Preset[] {
  if (!cache) cache = buildPresets();
  return cache;
}
