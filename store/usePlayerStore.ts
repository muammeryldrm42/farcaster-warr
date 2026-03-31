import { create } from "zustand";
import { Equipment, PlayerStats, Dir, Vec2 } from "@/lib/game/types";
import { computeStats, xpNeeded } from "@/lib/game/progression";
import { SPAWN, PLAYER_ATTACK_CD, INVINCIBLE_TIME, RESPAWN_TIME, upgradeCost, MAX_EQUIP_LV } from "@/lib/game/constants";
import { SavedData } from "@/lib/db/client";

interface PS {
  fid: number; username: string; displayName: string; pfpUrl: string;
  pos: Vec2; dir: Dir; stats: PlayerStats; equipment: Equipment;
  isAttacking: boolean; attackCd: number; isDead: boolean; respawnT: number; invT: number;
  initialized: boolean; spriteId: number; animFrame: number; animT: number;
  init: (fid: number, u: string, d: string, p: string, s?: SavedData | null) => void;
  moveTo: (p: Vec2, d: Dir) => void;
  takeDmg: (raw: number) => number;
  addGold: (n: number) => void;
  addXp: (n: number) => void;
  upgradeItem: (i: "sword" | "shield" | "horse") => boolean;
  die: () => void;
  respawn: () => void;
  startAttack: () => boolean;
  tickTimers: (dt: number) => void;
  getSave: () => SavedData;
}

export const usePlayerStore = create<PS>((set, get) => ({
  fid: 0, username: "", displayName: "", pfpUrl: "",
  pos: { ...SPAWN }, dir: "down" as Dir,
  stats: { level: 1, xp: 0, hp: 100, maxHp: 100, atk: 10, def: 5, speed: 180, gold: 0 },
  equipment: { swordLevel: 0, shieldLevel: 0, horseLevel: 0 },
  isAttacking: false, attackCd: 0, isDead: false, respawnT: 0, invT: 0,
  initialized: false, spriteId: 1, animFrame: 0, animT: 0,

  init(fid, username, displayName, pfpUrl, saved) {
    const eq: Equipment = { swordLevel: saved?.swordLevel ?? 0, shieldLevel: saved?.shieldLevel ?? 0, horseLevel: saved?.horseLevel ?? 0 };
    const lv = saved?.level ?? 1;
    const c = computeStats(lv, eq);
    const spriteId = (fid % 25) + 1;
    set({
      fid, username, displayName, pfpUrl, pos: { ...SPAWN }, dir: "down", equipment: eq, spriteId,
      stats: { ...c, gold: saved?.gold ?? 0, xp: saved?.xp ?? 0 },
      isAttacking: false, attackCd: 0, isDead: false, respawnT: 0, invT: 0, initialized: true, animFrame: 0, animT: 0,
    });
  },
  moveTo: (pos, dir) => set({ pos, dir }),
  takeDmg(raw) {
    const s = get(); if (s.isDead || s.invT > 0) return 0;
    const dmg = Math.max(1, Math.floor(raw - s.stats.def * 0.4));
    const hp = Math.max(0, s.stats.hp - dmg);
    set({ stats: { ...s.stats, hp } });
    if (hp <= 0) get().die();
    return dmg;
  },
  addGold: (n) => { const s = get(); set({ stats: { ...s.stats, gold: s.stats.gold + n } }); },
  addXp(n) {
    const s = get(); let xp = s.stats.xp + n, lv = s.stats.level;
    let need = xpNeeded(lv);
    while (xp >= need) { xp -= need; lv++; need = xpNeeded(lv); }
    if (lv !== s.stats.level) {
      const c = computeStats(lv, s.equipment);
      set({ stats: { ...c, gold: s.stats.gold, xp, hp: c.maxHp } });
    } else set({ stats: { ...s.stats, xp } });
  },
  upgradeItem(item) {
    const s = get();
    const key = (item + "Level") as keyof Equipment;
    const lv = s.equipment[key]; const cost = upgradeCost(lv);
    if (s.stats.gold < cost || lv >= MAX_EQUIP_LV) return false;
    const eq = { ...s.equipment, [key]: lv + 1 };
    const c = computeStats(s.stats.level, eq);
    set({ equipment: eq, stats: { ...c, gold: s.stats.gold - cost, xp: s.stats.xp, hp: Math.min(s.stats.hp, c.maxHp) } });
    return true;
  },
  die: () => set({ isDead: true, respawnT: RESPAWN_TIME }),
  respawn() {
    const s = get(); const c = computeStats(s.stats.level, s.equipment);
    set({ isDead: false, respawnT: 0, invT: INVINCIBLE_TIME, pos: { ...SPAWN }, stats: { ...s.stats, hp: c.maxHp } });
  },
  startAttack() {
    const s = get(); if (s.attackCd > 0 || s.isDead) return false;
    set({ isAttacking: true, attackCd: PLAYER_ATTACK_CD });
    setTimeout(() => set({ isAttacking: false }), 180);
    return true;
  },
  tickTimers(dt) {
    const s = get();
    const ac = Math.max(0, s.attackCd - dt), iv = Math.max(0, s.invT - dt);
    if (s.isDead) {
      const rt = s.respawnT - dt;
      if (rt <= 0) { get().respawn(); return; }
      set({ attackCd: ac, invT: iv, respawnT: rt });
    } else set({ attackCd: ac, invT: iv });
  },
  getSave: () => { const s = get(); return { gold: s.stats.gold, level: s.stats.level, xp: s.stats.xp, ...s.equipment }; },
}));
