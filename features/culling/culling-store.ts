import { create } from "zustand";
import type { CullFlag } from "@/lib/types";

export type CullingFilter = "all" | "recommended" | "pick" | "reject" | "unflagged" | "duplicate" | "blurry";

interface CullingState {
  overrides: Record<string, CullFlag>;
  activeImageId: string | null;
  inspectorOpen: boolean;
  filter: CullingFilter;
  setFlag: (id: string, flag: CullFlag) => void;
  bulkSetFlag: (ids: string[], flag: CullFlag) => void;
  resetProject: () => void;
  setActiveImageId: (id: string | null) => void;
  setInspectorOpen: (open: boolean) => void;
  setFilter: (filter: CullingFilter) => void;
}

export const useCullingStore = create<CullingState>((set) => ({
  overrides: {},
  activeImageId: null,
  inspectorOpen: false,
  filter: "all",
  setFlag: (id, flag) => set((s) => ({ overrides: { ...s.overrides, [id]: flag } })),
  bulkSetFlag: (ids, flag) =>
    set((s) => {
      const next = { ...s.overrides };
      ids.forEach((id) => {
        next[id] = flag;
      });
      return { overrides: next };
    }),
  resetProject: () => set({ overrides: {}, activeImageId: null, inspectorOpen: false }),
  setActiveImageId: (id) => set({ activeImageId: id }),
  setInspectorOpen: (open) => set({ inspectorOpen: open }),
  setFilter: (filter) => set({ filter }),
}));
