import { NpcState, Vec2 } from "./types";
import { NPC_DEFS, NpcType, NPC_ATTACK_CD, NPC_RESPAWN, MAP_W, MAP_H } from "./constants";
import { dist, toward, dirFromVec } from "./combat";

export function updateNpc(npc: NpcState, pPos: Vec2, pDead: boolean, dt: number): number {
  let dmg = 0;
  if (npc.state === "dead") {
    npc.respawnT -= dt;
    if (npc.respawnT <= 0) respawn(npc);
    return 0;
  }
  npc.animT += dt;
  if (npc.animT > 0.2) { npc.animT -= 0.2; npc.animFrame = (npc.animFrame + 1) % 4; }
  if (npc.atkCd > 0) npc.atkCd -= dt;
  const dp = dist(npc.pos, pPos);
  const d = NPC_DEFS[npc.type as NpcType];

  switch (npc.state) {
    case "idle":
      npc.idleT -= dt;
      if (npc.idleT <= 0) {
        const a = Math.random() * Math.PI * 2, r = Math.random() * npc.roamR;
        npc.target = {
          x: Math.max(40, Math.min(MAP_W - 40, npc.spawn.x + Math.cos(a) * r)),
          y: Math.max(40, Math.min(MAP_H - 40, npc.spawn.y + Math.sin(a) * r)),
        };
        npc.state = "roam";
      }
      if (!pDead && dp < d.aggro) npc.state = "chase";
      break;
    case "roam":
      if (npc.target) {
        const dx = npc.target.x - npc.pos.x, dy = npc.target.y - npc.pos.y;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) npc.dir = dirFromVec(dx, dy);
        npc.pos = toward(npc.pos, npc.target, npc.speed, dt);
        if (dist(npc.pos, npc.target) < 4) { npc.state = "idle"; npc.idleT = 1.5 + Math.random() * 2; npc.target = null; }
      } else { npc.state = "idle"; npc.idleT = 1; }
      if (!pDead && dp < d.aggro) npc.state = "chase";
      break;
    case "chase":
      if (pDead || dp > d.aggro * 1.5) { npc.target = { ...npc.spawn }; npc.state = "roam"; break; }
      const cx = pPos.x - npc.pos.x, cy = pPos.y - npc.pos.y;
      if (Math.abs(cx) > 1 || Math.abs(cy) > 1) npc.dir = dirFromVec(cx, cy);
      if (dp <= d.atkR) npc.state = "attack"; else npc.pos = toward(npc.pos, pPos, npc.speed, dt);
      break;
    case "attack":
      if (pDead) { npc.state = "idle"; npc.idleT = 1; break; }
      if (dp > d.atkR * 1.3) { npc.state = "chase"; break; }
      if (npc.atkCd <= 0) { dmg = npc.atk; npc.atkCd = NPC_ATTACK_CD; }
      break;
  }
  return dmg;
}

function respawn(npc: NpcState) {
  const d = NPC_DEFS[npc.type as NpcType];
  npc.hp = d.hp; npc.maxHp = d.hp; npc.pos = { ...npc.spawn };
  npc.state = "idle"; npc.idleT = 1; npc.atkCd = 0; npc.target = null;
}

export function killNpc(npc: NpcState) { npc.state = "dead"; npc.hp = 0; npc.respawnT = NPC_RESPAWN; }
