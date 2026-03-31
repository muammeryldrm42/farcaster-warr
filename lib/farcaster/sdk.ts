import sdk from "@farcaster/miniapp-sdk";
export { sdk };
export interface FcUser { fid: number; username: string; displayName: string; pfpUrl: string }
export async function initSdk(): Promise<FcUser | null> {
  try {
    const ctx = await sdk.context;
    if (ctx?.user) {
      const u = ctx.user;
      return { fid: u.fid, username: u.username ?? "user_" + u.fid, displayName: u.displayName ?? u.username ?? "Warrior #" + u.fid, pfpUrl: u.pfpUrl ?? "" };
    }
  } catch (e) { console.warn("[FC] SDK not available"); }
  return null;
}
export function ready() { try { sdk.actions.ready({}); } catch {} }
