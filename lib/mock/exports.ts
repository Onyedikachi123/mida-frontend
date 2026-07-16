import { seededRng } from "./rng";
import { getProjects } from "./projects";
import type { ExportJob } from "@/lib/types";

function buildExports(): ExportJob[] {
  const rng = seededRng("exports");
  const projects = getProjects().filter((p) => p.status !== "importing");
  return projects.slice(0, 10).map((project, i) => {
    const status: ExportJob["status"] =
      i === 0 ? "processing" : rng.bool(0.85) ? "completed" : rng.pick(["queued", "failed"]);
    return {
      id: `export-${i}`,
      projectId: project.id,
      status,
      progress: status === "completed" ? 100 : status === "processing" ? rng.int(10, 90) : 0,
      imageCount: project.pickCount || rng.int(40, 300),
      format: rng.pick(["JPEG", "TIFF", "PNG"] as const),
      createdAt: new Date(Date.now() - i * rng.int(3_600_000, 28_800_000)).toISOString(),
    } satisfies ExportJob;
  });
}

let cache: ExportJob[] | null = null;

export function getExportJobs(): ExportJob[] {
  if (!cache) cache = buildExports();
  return cache;
}
