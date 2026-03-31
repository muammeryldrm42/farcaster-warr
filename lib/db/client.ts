export interface SavedData { gold: number; level: number; xp: number; swordLevel: number; shieldLevel: number; horseLevel: number }
const K = "fwar_save";
export function saveGame(fid: number, d: SavedData) { try { localStorage.setItem(K + "_" + fid, JSON.stringify(d)); } catch {} }
export function loadGame(fid: number): SavedData | null { try { const r = localStorage.getItem(K + "_" + fid); return r ? JSON.parse(r) : null; } catch { return null; } }
