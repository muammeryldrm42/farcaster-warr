"use client";
import { usePlayerStore } from "@/store/usePlayerStore";
import { useUIStore } from "@/store/useUIStore";
import { getUpgradeInfo } from "@/lib/game/progression";
import { MAX_EQUIP_LV } from "@/lib/game/constants";

const ITEMS = [
  { key: "sword" as const, emoji: "\u2694\uFE0F", label: "Sword", lk: "swordLevel" as const },
  { key: "shield" as const, emoji: "\uD83D\uDEE1\uFE0F", label: "Shield", lk: "shieldLevel" as const },
  { key: "horse" as const, emoji: "\uD83D\uDC0E", label: "Horse", lk: "horseLevel" as const },
];

export default function BlacksmithModal() {
  const show = useUIStore(s => s.showBlacksmith);
  const close = useUIStore(s => s.closeAll);
  const equipment = usePlayerStore(s => s.equipment);
  const gold = usePlayerStore(s => s.stats.gold);
  const upgrade = usePlayerStore(s => s.upgradeItem);
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" onClick={close}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative w-full max-w-md bg-[#13131f] border border-amber-800/30 rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden animate-fadeIn" onClick={e => e.stopPropagation()}>
        <div className="bg-gradient-to-r from-amber-900/40 to-transparent px-5 py-4 flex items-center justify-between border-b border-white/5">
          <div>
            <h2 className="text-amber-300 font-game text-lg tracking-wide">{"\u2692\uFE0F"} Blacksmith</h2>
            <p className="text-white/30 text-[11px] mt-0.5">Upgrade your equipment</p>
          </div>
          <button onClick={close} className="text-white/30 hover:text-white text-xl w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5">{"\u2715"}</button>
        </div>
        <div className="p-4 space-y-3">
          {ITEMS.map(item => {
            const lv = equipment[item.lk];
            const info = getUpgradeInfo(item.key, lv);
            const canBuy = gold >= info.cost && !info.maxed;
            return (
              <div key={item.key} className="bg-white/[0.03] rounded-xl p-4 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="text-2xl w-12 h-12 flex items-center justify-center bg-white/[0.04] rounded-lg shrink-0">{item.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-white font-bold text-sm">{item.label}</span>
                      <span className="text-amber-400/80 text-[10px] font-bold bg-amber-400/10 px-1.5 py-0.5 rounded">Lv.{lv}</span>
                    </div>
                    {!info.maxed && <p className="text-green-400/80 text-xs">{"\u2192"} Lv.{info.nextLevel}: {info.bonus}</p>}
                    <div className="h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-amber-500/70 rounded-full transition-all" style={{width: (lv / MAX_EQUIP_LV * 100) + "%"}} />
                    </div>
                  </div>
                  <div className="shrink-0">
                    {info.maxed ? <span className="text-amber-400/60 text-xs font-bold px-3 py-2 bg-amber-400/5 rounded-lg">MAX</span> :
                      <button disabled={!canBuy} onClick={() => upgrade(item.key)}
                        className={"px-4 py-2.5 rounded-xl text-sm font-bold transition-all " + (canBuy ? "bg-amber-600 hover:bg-amber-500 text-white active:scale-95 shadow-lg shadow-amber-900/30" : "bg-white/5 text-white/20 cursor-not-allowed")}>
                        {"\uD83E\uDE99"} {info.cost}
                      </button>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="px-4 pb-5 text-center"><span className="text-white/30 text-xs">Your Gold: {"\uD83E\uDE99"} <span className="text-amber-300 font-bold">{gold}</span></span></div>
      </div>
    </div>
  );
}
