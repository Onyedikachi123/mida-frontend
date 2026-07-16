import { create } from "zustand";
import { DEFAULT_ADJUSTMENTS, type EditAdjustments, type EditorTool, type InspectorPanel } from "@/features/editor/types";

interface EditorState {
  assetId: string | null;
  adjustments: EditAdjustments;
  history: EditAdjustments[];
  historyIndex: number;
  tool: EditorTool;
  panel: InspectorPanel;
  compareValue: number;
  zoom: number;
  aiRunning: Record<string, boolean>;
  aiCompleted: Record<string, boolean>;
  loadAsset: (assetId: string) => void;
  setAdjustment: (key: keyof EditAdjustments, value: number) => void;
  commitHistory: () => void;
  undo: () => void;
  redo: () => void;
  resetAdjustments: () => void;
  setTool: (tool: EditorTool) => void;
  setPanel: (panel: InspectorPanel) => void;
  setCompareValue: (value: number) => void;
  setZoom: (zoom: number) => void;
  startAiJob: (id: string) => void;
  completeAiJob: (id: string) => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  assetId: null,
  adjustments: DEFAULT_ADJUSTMENTS,
  history: [DEFAULT_ADJUSTMENTS],
  historyIndex: 0,
  tool: "adjust",
  panel: "light",
  compareValue: 50,
  zoom: 1,
  aiRunning: {},
  aiCompleted: {},

  loadAsset: (assetId) =>
    set({
      assetId,
      adjustments: DEFAULT_ADJUSTMENTS,
      history: [DEFAULT_ADJUSTMENTS],
      historyIndex: 0,
      tool: "adjust",
      compareValue: 50,
      zoom: 1,
      aiRunning: {},
      aiCompleted: {},
    }),

  setAdjustment: (key, value) =>
    set((s) => ({ adjustments: { ...s.adjustments, [key]: value } })),

  commitHistory: () =>
    set((s) => {
      const trimmed = s.history.slice(0, s.historyIndex + 1);
      trimmed.push(s.adjustments);
      return { history: trimmed, historyIndex: trimmed.length - 1 };
    }),

  undo: () => {
    const { historyIndex, history } = get();
    if (historyIndex <= 0) return;
    const nextIndex = historyIndex - 1;
    set({ historyIndex: nextIndex, adjustments: history[nextIndex] });
  },

  redo: () => {
    const { historyIndex, history } = get();
    if (historyIndex >= history.length - 1) return;
    const nextIndex = historyIndex + 1;
    set({ historyIndex: nextIndex, adjustments: history[nextIndex] });
  },

  resetAdjustments: () =>
    set((s) => {
      const trimmed = s.history.slice(0, s.historyIndex + 1);
      trimmed.push(DEFAULT_ADJUSTMENTS);
      return { adjustments: DEFAULT_ADJUSTMENTS, history: trimmed, historyIndex: trimmed.length - 1 };
    }),

  setTool: (tool) => set({ tool }),
  setPanel: (panel) => set({ panel }),
  setCompareValue: (compareValue) => set({ compareValue }),
  setZoom: (zoom) => set({ zoom }),

  startAiJob: (id) => set((s) => ({ aiRunning: { ...s.aiRunning, [id]: true } })),
  completeAiJob: (id) =>
    set((s) => {
      const running = { ...s.aiRunning };
      delete running[id];
      return { aiRunning: running, aiCompleted: { ...s.aiCompleted, [id]: true } };
    }),
}));
