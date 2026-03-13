import { create } from "zustand";

type RepoUIState = {
  activeTab: "code" | "about";

  // file selection
  selectedPath: string | null;

  // timeline
  index: number;
  total: number;

  // setters
  setActiveTab: (tab: RepoUIState["activeTab"]) => void;
  setSelectedPath: (fileName: string | null) => void;
  setIndex: (index: number) => void;
  setTotal: (total: number) => void;

  // helpers
  next: () => void;
  prev: () => void;
};

export const useRepoStore = create<RepoUIState>((set, get) => ({
  activeTab: "code",

  selectedPath: null,

  index: 1,
  total: 1,

  setActiveTab: (tab) => set({ activeTab: tab }),

  setSelectedPath: (fileName) =>
    set({ selectedPath: fileName, index: 1 }), // optional reset index when file changes

  setIndex: (index) => {
    const total = get().total;
    const clamped = Math.max(1, Math.min(index, total));
    set({ index: clamped });
  },

  setTotal: (total) => set({ total: Math.max(1, total) }),

  next: () => {
    const { index, total } = get();
    set({ index: Math.min(index + 1, total) });
  },

  prev: () => {
    const { index } = get();
    set({ index: Math.max(index - 1, 1) });
  },
}));