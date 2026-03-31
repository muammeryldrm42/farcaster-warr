import { NpcState } from "./types";
import { NpcType, NPC_DEFS, NPC_ATTACK_CD, TILE_R } from "./constants";

let _id = 0;
function mk(type: NpcType, tx: number, ty: number): NpcState {
  const d = NPC_DEFS[type];
  const pos = { x: tx * TILE_R + TILE_R / 2, y: ty * TILE_R + TILE_R / 2 };
  return {
    id: "n" + (_id++), type, pos: { ...pos }, hp: d.hp, maxHp: d.hp,
    atk: d.atk, def: d.def, speed: d.speed, goldReward: d.gold, xpReward: d.xp,
    dir: "down", state: "idle", target: null, spawn: { ...pos },
    roamR: d.roam, aggroR: d.aggro, atkR: d.atkR,
    atkCd: NPC_ATTACK_CD, respawnT: 0, idleT: 2, animT: 0, animFrame: 0,
  };
}

export function createNpcs(): NpcState[] {
  return [
    mk("goblin", 8, 42), mk("goblin", 10, 44), mk("goblin", 6, 45),
    mk("goblin", 9, 47), mk("goblin", 12, 43), mk("goblin", 7, 40),
    mk("orc", 46, 8), mk("orc", 48, 10), mk("orc", 50, 7),
    mk("orc", 47, 12), mk("orc", 52, 9),
    mk("skeleton", 46, 46), mk("skeleton", 48, 48), mk("skeleton", 50, 44), mk("skeleton", 44, 50),
    mk("demon", 8, 8), mk("demon", 10, 6), mk("demon", 6, 10),
    mk("boss", 30, 8),
  ];
}
