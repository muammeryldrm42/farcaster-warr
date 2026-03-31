import { create } from "zustand";
import { DmgPopup, Vec2 } from "@/lib/game/types";
let _pid = 0;
interface GS {
  popups: DmgPopup[];
  nearBS: boolean;
  addPopup: (pos: Vec2, val: number, color?: string, isGold?: boolean) => void;
  setNearBS: (v: boolean) => void;
  tickPopups: (dt: number) => void;
}
export const useGameStore = create<GS>((set, get) => ({
  popups: [], nearBS: false,
  addPopup(pos, val, color = "#fff", isGold = false) {
    const p: DmgPopup = { id: "p" + (_pid++), val, color, t: 1, isGold, pos: { x: pos.x + (Math.random() - 0.5) * 20, y: pos.y - 20 } };
    set({ popups: [...get().popups, p] });
  },
  setNearBS: (v) => set({ nearBS: v }),
  tickPopups(dt) { set({ popups: get().popups.map(p => ({ ...p, t: p.t - dt, pos: { ...p.pos, y: p.pos.y - 50 * dt } })).filter(p => p.t > 0) }); },
}));
