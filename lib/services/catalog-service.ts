import { getProjectImages } from "@/lib/mock/images";
import { getProjectById, getProjects } from "@/lib/mock/projects";
import { mockDelay, mockDelayInRange } from "@/lib/mock/delay";

export async function fetchCullableProjects() {
  await mockDelay(200);
  return getProjects().filter((p) => p.status !== "importing");
}

export async function fetchAllProjects() {
  await mockDelay(300);
  return getProjects();
}

export async function fetchProjectImages(projectId: string) {
  await mockDelay(450);
  const project = getProjectById(projectId);
  if (!project) throw new Error("Project not found");
  return getProjectImages(projectId, project.imageCount);
}

export async function fetchProject(projectId: string) {
  await mockDelay(200);
  const project = getProjectById(projectId);
  if (!project) throw new Error("Project not found");
  return project;
}

export async function applyStyleToProject(projectId: string) {
  const project = getProjectById(projectId);
  if (!project) throw new Error("Project not found");
  await mockDelayInRange(900, 1800);
  return { project, imageCount: project.imageCount };
}
