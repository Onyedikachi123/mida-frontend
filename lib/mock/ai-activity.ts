import { seededRng } from "./rng";
import { getProjects } from "./projects";
import { AI_ACTIVITY_ACTIONS } from "./constants";
import type { AiActivityEntry } from "@/lib/types";

function buildActivity(): AiActivityEntry[] {
  const rng = seededRng("ai-activity");
  const projects = getProjects();
  return Array.from({ length: 40 }, (_, i) => {
    const project = rng.pick(projects);
    const status: AiActivityEntry["status"] =
      i === 0 ? "processing" : rng.bool(0.94) ? "completed" : "failed";
    return {
      id: `activity-${i}`,
      action: rng.pick(AI_ACTIVITY_ACTIONS),
      projectId: project.id,
      imageCount: rng.int(8, 640),
      durationMs: rng.int(800, 42_000),
      status,
      createdAt: new Date(Date.now() - i * rng.int(600_000, 5_400_000)).toISOString(),
    } satisfies AiActivityEntry;
  });
}

let cache: AiActivityEntry[] | null = null;

export function getAiActivity(): AiActivityEntry[] {
  if (!cache) cache = buildActivity();
  return cache;
}
