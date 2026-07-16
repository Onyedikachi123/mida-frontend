import { seededRng } from "./rng";
import { CAMERAS, LENSES, PERSON_LABELS } from "./constants";
import type { ExifData, FaceDetection, PhotoAsset } from "@/lib/types";

export function picsumUrl(seed: string, width: number, height: number): string {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

function buildExif(rng: ReturnType<typeof seededRng>): ExifData {
  const apertures = [1.2, 1.4, 1.8, 2, 2.8, 4, 5.6];
  const shutters = ["1/125", "1/250", "1/500", "1/1000", "1/60", "1/320"];
  return {
    camera: rng.pick(CAMERAS),
    lens: rng.pick(LENSES),
    iso: rng.pick([100, 200, 400, 800, 1600, 3200]),
    aperture: rng.pick(apertures),
    shutterSpeed: rng.pick(shutters),
    focalLength: rng.pick([24, 35, 50, 85, 135, 200]),
    megapixels: rng.pick([24.2, 33.5, 45.7, 50.1, 61.0]),
    fileSize: rng.int(18, 96),
    fileType: rng.bool(0.7) ? "RAW" : "JPEG",
  };
}

function buildFaces(rng: ReturnType<typeof seededRng>, allEyesOpen: boolean): FaceDetection[] {
  const count = rng.int(0, 3);
  return Array.from({ length: count }, (_, i) => ({
    id: `face-${i}`,
    personLabel: rng.pick(PERSON_LABELS),
    eyesOpen: allEyesOpen ? true : rng.bool(0.85),
    smiling: rng.bool(0.7),
    box: {
      x: rng.float(0.05, 0.7),
      y: rng.float(0.05, 0.6),
      w: rng.float(0.1, 0.25),
      h: rng.float(0.15, 0.35),
    },
  }));
}

export function generateProjectImages(
  projectId: string,
  count: number,
): PhotoAsset[] {
  const rng = seededRng(`images:${projectId}`);
  const orientations: Array<[number, number]> = [
    [1600, 1067],
    [1067, 1600],
    [1600, 1200],
    [1600, 1600],
  ];
  const start = Date.now() - 1000 * 60 * 60 * 6;

  const duplicateGroups = new Map<number, string>();

  return Array.from({ length: count }, (_, i) => {
    const seed = `${projectId}-${i}`;
    const [width, height] = rng.pick(orientations);
    const sharpness = rng.float(35, 100);
    const isBlurry = sharpness < 55;
    const eyesOpen = rng.bool(0.88);
    const isDuplicate = rng.bool(0.12);
    let duplicateGroupId: string | null = null;
    if (isDuplicate) {
      const groupKey = Math.floor(i / 3);
      if (!duplicateGroups.has(groupKey)) {
        duplicateGroups.set(groupKey, `dup-${projectId}-${groupKey}`);
      }
      duplicateGroupId = duplicateGroups.get(groupKey) ?? null;
    }
    const aiScore = Math.round(
      Math.max(
        5,
        Math.min(
          99,
          sharpness * 0.55 +
            (eyesOpen ? 25 : 0) +
            (isDuplicate ? -20 : 0) +
            rng.float(-8, 8),
        ),
      ),
    );

    return {
      id: `${projectId}-img-${i}`,
      projectId,
      seed,
      width,
      height,
      takenAt: new Date(start + i * 45_000).toISOString(),
      exif: buildExif(rng),
      aiScore,
      sharpness: Math.round(sharpness),
      isBlurry,
      isDuplicate,
      duplicateGroupId,
      eyesOpen,
      faces: buildFaces(rng, eyesOpen),
      cullFlag: "unflagged",
      recommended: aiScore >= 72 && !isBlurry && !isDuplicate,
      edited: rng.bool(0.2),
      favorite: false,
    } satisfies PhotoAsset;
  });
}

const projectImageCache = new Map<string, PhotoAsset[]>();

export function getProjectImages(projectId: string, count: number): PhotoAsset[] {
  const cached = projectImageCache.get(projectId);
  if (cached) return cached;
  const images = generateProjectImages(projectId, count);
  projectImageCache.set(projectId, images);
  return images;
}

export function getImagesByIds(projectId: string, projectImageCount: number, ids: string[]): PhotoAsset[] {
  const all = getProjectImages(projectId, projectImageCount);
  const idSet = new Set(ids);
  return all.filter((img) => idSet.has(img.id));
}
