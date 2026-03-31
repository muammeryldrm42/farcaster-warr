"use client";
import { useEffect, useState } from "react";
import { FcUser, initSdk, ready } from "@/lib/farcaster/sdk";
export function useFarcasterUser() {
  const [user, setUser] = useState<FcUser | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      const u = await initSdk();
      setUser(u ?? { fid: 999999, username: "dev_warrior", displayName: "Dev Warrior", pfpUrl: "" });
      setLoading(false);
      ready();
    })();
  }, []);
  return { user, loading };
}
