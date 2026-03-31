export interface Vec2 { x: number; y: number }
export type Dir = "up" | "down" | "left" | "right";
export interface PlayerStats { level:number; xp:number; hp:number; maxHp:number; atk:number; def:number; speed:number; gold:number }
export interface Equipment { swordLevel:number; shieldLevel:number; horseLevel:number }
export interface NpcState {
  id:string; type:string; pos:Vec2; hp:number; maxHp:number; atk:number; def:number; speed:number;
  goldReward:number; xpReward:number; dir:Dir; state:"idle"|"roam"|"chase"|"attack"|"dead";
  target:Vec2|null; spawn:Vec2; roamR:number; aggroR:number; atkR:number;
  atkCd:number; respawnT:number; idleT:number; animT:number; animFrame:number;
}
export interface DmgPopup { id:string; pos:Vec2; val:number; color:string; t:number; isGold?:boolean }
