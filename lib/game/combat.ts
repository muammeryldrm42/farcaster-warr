import { Vec2, Dir } from "./types";
export const dist = (a: Vec2, b: Vec2) => Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
export const calcDmg = (atk: number, def: number) => Math.max(1, Math.floor((atk - def * 0.4) * (0.8 + Math.random() * 0.4)));
export const inRange = (a: Vec2, b: Vec2, r: number) => dist(a, b) <= r;
export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
export const toward = (from: Vec2, to: Vec2, spd: number, dt: number): Vec2 => {
  const dx = to.x - from.x, dy = to.y - from.y, d = Math.sqrt(dx * dx + dy * dy);
  if (d < 1) return { ...from };
  const s = Math.min(spd * dt, d);
  return { x: from.x + (dx / d) * s, y: from.y + (dy / d) * s };
};
export const dirFromVec = (dx: number, dy: number): Dir =>
  Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
