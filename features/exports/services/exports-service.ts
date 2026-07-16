import { getProjectById } from "@/lib/mock/projects";
import { mockDelayInRange } from "@/lib/mock/delay";
import type { ExportJob } from "@/lib/types";

export async function createExportJob(projectId: string, format: ExportJob["format"]): Promise<ExportJob> {
  const project = getProjectById(projectId);
  if (!project) throw new Error("Project not found");
  await mockDelayInRange(500, 900);
  return {
    id: `export-new-${Date.now()}`,
    projectId,
    status: "processing",
    progress: 10,
    imageCount: project.pickCount || project.imageCount,
    format,
    createdAt: new Date().toISOString(),
  };
}
