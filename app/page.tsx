"use client";
import { useEffect, useState } from "react";
import { useFarcasterUser } from "@/hooks/useFarcasterUser";
import { usePlayerStore } from "@/store/usePlayerStore";
import { loadGame } from "@/lib/db/client";
import GameCanvas from "@/components/Game/GameCanvas";
import TopBar from "@/components/UI/TopBar";
import BottomHUD from "@/components/UI/BottomHUD";
import BlacksmithModal from "@/components/UI/BlacksmithModal";
import RespawnModal from "@/components/UI/RespawnModal";
import ProfilePanel from "@/components/UI/ProfilePanel";
import LoadingScreen from "@/components/UI/LoadingScreen";

export default function Home() {
  const { user, loading } = useFarcasterUser();
  const initialized = usePlayerStore(s => s.initialized);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!user || initialized) return;
    const saved = loadGame(user.fid);
    usePlayerStore.getState().init(user.fid, user.username, user.displayName, user.pfpUrl, saved);
    setTimeout(() => setReady(true), 500);
  }, [user, initialized]);

  if (loading || !ready || !initialized) return <LoadingScreen />;

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#0a0a0f]">
      <GameCanvas />
      <TopBar />
      <BottomHUD />
      <BlacksmithModal />
      <RespawnModal />
      <ProfilePanel />
    </main>
  );
}
