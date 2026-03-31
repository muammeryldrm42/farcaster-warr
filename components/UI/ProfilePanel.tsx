"use client";
import { usePlayerStore } from "@/store/usePlayerStore";
import { useUIStore } from "@/store/useUIStore";
import { xpNeeded } from "@/lib/game/progression";
import { sdk } from "@/lib/farcaster/sdk";

export default function ProfilePanel() {
  const show = useUIStore(s => s.showProfile);
  const close = useUIStore(s => s.closeAll);
  const p = usePlayerStore();
  if (!show) return null;
  const appUrl = typeof window !== "undefined" ? window.location.origin : "";

  const share = async () => {
    const text = "I'm Level " + p.stats.level + " in Farcaster War!\nATK:" + p.stats.atk + " DEF:" + p.stats.def + " Gold:" + p.stats.gold + "\nCome fight me!";
    try { await sdk.actions.openUrl("https://warpcast.com/~/compose?text=" + encodeURIComponent(text) + "&embeds[]=" + encodeURIComponent(appUrl)); }
    catch { try { await navigator.clipboard.writeText(text + "\n" + appUrl); } catch {} }
  };
  const addApp = async () => { try { await sdk.actions.addFrame(); } catch {} };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" onClick={close}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative w-full max-w-md bg-[#13131f] border border-blue-800/20 rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden animate-fadeIn" onClick={e => e.stopPropagation()}>
        <div className="p-5 text-center border-b border-white/5">
          <div className="w-16 h-16 rounded-full mx-auto border-2 border-blue-500/40 overflow-hidden mb-3 bg-blue-900/30">
            {p.pfpUrl ? <img src={p.pfpUrl} alt="" className="w-full h-full object-cover" /> :
             <div className="w-full h-full flex items-center justify-center text-white text-xl font-bold">{p.displayName.charAt(0)}</div>}
          </div>
          <h3 className="text-white font-bold text-lg">{p.displayName}</h3>
          <p className="text-white/30 text-xs">@{p.username} - FID {p.fid}</p>
        </div>
        <div className="grid grid-cols-3 gap-2 p-4">
          {[
            { l: "Level", v: String(p.stats.level), c: "text-blue-300" },
            { l: "Gold", v: String(p.stats.gold), c: "text-amber-300" },
            { l: "XP", v: p.stats.xp + "/" + xpNeeded(p.stats.level), c: "text-purple-300" },
            { l: "ATK", v: String(p.stats.atk), c: "text-red-300" },
            { l: "DEF", v: String(p.stats.def), c: "text-green-300" },
            { l: "SPD", v: String(Math.floor(p.stats.speed)), c: "text-cyan-300" },
          ].map(s => (
            <div key={s.l} className="bg-white/[0.03] rounded-lg p-2 text-center">
              <p className="text-white/30 text-[10px]">{s.l}</p>
              <p className={s.c + " font-bold text-sm"}>{s.v}</p>
            </div>
          ))}
        </div>
        <div className="p-4 space-y-2 border-t border-white/5">
          <button onClick={share} className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-xl text-sm transition-all active:scale-[0.98]">Share on Farcaster</button>
          <button onClick={addApp} className="w-full bg-white/5 hover:bg-white/10 text-white/60 font-bold py-3 rounded-xl text-sm transition-all active:scale-[0.98]">Add Mini App</button>
          <button onClick={close} className="w-full text-white/20 text-xs py-2">Close</button>
        </div>
      </div>
    </div>
  );
}
