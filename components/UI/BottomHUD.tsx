"use client";
import { useGameStore } from "@/store/useGameStore";
import { useUIStore } from "@/store/useUIStore";
import { usePlayerStore } from "@/store/usePlayerStore";

export default function BottomHUD() {
  const nearBS = useGameStore(s => s.nearBS);
  const toggle = useUIStore(s => s.toggle);
  const stats = usePlayerStore(s => s.stats);
  return (
    <div className="fixed bottom-0 left-0 right-0 z-20 pointer-events-none pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex items-end justify-between px-3">
        <div className="pointer-events-auto bg-black/40 backdrop-blur-sm rounded-lg px-2.5 py-1.5 sm:hidden">
          <div className="flex gap-2 text-[10px] text-white/60 font-medium">
            <span>{"\u2694"}{stats.atk}</span><span>{"\uD83D\uDEE1"}{stats.def}</span><span>{"\uD83C\uDFC7"}{Math.floor(stats.speed)}</span>
          </div>
        </div>
        <div className="hidden sm:block pointer-events-auto"><div className="bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2"><p className="text-white/40 text-[10px]">WASD move | Space attack</p></div></div>
        <div className="flex flex-col items-end gap-2 pointer-events-auto">
          {nearBS && <button onClick={() => toggle("showBlacksmith")} className="bg-amber-500/90 hover:bg-amber-400 text-black font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-amber-900/30 active:scale-95 transition-all animate-pulse">{"\u2692\uFE0F"} Blacksmith</button>}
          <button onClick={() => usePlayerStore.getState().startAttack()} className="sm:hidden w-16 h-16 rounded-full bg-red-600/80 border-2 border-red-400/60 flex items-center justify-center shadow-lg shadow-red-900/30 active:scale-90 transition-transform">
            <span className="text-white text-2xl">{"\u2694"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
