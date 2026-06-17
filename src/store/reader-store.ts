import { create } from "zustand";

type ReaderState = {
  page: number;
  zoom: number;
  darkMode: boolean;
  setPage: (page: number) => void;
  setZoom: (zoom: number) => void;
  toggleDarkMode: () => void;
};

export const useReaderStore = create<ReaderState>((set) => ({
  page: 1,
  zoom: 100,
  darkMode: false,
  setPage: (page) => set({ page }),
  setZoom: (zoom) => set({ zoom }),
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode }))
}));
