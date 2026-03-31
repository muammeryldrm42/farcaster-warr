"use client";
import { usePlayerStore } from "@/store/usePlayerStore";
export default function RespawnModal() {
  const isDead = usePlayerStore(s => s.isDead);
  const timer = usePlayerStore(s => s.respawnT);
  if (!isDead) return null;
  return (
    <div className="fixed inset-0 z-40 bg-red-950/50 backdrop-blur-sm flex items-center justify-center">
      <div className="text-center space-y-4 animate-fadeIn">
        <div className="text-5xl">{"\uD83D\uDC80"}</div>
        <h2 className="text-2xl font-game text-red-400 tracking-wider">YOU DIED</h2>
        <p className="text-white/40 text-sm">Respawning in <span className="text-white font-bold tabular-nums">{Math.ceil(timer)}</span>s</p>
        <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-red-500 rounded-full transition-all duration-200" style={{width: Math.max(0, (1 - timer / 3) * 100) + "%"}} />
        </div>
      </div>
    </div>
  );
}
