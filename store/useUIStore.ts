import { create } from "zustand";
interface UI {
  showBlacksmith: boolean; showProfile: boolean;
  toggle: (k: "showBlacksmith" | "showProfile") => void;
  closeAll: () => void;
}
export const useUIStore = create<UI>((set, get) => ({
  showBlacksmith: false, showProfile: false,
  toggle: (k) => set({ showBlacksmith: false, showProfile: false, [k]: !get()[k] }),
  closeAll: () => set({ showBlacksmith: false, showProfile: false }),
}));
