export const SCALE = 3;
export const TILE_PX = 16;
export const TILE_R = TILE_PX * SCALE;
export const MAP_TW = 60;
export const MAP_TH = 60;
export const MAP_W = MAP_TW * TILE_R;
export const MAP_H = MAP_TH * TILE_R;

export const PLAYER_BASE_HP = 100;
export const PLAYER_BASE_ATK = 10;
export const PLAYER_BASE_DEF = 5;
export const PLAYER_BASE_SPEED = 180;
export const PLAYER_ATTACK_RANGE = 56;
export const PLAYER_ATTACK_CD = 0.5;
export const RESPAWN_TIME = 3;
export const INVINCIBLE_TIME = 2;

export const XP_FOR_LV = (lv: number) => Math.floor(50 + lv * 30);
export const HP_PER_LV = 15;
export const ATK_PER_LV = 2;
export const DEF_PER_LV = 1;

export const SWORD_ATK = 5;
export const SHIELD_DEF = 4;
export const HORSE_SPD = 18;
export const MAX_EQUIP_LV = 10;
export const UPGRADE_BASE = 30;
export const upgradeCost = (lv: number) => Math.floor(UPGRADE_BASE * Math.pow(lv + 1, 1.4));

export type NpcType = "goblin" | "orc" | "skeleton" | "demon" | "boss";
export const NPC_DEFS: Record<NpcType, {name:string;hp:number;atk:number;def:number;speed:number;gold:number;xp:number;aggro:number;atkR:number;roam:number;sprite:number}> = {
  goblin:   { name:"Goblin",   hp:40,  atk:6,  def:2,  speed:80,  gold:8,   xp:15,  aggro:160, atkR:50,  roam:120, sprite:1 },
  orc:      { name:"Orc",      hp:90,  atk:14, def:6,  speed:60,  gold:20,  xp:35,  aggro:180, atkR:54,  roam:100, sprite:5 },
  skeleton: { name:"Skeleton", hp:120, atk:18, def:8,  speed:70,  gold:30,  xp:45,  aggro:200, atkR:52,  roam:90,  sprite:10 },
  demon:    { name:"Demon",    hp:200, atk:26, def:14, speed:75,  gold:55,  xp:80,  aggro:220, atkR:56,  roam:80,  sprite:15 },
  boss:     { name:"Dragon",   hp:500, atk:40, def:20, speed:50,  gold:150, xp:200, aggro:250, atkR:60,  roam:60,  sprite:20 },
};

export const NPC_ATTACK_CD = 1.0;
export const NPC_RESPAWN = 10;

export const SPAWN = { x: MAP_W / 2, y: MAP_H / 2 };
export const BLACKSMITH = { x: 12 * TILE_R, y: 12 * TILE_R };
export const BLACKSMITH_R = 100;

export const TREES = [
  {x:5,y:5},{x:7,y:3},{x:3,y:8},{x:12,y:4},{x:15,y:7},{x:8,y:12},{x:2,y:15},
  {x:45,y:5},{x:50,y:3},{x:48,y:8},{x:55,y:4},{x:42,y:7},{x:47,y:12},{x:52,y:15},
  {x:5,y:45},{x:7,y:48},{x:3,y:50},{x:12,y:47},{x:15,y:52},{x:8,y:55},{x:2,y:42},
  {x:45,y:45},{x:50,y:48},{x:48,y:50},{x:55,y:47},{x:42,y:52},{x:47,y:55},{x:52,y:42},
  {x:20,y:10},{x:25,y:15},{x:35,y:10},{x:15,y:25},{x:40,y:20},{x:10,y:35},{x:50,y:25},
  {x:25,y:40},{x:35,y:45},{x:20,y:50},{x:40,y:40},{x:10,y:50},{x:50,y:35},{x:55,y:50},
  {x:8,y:20},{x:18,y:5},{x:38,y:8},{x:22,y:22},{x:33,y:33},{x:44,y:22},{x:11,y:44},
  {x:28,y:5},{x:5,y:28},{x:55,y:28},{x:28,y:55},{x:22,y:48},{x:48,y:22},
];
