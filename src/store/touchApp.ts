import { create } from "zustand";

export type TouchAppKey =
  | "files"
  | "safari"
  | "photos"
  | "contact"
  | "terminal"
  | "resume"
  | "app-store";

interface TouchAppState {
  activeApp: TouchAppKey | null;
  openApp: (app: TouchAppKey) => void;
  closeApp: () => void;
}

export const useTouchAppStore = create<TouchAppState>((set) => ({
  activeApp: null,
  openApp: (activeApp) => set({ activeApp }),
  closeApp: () => set({ activeApp: null }),
}));
