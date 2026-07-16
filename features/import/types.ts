export type ImportStatus = "queued" | "reading" | "uploading" | "analyzing" | "done" | "error";

export interface ImportFile {
  id: string;
  name: string;
  sizeMb: number;
  previewUrl: string;
  status: ImportStatus;
  progress: number;
  isSample: boolean;
  exif: {
    camera?: string;
    lens?: string;
    iso?: number;
    aperture?: number;
    takenAt?: string;
  } | null;
  isDuplicate: boolean;
  error?: string;
}
