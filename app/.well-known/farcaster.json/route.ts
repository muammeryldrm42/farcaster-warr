import { NextResponse } from "next/server";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://farcaster-war.vercel.app";

export async function GET() {
  return NextResponse.json({
    accountAssociation: {
      header: "eyJmaWQiOjAsInR5cGUiOiJjdXN0b2R5Iiwia2V5IjoiMHgwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn0",
      payload: "eyJkb21haW4iOiJmYXJjYXN0ZXItd2FyLnZlcmNlbC5hcHAifQ",
      signature: "REPLACE_WITH_YOUR_SIGNED_MANIFEST",
    },
    frame: {
      version: "1",
      name: "Farcaster War",
      iconUrl: APP_URL + "/images/icon.png",
      homeUrl: APP_URL,
      splashImageUrl: APP_URL + "/images/splash.png",
      splashBackgroundColor: "#0a0a0f",
      webhookUrl: APP_URL + "/api/webhook",
    },
  });
}
