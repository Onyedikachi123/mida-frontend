import { getProjectById } from "@/lib/mock/projects";
import { mockDelayInRange } from "@/lib/mock/delay";

export interface BatchJobResult {
  projectName: string;
  imageCount: number;
  actionCount: number;
  durationMs: number;
}

export async function runBatchJob(projectId: string, actionCount: number): Promise<BatchJobResult> {
  const project = getProjectById(projectId);
  if (!project) throw new Error("Project not found");
  const duration = await mockDelayInRange(1500, 3200);
  return {
    projectName: project.name,
    imageCount: project.pickCount || project.imageCount,
    actionCount,
    durationMs: duration,
  };
}
