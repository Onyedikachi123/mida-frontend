import { seededRng } from "./rng";
import { LUT_NAMES } from "./constants";
import type { LutItem } from "@/lib/types";

const MOODS = [
  "Warm & Nostalgic",
  "Cool & Cinematic",
  "Muted Editorial",
  "High Contrast",
  "Soft Pastel",
];

function buildLuts(): LutItem[] {
  return LUT_NAMES.map((name, i) => {
    const rng = seededRng(`lut:${name}`);
    return {
      id: `lut-${i}`,
      name,
      intensity: rng.pick(["subtle", "medium", "strong"] as const),
      mood: rng.pick(MOODS),
      coverSeed: `lut-cover-${i}`,
      fileFormat: ".cube" as const,
      usageCount: rng.int(4, 380),
    } satisfies LutItem;
  });
}

let cache: LutItem[] | null = null;

export function getLuts(): LutItem[] {
  if (!cache) cache = buildLuts();
  return cache;
}
