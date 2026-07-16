export type ProjectType =
  | "wedding"
  | "portrait"
  | "fashion"
  | "event"
  | "content";

export type ProjectStatus = "importing" | "culling" | "editing" | "delivered";

export interface Project {
  id: string;
  name: string;
  client: string;
  type: ProjectType;
  location: string;
  shootDate: string;
  status: ProjectStatus;
  imageCount: number;
  pickCount: number;
  coverImageId: string;
  presetId?: string;
  studioMembers: string[];
  updatedAt: string;
}

export interface ExifData {
  camera: string;
  lens: string;
  iso: number;
  aperture: number;
  shutterSpeed: string;
  focalLength: number;
  megapixels: number;
  fileSize: number;
  fileType: "RAW" | "JPEG";
}

export type CullFlag = "unflagged" | "pick" | "reject";

export interface FaceDetection {
  id: string;
  personLabel: string;
  eyesOpen: boolean;
  smiling: boolean;
  box: { x: number; y: number; w: number; h: number };
}

export interface PhotoAsset {
  id: string;
  projectId: string;
  seed: string;
  width: number;
  height: number;
  takenAt: string;
  exif: ExifData;
  aiScore: number;
  sharpness: number;
  isBlurry: boolean;
  isDuplicate: boolean;
  duplicateGroupId: string | null;
  eyesOpen: boolean;
  faces: FaceDetection[];
  cullFlag: CullFlag;
  recommended: boolean;
  edited: boolean;
  favorite: boolean;
}

export interface PresetAdjustments {
  exposure: number;
  contrast: number;
  highlights: number;
  shadows: number;
  whites: number;
  blacks: number;
  temperature: number;
  tint: number;
  vibrance: number;
  saturation: number;
  clarity: number;
  grain: number;
}

export interface Preset {
  id: string;
  name: string;
  category: "signature" | "wedding" | "portrait" | "editorial" | "film";
  description: string;
  coverSeed: string;
  adjustments: PresetAdjustments;
  usageCount: number;
  isAiGenerated: boolean;
  createdAt: string;
}

export interface LutItem {
  id: string;
  name: string;
  intensity: "subtle" | "medium" | "strong";
  mood: string;
  coverSeed: string;
  fileFormat: ".cube";
  usageCount: number;
}

export interface PhotoshopAction {
  id: string;
  name: string;
  category: string;
  steps: number;
  compatibleVersions: string;
  runCount: number;
}

export type GalleryStatus = "draft" | "shared" | "viewed" | "finalized";

export interface Gallery {
  id: string;
  token: string;
  projectId: string;
  title: string;
  clientName: string;
  coverImageId: string;
  status: GalleryStatus;
  imageIds: string[];
  favoriteImageIds: string[];
  viewCount: number;
  createdAt: string;
  expiresAt: string;
  downloadEnabled: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "owner" | "editor" | "viewer";
  avatarSeed: string;
  status: "active" | "invited";
  lastActive: string;
}

export type NotificationKind =
  | "ai-complete"
  | "gallery-viewed"
  | "export-complete"
  | "team-invite"
  | "billing";

export interface AppNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
}

export interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: "paid" | "pending" | "failed";
  plan: string;
}

export interface ExportJob {
  id: string;
  projectId: string;
  status: "queued" | "processing" | "completed" | "failed";
  progress: number;
  imageCount: number;
  format: "JPEG" | "TIFF" | "PNG";
  createdAt: string;
}

export interface AiActivityEntry {
  id: string;
  action: string;
  projectId: string;
  imageCount: number;
  durationMs: number;
  status: "completed" | "processing" | "failed";
  createdAt: string;
}
