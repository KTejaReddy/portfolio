import { create } from 'zustand';

export type ShadowSectionIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

interface ShadowStoreState {
  activeSection: ShadowSectionIndex;
  scrollProgress: number;
  setActiveSection: (idx: ShadowSectionIndex) => void;
  setScrollProgress: (p: number) => void;
}

export const useShadowStore = create<ShadowStoreState>((set) => ({
  activeSection: 0,
  scrollProgress: 0,
  setActiveSection: (idx) => set({ activeSection: idx }),
  setScrollProgress: (p) => set({ scrollProgress: Math.max(0, Math.min(1, p)) }),
}));
