import { PLAYER_BASE_HP, PLAYER_BASE_ATK, PLAYER_BASE_DEF, PLAYER_BASE_SPEED, HP_PER_LV, ATK_PER_LV, DEF_PER_LV, SWORD_ATK, SHIELD_DEF, HORSE_SPD, XP_FOR_LV, upgradeCost, MAX_EQUIP_LV } from "./constants";
import { Equipment } from "./types";

export function computeStats(level: number, eq: Equipment) {
  const maxHp = PLAYER_BASE_HP + (level - 1) * HP_PER_LV;
  return {
    level, maxHp, hp: maxHp,
    atk: PLAYER_BASE_ATK + (level - 1) * ATK_PER_LV + eq.swordLevel * SWORD_ATK,
    def: PLAYER_BASE_DEF + (level - 1) * DEF_PER_LV + eq.shieldLevel * SHIELD_DEF,
    speed: PLAYER_BASE_SPEED + eq.horseLevel * HORSE_SPD,
  };
}
export const xpNeeded = (lv: number) => XP_FOR_LV(lv);
export function getUpgradeInfo(item: "sword" | "shield" | "horse", lv: number) {
  const cost = upgradeCost(lv);
  const maxed = lv >= MAX_EQUIP_LV;
  const bonus = item === "sword" ? `+${SWORD_ATK} ATK` : item === "shield" ? `+${SHIELD_DEF} DEF` : `+${HORSE_SPD} SPD`;
  return { cost, maxed, bonus, nextLevel: lv + 1 };
}
