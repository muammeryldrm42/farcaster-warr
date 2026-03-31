"use client";
import { useEffect, useRef, useCallback } from "react";
import { usePlayerStore } from "@/store/usePlayerStore";
import { useGameStore } from "@/store/useGameStore";
import { useUIStore } from "@/store/useUIStore";
import { createNpcs } from "@/lib/game/map";
import { updateNpc, killNpc } from "@/lib/game/npc-ai";
import { dist, calcDmg, inRange, dirFromVec, clamp } from "@/lib/game/combat";
import { NPC_DEFS, NpcType, PLAYER_ATTACK_RANGE, TILE_R, MAP_W, MAP_H, BLACKSMITH, BLACKSMITH_R, SCALE, TREES } from "@/lib/game/constants";
import { saveGame } from "@/lib/db/client";
import { NpcState, Vec2, Dir } from "@/lib/game/types";
import { preloadSprites, getCharSprite, getMonsterSprite, loadMapBg, SpriteSheet } from "@/lib/game/sprites";

function charRow(dir: Dir) {
  if (dir === "down") return { row: 0, flip: false };
  if (dir === "right") return { row: 2, flip: false };
  if (dir === "left") return { row: 2, flip: true };
  return { row: 4, flip: false };
}

function monRow(dir: Dir) {
  if (dir === "down") return { row: 0, flip: false };
  if (dir === "right") return { row: 2, flip: false };
  if (dir === "left") return { row: 2, flip: true };
  return { row: 2, flip: false };
}

function drawFrame(ctx: CanvasRenderingContext2D, sh: SpriteSheet, frame: number, row: number, x: number, y: number, sc: number, flip: boolean) {
  if (!sh.loaded) return;
  const sw = sh.frameW, shh = sh.frameH, dw = sw * sc, dh = shh * sc;
  ctx.save();
  if (flip) {
    ctx.translate(x, y - dh / 2);
    ctx.scale(-1, 1);
    ctx.drawImage(sh.image, frame * sw, row * shh, sw, shh, -dw / 2, 0, dw, dh);
  } else {
    ctx.drawImage(sh.image, frame * sw, row * shh, sw, shh, x - dw / 2, y - dh / 2, dw, dh);
  }
  ctx.restore();
}

const treeSet = new Set(TREES.map(t => t.x + "," + t.y));
const isTree = (tx: number, ty: number) => treeSet.has(tx + "," + ty);

