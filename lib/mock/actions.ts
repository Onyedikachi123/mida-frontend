import { seededRng } from "./rng";
import { PHOTOSHOP_ACTION_NAMES } from "./constants";
import type { PhotoshopAction } from "@/lib/types";

const CATEGORIES = ["Retouching", "Color", "Skin", "Effects", "Cleanup"];

function buildActions(): PhotoshopAction[] {
  return PHOTOSHOP_ACTION_NAMES.map((name, i) => {
    const rng = seededRng(`action:${name}`);
    return {
      id: `action-${i}`,
      name,
      category: rng.pick(CATEGORIES),
      steps: rng.int(6, 42),
      compatibleVersions: "Photoshop 2023–2026",
      runCount: rng.int(20, 1200),
    } satisfies PhotoshopAction;
  });
}

let cache: PhotoshopAction[] | null = null;

export function getPhotoshopActions(): PhotoshopAction[] {
  if (!cache) cache = buildActions();
  return cache;
}
