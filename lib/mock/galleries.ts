import { seededRng } from "./rng";
import { getProjects } from "./projects";
import { getProjectImages } from "./images";
import type { Gallery, GalleryStatus } from "@/lib/types";

const STATUS_POOL: GalleryStatus[] = ["draft", "shared", "viewed", "finalized"];

function buildGalleries(): Gallery[] {
  const projects = getProjects().filter((p) => p.status !== "importing");

  return projects.map((project, i) => {
    const rng = seededRng(`gallery:${project.id}`);
    const images = getProjectImages(project.id, project.imageCount);
    const pickPool = images.filter((img) => !img.isBlurry && !img.isDuplicate);
    const gallerySize = Math.min(pickPool.length, rng.int(24, 80));
    const selected = rng.pickMany(pickPool, gallerySize);
    const favoriteCount = Math.round(gallerySize * rng.float(0.1, 0.4));

    return {
      id: `gallery-${i}`,
      token: rng.uuid().replace(/-/g, "").slice(0, 16),
      projectId: project.id,
      title: `${project.name} — Client Gallery`,
      clientName: project.client,
      coverImageId: selected[0]?.id ?? project.coverImageId,
      status: i === 0 ? "shared" : rng.pick(STATUS_POOL),
      imageIds: selected.map((img) => img.id),
      favoriteImageIds: rng.pickMany(selected, favoriteCount).map((img) => img.id),
      viewCount: rng.int(0, 340),
      createdAt: new Date(Date.now() - rng.int(1, 90) * 86_400_000).toISOString(),
      expiresAt: new Date(Date.now() + rng.int(10, 120) * 86_400_000).toISOString(),
      downloadEnabled: rng.bool(0.75),
    } satisfies Gallery;
  });
}

let cache: Gallery[] | null = null;

export function getGalleries(): Gallery[] {
  if (!cache) cache = buildGalleries();
  return cache;
}

export function getGalleryById(id: string): Gallery | undefined {
  return getGalleries().find((g) => g.id === id);
}

export function getGalleryByToken(token: string): Gallery | undefined {
  return getGalleries().find((g) => g.token === token);
}

export function addGallery(gallery: Gallery): void {
  getGalleries().unshift(gallery);
}

export function createGalleryForProject(projectId: string, title: string): Gallery {
  const project = getProjects().find((p) => p.id === projectId);
  if (!project) throw new Error("Project not found");
  const rng = seededRng(`gallery-new:${projectId}:${Date.now()}`);
  const images = getProjectImages(projectId, project.imageCount).filter(
    (img) => !img.isBlurry && !img.isDuplicate,
  );
  const gallery: Gallery = {
    id: `gallery-${rng.uuid().slice(0, 8)}`,
    token: rng.uuid().replace(/-/g, "").slice(0, 16),
    projectId,
    title,
    clientName: project.client,
    coverImageId: images[0]?.id ?? project.coverImageId,
    status: "draft",
    imageIds: images.map((img) => img.id),
    favoriteImageIds: [],
    viewCount: 0,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 60 * 86_400_000).toISOString(),
    downloadEnabled: true,
  };
  addGallery(gallery);
  return gallery;
}

export function toggleGalleryFavorite(galleryToken: string, imageId: string): Gallery {
  const gallery = getGalleryByToken(galleryToken);
  if (!gallery) throw new Error("Gallery not found");
  gallery.favoriteImageIds = gallery.favoriteImageIds.includes(imageId)
    ? gallery.favoriteImageIds.filter((id) => id !== imageId)
    : [...gallery.favoriteImageIds, imageId];
  return gallery;
}

export function recordGalleryView(galleryToken: string): void {
  const gallery = getGalleryByToken(galleryToken);
  if (gallery) gallery.viewCount += 1;
}
