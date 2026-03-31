import type { Metadata } from "next";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://farcaster-war.vercel.app";

export const metadata: Metadata = {
  title: "Farcaster War - Play Now",
  description: "Slay monsters, farm gold, upgrade gear. A Metin2-inspired battle game on Farcaster.",
  openGraph: { title: "Farcaster War", description: "Slay monsters, farm gold, upgrade gear!", images: [APP_URL + "/images/og.png"] },
  other: { "fc:miniapp": "true", "fc:miniapp:url": APP_URL },
};

export default function EmbedPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center p-8 text-center">
      <div className="space-y-6 max-w-md">
        <div className="text-6xl">{"\u2694\uFE0F"}</div>
        <h1 className="text-3xl font-game text-white tracking-[0.15em]">FARCASTER WAR</h1>
        <p className="text-white/40 leading-relaxed">A Metin2-inspired 2D battle game for Farcaster. Farm gold, upgrade gear, slay monsters!</p>
        <a href={APP_URL} className="inline-block bg-amber-600 hover:bg-amber-500 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all shadow-lg shadow-amber-900/30">Play Now</a>
      </div>
    </div>
  );
}
