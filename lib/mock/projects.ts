import { seededRng } from "./rng";
import { CLIENT_NAMES, LOCATIONS, PHOTOGRAPHER_NAMES } from "./constants";
import type { Project, ProjectStatus, ProjectType } from "@/lib/types";

const PROJECT_SEEDS: Array<{ type: ProjectType; name: string; count: number }> = [
  { type: "wedding", name: "Reyes × Halloran Wedding", count: 642 },
  { type: "wedding", name: "Bertrand Vineyard Wedding", count: 588 },
  { type: "portrait", name: "Marsh Family Portraits", count: 96 },
  { type: "portrait", name: "Okonkwo Studio Session", count: 74 },
  { type: "fashion", name: "Kestrel Apparel — SS26 Lookbook", count: 210 },
  { type: "fashion", name: "Ferro Editorial Campaign", count: 268 },
  { type: "event", name: "Southbank Realty Gala", count: 340 },
  { type: "event", name: "Willowmere Corporate Summit", count: 412 },
  { type: "content", name: "Marchetti Product Content", count: 158 },
  { type: "wedding", name: "Chen-Lin Garden Wedding", count: 705 },
  { type: "portrait", name: "Presley Group Headshots", count: 52 },
  { type: "content", name: "Kestrel Social Content Batch", count: 190 },
  { type: "event", name: "Ada & Julien Engagement Party", count: 128 },
  { type: "fashion", name: "Ferro Resort Capsule", count: 224 },
];

const STATUSES: ProjectStatus[] = ["importing", "culling", "editing", "delivered"];

function buildProjects(): Project[] {
  return PROJECT_SEEDS.map((seed, i) => {
    const rng = seededRng(`project:${i}:${seed.name}`);
    const id = `proj-${i}`;
    const status = i < 2 ? STATUSES[i] : rng.pick(STATUSES);
    const pickRatio = status === "importing" ? 0 : rng.float(0.28, 0.55);
    const daysAgo = rng.int(1, 240);
    return {
      id,
      name: seed.name,
      client: rng.pick(CLIENT_NAMES),
      type: seed.type,
      location: rng.pick(LOCATIONS),
      shootDate: new Date(Date.now() - daysAgo * 86_400_000).toISOString(),
      status,
      imageCount: seed.count,
      pickCount: Math.round(seed.count * pickRatio),
      coverImageId: `${id}-img-0`,
      studioMembers: rng.pickMany(PHOTOGRAPHER_NAMES, rng.int(1, 3)),
      updatedAt: new Date(Date.now() - rng.int(0, 72) * 3_600_000).toISOString(),
    } satisfies Project;
  });
}

let cache: Project[] | null = null;

export function getProjects(): Project[] {
  if (!cache) cache = buildProjects();
  return cache;
}

export function getProjectById(id: string): Project | undefined {
  return getProjects().find((p) => p.id === id);
}
