"use client";
export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0f] flex flex-col items-center justify-center">
      <div className="text-center space-y-5">
        <div className="text-5xl">{"\u2694\uFE0F"}</div>
        <h1 className="text-2xl font-game text-white tracking-[0.2em]">FARCASTER WAR</h1>
        <p className="text-white/30 text-sm">Entering the battlefield...</p>
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mx-auto"><div className="h-full bg-amber-500 rounded-full animate-loading-bar" /></div>
      </div>
    </div>
  );
}
