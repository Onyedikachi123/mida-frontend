import {
  getGalleries,
  getGalleryById,
  getGalleryByToken,
  createGalleryForProject,
  toggleGalleryFavorite,
  recordGalleryView,
} from "@/lib/mock/galleries";
import { getProjectById } from "@/lib/mock/projects";
import { getImagesByIds } from "@/lib/mock/images";
import { mockDelay, mockDelayInRange } from "@/lib/mock/delay";

export async function fetchGalleries() {
  await mockDelay(350);
  return getGalleries();
}

export async function fetchGalleryDetail(id: string) {
  await mockDelay(350);
  const gallery = getGalleryById(id);
  if (!gallery) throw new Error("Gallery not found");
  const project = getProjectById(gallery.projectId);
  if (!project) throw new Error("Project not found");
  const images = getImagesByIds(gallery.projectId, project.imageCount, gallery.imageIds);
  return { gallery, project, images };
}

export async function fetchPublicGallery(token: string) {
  await mockDelay(400);
  const gallery = getGalleryByToken(token);
  if (!gallery) throw new Error("Gallery not found");
  const project = getProjectById(gallery.projectId);
  if (!project) throw new Error("Project not found");
  const images = getImagesByIds(gallery.projectId, project.imageCount, gallery.imageIds);
  return { gallery, project, images };
}

export async function createGallery(projectId: string, title: string) {
  await mockDelayInRange(600, 1200);
  return createGalleryForProject(projectId, title);
}

export async function toggleFavorite(token: string, imageId: string) {
  await mockDelay(150);
  return toggleGalleryFavorite(token, imageId);
}

export function markGalleryViewed(token: string) {
  recordGalleryView(token);
}
