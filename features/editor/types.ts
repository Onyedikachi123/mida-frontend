export interface EditAdjustments {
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
  sharpening: number;
  noiseReduction: number;
  grain: number;
}

export const DEFAULT_ADJUSTMENTS: EditAdjustments = {
  exposure: 0,
  contrast: 0,
  highlights: 0,
  shadows: 0,
  whites: 0,
  blacks: 0,
  temperature: 0,
  tint: 0,
  vibrance: 0,
  saturation: 0,
  clarity: 0,
  sharpening: 25,
  noiseReduction: 10,
  grain: 0,
};

export type EditorTool = "adjust" | "crop" | "mask" | "brush";
export type InspectorPanel = "light" | "color" | "effects" | "detail" | "ai" | "info";

export interface AiToolDefinition {
  id: string;
  label: string;
  description: string;
  durationMs: [number, number];
}
