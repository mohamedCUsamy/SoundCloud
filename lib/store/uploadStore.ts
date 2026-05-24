import { create } from "zustand";

/**
 * Multi-step upload flow state. In-memory only — survives back/forward,
 * cleared on success or page refresh.
 */

export type UploadVisibility = "public" | "private" | "unlisted";

export interface UploadState {
  step: 1 | 2 | 3;
  file: File | null;
  uploadProgress: number; // 0..1

  // Track Info
  title: string;
  description: string;
  genre: string;
  tags: string[];
  coverImage: File | null;
  visibility: UploadVisibility;

  setFile: (f: File | null) => void;
  setUploadProgress: (p: number) => void;
  setField: <K extends keyof UploadState>(key: K, value: UploadState[K]) => void;
  next: () => void;
  prev: () => void;
  reset: () => void;
}

const initial = {
  step: 1 as const,
  file: null,
  uploadProgress: 0,
  title: "",
  description: "",
  genre: "",
  tags: [] as string[],
  coverImage: null,
  visibility: "public" as UploadVisibility,
};

export const useUploadStore = create<UploadState>((set) => ({
  ...initial,

  setFile: (f) => set({ file: f }),
  setUploadProgress: (p) => set({ uploadProgress: Math.max(0, Math.min(1, p)) }),
  setField: (key, value) => set({ [key]: value } as Partial<UploadState>),
  next: () =>
    set((s) => ({ step: (Math.min(3, s.step + 1) as 1 | 2 | 3) })),
  prev: () =>
    set((s) => ({ step: (Math.max(1, s.step - 1) as 1 | 2 | 3) })),
  reset: () => set({ ...initial }),
}));
