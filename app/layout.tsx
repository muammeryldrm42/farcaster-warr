import type { Metadata } from "next";
import "./globals.css";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://farcaster-war.vercel.app";

export const metadata: Metadata = {
  title: "Farcaster War",
  description: "Metin2-inspired 2D battle game on Farcaster. Farm gold, upgrade gear, slay monsters!",
  openGraph: { title: "Farcaster War", description: "Battle, farm gold, upgrade gear on Farcaster", images: [APP_URL + "/images/og.png"] },
  other: {
    "fc:miniapp": "true",
    "fc:miniapp:url": APP_URL,
    "fc:frame": "vNext",
    "fc:frame:image": APP_URL + "/images/og.png",
    "fc:frame:button:1": "Play Farcaster War",
    "fc:frame:button:1:action": "link",
    "fc:frame:button:1:target": APP_URL,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover" />
        <meta name="theme-color" content="#0a0a0f" />
      </head>
      <body className="bg-[#0a0a0f] text-white overflow-hidden">{children}</body>
    </html>
  );
}
