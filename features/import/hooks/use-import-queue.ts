"use client";

import { useCallback, useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { getProjectImages } from "@/lib/mock/images";
import { picsumUrl } from "@/lib/mock/images";
import type { ImportFile } from "@/features/import/types";

const SAMPLE_PROJECT_ID = "proj-9"; // Chen-Lin Garden Wedding

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function readExif(file: File): Promise<ImportFile["exif"]> {
  try {
    const exifr = (await import("exifr")).default;
    const data = await exifr.parse(file, ["Make", "Model", "LensModel", "ISO", "FNumber", "DateTimeOriginal"]);
    if (!data) return null;
    return {
      camera: [data.Make, data.Model].filter(Boolean).join(" ") || undefined,
      lens: data.LensModel,
      iso: data.ISO,
      aperture: data.FNumber,
      takenAt: data.DateTimeOriginal ? new Date(data.DateTimeOriginal).toISOString() : undefined,
    };
  } catch {
    return null;
  }
}

export function useImportQueue() {
  const [files, setFiles] = useState<ImportFile[]>([]);

  const updateFile = useCallback((id: string, patch: Partial<ImportFile>) => {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  }, []);

  const runPipeline = useCallback(
    async (id: string, realFile?: File) => {
      updateFile(id, { status: "reading" });
      await wait(250);

      if (realFile) {
        const exif = await readExif(realFile);
        updateFile(id, { exif });
      }

      updateFile(id, { status: "uploading", progress: 0 });
      for (let p = 15; p <= 100; p += Math.round(15 + Math.random() * 20)) {
        await wait(120);
        updateFile(id, { progress: Math.min(p, 100) });
      }
      updateFile(id, { progress: 100 });

      updateFile(id, { status: "analyzing" });
      await wait(500);

      updateFile(id, { status: "done" });
    },
    [updateFile],
  );

  const addFiles = useCallback(
    (incoming: File[]) => {
      const sizeGroups = new Map<string, number>();
      const entries: ImportFile[] = incoming.map((file) => {
        const key = `${file.size}`;
        sizeGroups.set(key, (sizeGroups.get(key) ?? 0) + 1);
        return {
          id: uuidv4(),
          name: file.name,
          sizeMb: file.size / (1024 * 1024),
          previewUrl: URL.createObjectURL(file),
          status: "queued",
          progress: 0,
          isSample: false,
          exif: null,
          isDuplicate: false,
        };
      });

      const withDuplicates = entries.map((entry, i) => ({
        ...entry,
        isDuplicate: (sizeGroups.get(`${incoming[i].size}`) ?? 0) > 1,
      }));

      setFiles((prev) => [...withDuplicates, ...prev]);
      withDuplicates.forEach((entry, i) => runPipeline(entry.id, incoming[i]));
    },
    [runPipeline],
  );

  const addSampleShoot = useCallback(() => {
    const images = getProjectImages(SAMPLE_PROJECT_ID, 24).slice(0, 18);
    const entries: ImportFile[] = images.map((img, i) => ({
      id: uuidv4(),
      name: `IMG_${4210 + i}.${img.exif.fileType === "RAW" ? "CR3" : "JPG"}`,
      sizeMb: img.exif.fileSize,
      previewUrl: picsumUrl(img.seed, 480, 360),
      status: "queued",
      progress: 0,
      isSample: true,
      exif: {
        camera: img.exif.camera,
        lens: img.exif.lens,
        iso: img.exif.iso,
        aperture: img.exif.aperture,
        takenAt: img.takenAt,
      },
      isDuplicate: img.isDuplicate,
    }));

    setFiles((prev) => [...entries, ...prev]);
    entries.forEach((entry) => runPipeline(entry.id));
  }, [runPipeline]);

  const reset = useCallback(() => setFiles([]), []);

  const stats = useMemo(() => {
    const total = files.length;
    const done = files.filter((f) => f.status === "done").length;
    const duplicates = files.filter((f) => f.isDuplicate).length;
    const totalSizeMb = files.reduce((sum, f) => sum + f.sizeMb, 0);
    return { total, done, duplicates, totalSizeMb, allDone: total > 0 && done === total };
  }, [files]);

  return { files, addFiles, addSampleShoot, reset, stats };
}