export default function GameCanvas() {
  const cvs = useRef<HTMLCanvasElement>(null);
  const keys = useRef(new Set<string>());
  const jDir = useRef<Vec2>({ x: 0, y: 0 });
  const jOn = useRef(false);
  const jOr = useRef<Vec2>({ x: 0, y: 0 });
  const jKn = useRef<Vec2>({ x: 0, y: 0 });
  const tId = useRef<number | null>(null);
  const npcs = useRef<NpcState[]>([]);
  const lt = useRef(0);
  const svt = useRef(0);
  const raf = useRef(0);
  const mapImg = useRef<HTMLImageElement | null>(null);

  useEffect(() => { preloadSprites(); mapImg.current = loadMapBg(); npcs.current = createNpcs(); }, []);

  useEffect(() => {
    const kd = (e: KeyboardEvent) => {
      keys.current.add(e.key.toLowerCase());
      if (e.key === " " || e.key === "j") { e.preventDefault(); doAtk(); }
    };
    const ku = (e: KeyboardEvent) => keys.current.delete(e.key.toLowerCase());
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup", ku);
    return () => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); };
  }, []);

  const onTS = useCallback((e: React.TouchEvent) => {
    const c = cvs.current; if (!c) return;
    const r = c.getBoundingClientRect();
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (t.clientX - r.left < r.width * 0.5) {
        tId.current = t.identifier;
        jOr.current = { x: t.clientX, y: t.clientY };
        jKn.current = { x: t.clientX, y: t.clientY };
        jOn.current = true;
        jDir.current = { x: 0, y: 0 };
      } else doAtk();
    }
  }, []);

  const onTM = useCallback((e: React.TouchEvent) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (t.identifier !== tId.current) continue;
      const dx = t.clientX - jOr.current.x, dy = t.clientY - jOr.current.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d > 8) {
        jDir.current = { x: dx / d, y: dy / d };
        const cl = Math.min(d, 50);
        jKn.current = { x: jOr.current.x + (dx / d) * cl, y: jOr.current.y + (dy / d) * cl };
      } else jDir.current = { x: 0, y: 0 };
    }
  }, []);

  const onTE = useCallback((e: React.TouchEvent) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === tId.current) {
        tId.current = null; jOn.current = false; jDir.current = { x: 0, y: 0 };
      }
    }
  }, []);

  function doAtk() {
    const p = usePlayerStore.getState();
    if (!p.startAttack()) return;
    for (const npc of npcs.current) {
      if (npc.state === "dead") continue;
      if (inRange(p.pos, npc.pos, PLAYER_ATTACK_RANGE)) {
        const dmg = calcDmg(p.stats.atk, npc.def);
        npc.hp -= dmg;
        useGameStore.getState().addPopup(npc.pos, dmg, "#FBBF24");
        if (npc.hp <= 0) {
          killNpc(npc);
          usePlayerStore.getState().addGold(npc.goldReward);
          usePlayerStore.getState().addXp(npc.xpReward);
          useGameStore.getState().addPopup({ x: npc.pos.x, y: npc.pos.y - 10 }, npc.goldReward, "#F59E0B", true);
        }
        break;
      }
    }
  }

  useEffect(() => {
    const canvas = cvs.current; if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    ctx.imageSmoothingEnabled = false;
    lt.current = performance.now();

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas!.width = window.innerWidth * dpr;
      canvas!.height = window.innerHeight * dpr;
      canvas!.style.width = window.innerWidth + "px";
      canvas!.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    }
    resize();
    window.addEventListener("resize", resize);

    function loop(now: number) {
      const dt = Math.min((now - lt.current) / 1000, 0.05);
      lt.current = now;
      update(dt);
      render(ctx);
      raf.current = requestAnimationFrame(loop);
    }

    function update(dt: number) {
      const p = usePlayerStore.getState();
      if (!p.initialized) return;
      const ui = useUIStore.getState();
      p.tickTimers(dt);
      useGameStore.getState().tickPopups(dt);
      if (ui.showBlacksmith || ui.showProfile || p.isDead) return;

      let dx = 0, dy = 0;
      const k = keys.current;
      if (k.has("w") || k.has("arrowup")) dy -= 1;
      if (k.has("s") || k.has("arrowdown")) dy += 1;
      if (k.has("a") || k.has("arrowleft")) dx -= 1;
      if (k.has("d") || k.has("arrowright")) dx += 1;
      if (jOn.current) { dx = jDir.current.x; dy = jDir.current.y; }
      const moving = dx !== 0 || dy !== 0;

      if (moving) {
        let at = p.animT + dt, af = p.animFrame;
        if (at > 0.15) { at -= 0.15; af = (af + 1) % 4; }
        usePlayerStore.setState({ animT: at, animFrame: af });
      } else {
        usePlayerStore.setState({ animFrame: 0, animT: 0 });
      }

      if (moving) {
        const mag = Math.sqrt(dx * dx + dy * dy), spd = p.stats.speed * dt;
        let nx = p.pos.x + (dx / mag) * spd, ny = p.pos.y + (dy / mag) * spd;
        const h = 18;
        const tileX = Math.floor(nx / TILE_R), tileY = Math.floor(ny / TILE_R);
        for (let ox = -1; ox <= 1; ox++) {
          for (let oy = -1; oy <= 1; oy++) {
            const tx = tileX + ox, ty = tileY + oy;
            if (isTree(tx, ty)) {
              const cx = tx * TILE_R + TILE_R / 2, cy = ty * TILE_R + TILE_R / 2, tr = TILE_R / 2 - 4;
              const d2 = dist({ x: nx, y: ny }, { x: cx, y: cy });
              if (d2 < h + tr && d2 > 0) { nx = cx + (nx - cx) / d2 * (h + tr); ny = cy + (ny - cy) / d2 * (h + tr); }
            }
          }
        }
        nx = clamp(nx, h + 10, MAP_W - h - 10);
        ny = clamp(ny, h + 10, MAP_H - h - 10);
        p.moveTo({ x: nx, y: ny }, dirFromVec(dx, dy));
      }

      for (const npc of npcs.current) {
        const dmg = updateNpc(npc, p.pos, p.isDead, dt);
        if (dmg > 0) {
          const a = usePlayerStore.getState().takeDmg(dmg);
          if (a > 0) useGameStore.getState().addPopup(p.pos, a, "#EF4444");
        }
      }
      useGameStore.getState().setNearBS(dist(p.pos, BLACKSMITH) < BLACKSMITH_R);
      svt.current += dt;
      if (svt.current > 5) { svt.current = 0; saveGame(p.fid, p.getSave()); }
    }

    function render(ctx: CanvasRenderingContext2D) {
      const W = window.innerWidth, H = window.innerHeight;
      const p = usePlayerStore.getState();
      if (!p.initialized) return;
      const camX = clamp(p.pos.x - W / 2, 0, MAP_W - W);
      const camY = clamp(p.pos.y - H / 2, 0, MAP_H - H);
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(-camX, -camY);

      const bg = mapImg.current;
      if (bg && bg.complete && bg.naturalWidth > 0) {
        ctx.drawImage(bg, 0, 0, bg.naturalWidth, bg.naturalHeight, 0, 0, MAP_W, MAP_H);
      } else {
        ctx.fillStyle = "#2d5a1e"; ctx.fillRect(0, 0, MAP_W, MAP_H);
      }

      for (const t of TREES) {
        const tx = t.x * TILE_R + TILE_R / 2, ty = t.y * TILE_R + TILE_R / 2;
        ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.beginPath(); ctx.ellipse(tx + 3, ty + 18, 16, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#5D3A1A"; ctx.fillRect(tx - 4, ty + 2, 8, 14);
        ctx.fillStyle = "#1B7A2B"; ctx.beginPath(); ctx.arc(tx, ty - 6, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#2E9B3F"; ctx.beginPath(); ctx.arc(tx - 5, ty - 10, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#3CB54F"; ctx.beginPath(); ctx.arc(tx + 4, ty - 4, 10, 0, Math.PI * 2); ctx.fill();
      }

      const bx = BLACKSMITH.x, by = BLACKSMITH.y;
      ctx.fillStyle = "#5C3D2E"; ctx.fillRect(bx - 38, by - 28, 76, 56);
      ctx.fillStyle = "#7B4F3A"; ctx.fillRect(bx - 34, by - 24, 68, 48);
      ctx.fillStyle = "#8B0000"; ctx.beginPath(); ctx.moveTo(bx - 44, by - 28); ctx.lineTo(bx, by - 52); ctx.lineTo(bx + 44, by - 28); ctx.fill();
      ctx.fillStyle = "#F59E0B"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.fillText("\u2692 BLACKSMITH", bx, by + 42);

      ctx.fillStyle = "rgba(59,130,246,0.05)"; ctx.fillRect(MAP_W / 2 - 100, MAP_H / 2 - 100, 200, 200);
      ctx.fillStyle = "rgba(59,130,246,0.35)"; ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center"; ctx.fillText("\u2691 SPAWN", MAP_W / 2, MAP_H / 2 - 110);

      const zones = [
        { l: "\u2620 Goblin Camp", x: 9 * TILE_R, y: 39 * TILE_R, c: "rgba(74,222,128,0.5)" },
        { l: "\u2694 Orc Fortress", x: 48 * TILE_R, y: 6 * TILE_R, c: "rgba(249,115,22,0.5)" },
        { l: "\u{1F480} Skeleton Yard", x: 47 * TILE_R, y: 43 * TILE_R, c: "rgba(168,162,158,0.5)" },
        { l: "\u{1F479} Demon Pit", x: 8 * TILE_R, y: 6 * TILE_R, c: "rgba(239,68,68,0.5)" },
        { l: "\u{1F409} Dragon Lair", x: 30 * TILE_R, y: 6 * TILE_R, c: "rgba(168,85,247,0.5)" },
      ];
      for (const z of zones) { ctx.fillStyle = z.c; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.fillText(z.l, z.x, z.y); }

      for (const npc of npcs.current) {
        if (npc.state === "dead") continue;
        const def = NPC_DEFS[npc.type as NpcType];
        const sh = getMonsterSprite(def.sprite);
        const { row, flip } = monRow(npc.dir);
        const moving = npc.state === "roam" || npc.state === "chase";
        drawFrame(ctx, sh, moving ? npc.animFrame % 4 : 0, row, npc.pos.x, npc.pos.y, SCALE, flip);
        const hp = npc.hp / npc.maxHp, bw = TILE_R + 4, barY = npc.pos.y - TILE_R / 2 - 12;
        ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(npc.pos.x - bw / 2, barY, bw, 5);
        ctx.fillStyle = hp > 0.5 ? "#22C55E" : hp > 0.25 ? "#EAB308" : "#EF4444";
        ctx.fillRect(npc.pos.x - bw / 2, barY, bw * hp, 5);
        ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.font = "bold 9px sans-serif"; ctx.textAlign = "center"; ctx.fillText(def.name, npc.pos.x, barY - 3);
      }

      if (!p.isDead) {
        const px = p.pos.x, py = p.pos.y;
        if (p.invT > 0 && Math.floor(Date.now() / 100) % 2) ctx.globalAlpha = 0.3;
        ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.beginPath(); ctx.ellipse(px, py + TILE_R / 2 - 4, 14, 5, 0, 0, Math.PI * 2); ctx.fill();
        const sh = getCharSprite(p.spriteId);
        const { row, flip } = charRow(p.dir);
        drawFrame(ctx, sh, p.animFrame % 4, row, px, py, SCALE, flip);
        if (p.isAttacking) {
          ctx.strokeStyle = "rgba(251,191,36,0.85)"; ctx.lineWidth = 3; ctx.lineCap = "round";
          const a = p.dir === "right" ? 0 : p.dir === "left" ? Math.PI : p.dir === "up" ? -Math.PI / 2 : Math.PI / 2;
          ctx.beginPath(); ctx.arc(px, py, PLAYER_ATTACK_RANGE, a - 0.7, a + 0.7); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#fff"; ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(p.displayName.slice(0, 14), px, py - TILE_R / 2 - 8);
      }

      for (const pop of useGameStore.getState().popups) {
        const a = Math.min(1, pop.t * 2); ctx.globalAlpha = a;
        ctx.font = pop.isGold ? "bold 14px sans-serif" : "bold 13px sans-serif"; ctx.textAlign = "center";
        const txt = pop.isGold ? ("+" + pop.val + "g") : ("-" + pop.val);
        ctx.strokeStyle = "rgba(0,0,0,0.6)"; ctx.lineWidth = 3; ctx.strokeText(txt, pop.pos.x, pop.pos.y);
        ctx.fillStyle = pop.color; ctx.fillText(txt, pop.pos.x, pop.pos.y); ctx.globalAlpha = 1;
      }
      ctx.restore();

      if (jOn.current) {
        ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.strokeStyle = "rgba(255,255,255,0.15)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(jOr.current.x, jOr.current.y, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.25)";
        ctx.beginPath(); ctx.arc(jKn.current.x, jKn.current.y, 20, 0, Math.PI * 2); ctx.fill();
      }
    }

    raf.current = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf.current); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={cvs} className="fixed inset-0 w-full h-full touch-none" style={{ zIndex: 0 }} onTouchStart={onTS} onTouchMove={onTM} onTouchEnd={onTE} onTouchCancel={onTE} />;
}
