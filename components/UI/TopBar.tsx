"use client";
import { usePlayerStore } from "@/store/usePlayerStore";
import { useUIStore } from "@/store/useUIStore";
import { xpNeeded } from "@/lib/game/progression";

export default function TopBar() {
  const { stats, displayName, pfpUrl } = usePlayerStore();
  const toggle = useUIStore(s => s.toggle);
  const hpPct = Math.max(0, (stats.hp / stats.maxHp) * 100);
  const xpPct = (stats.xp / xpNeeded(stats.level)) * 100;
  return (
    <div className="fixed top-0 left-0 right-0 z-20 pointer-events-none">
      <div className="flex items-start gap-2 p-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
        <button onClick={() => toggle("showProfile")} className="pointer-events-auto shrink-0 w-10 h-10 rounded-full border-2 border-blue-400/50 overflow-hidden bg-black/40">
          {pfpUrl ? <img src={pfpUrl} alt="" className="w-full h-full object-cover" /> :
           <div className="w-full h-full bg-blue-700 flex items-center justify-center text-white text-sm font-bold">{displayName.charAt(0)}</div>}
        </button>
        <div className="bg-black/50 backdrop-blur-sm rounded-xl px-3 py-2 pointer-events-auto min-w-[170px]">
          <div className="flex items-center justify-between mb-1">
            <span className="text-white/90 font-bold text-xs">{displayName.slice(0,14)}</span>
            <span className="text-amber-400 text-[10px] font-bold">Lv.{stats.level}</span>
          </div>
          <div className="relative h-3 bg-white/10 rounded-full overflow-hidden mb-1">
            <div className="absolute inset-y-0 left-0 rounded-full transition-all duration-200" style={{width:hpPct+"%", background: hpPct>50?"#22C55E":hpPct>25?"#EAB308":"#EF4444"}} />
            <span className="absolute inset-0 flex items-center justify-center text-[9px] text-white font-bold drop-shadow">{stats.hp}/{stats.maxHp}</span>
          </div>
          <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="absolute inset-y-0 left-0 bg-blue-400 rounded-full transition-all" style={{width:xpPct+"%"}} /></div>
        </div>
        <div className="bg-black/50 backdrop-blur-sm rounded-xl px-3 py-2 pointer-events-auto flex items-center gap-1.5">
          <span className="text-lg">{"\uD83E\uDE99"}</span><span className="text-amber-300 font-bold text-sm tabular-nums">{stats.gold}</span>
        </div>
        <div className="bg-black/50 backdrop-blur-sm rounded-xl px-2.5 py-2 pointer-events-auto hidden sm:block">
          <div className="flex gap-2 text-[10px] text-white/70 font-medium"><span>{"\u2694"}{stats.atk}</span><span>{"\uD83D\uDEE1"}{stats.def}</span><span>{"\uD83C\uDFC7"}{Math.floor(stats.speed)}</span></div>
        </div>
      </div>
    </div>
  );
}
