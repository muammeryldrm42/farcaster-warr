# ⚔️ Farcaster War

A Metin2-inspired 2D top-down battle game built as a **Farcaster Mini App**.

Farm gold, slay monsters, upgrade your gear, and become the strongest warrior on Farcaster.

## Features

- **Farcaster-native identity** — Your PFP, username, and FID load automatically
- **2D top-down combat** — Smooth canvas rendering at 60 FPS
- **3 monster types** — Goblins, Orcs, and Demons with distinct AI behaviors
- **Equipment upgrades** — Sword (ATK), Shield (DEF), Horse (Speed) via the Blacksmith
- **Gold economy** — Earn gold from kills, spend at the Blacksmith
- **XP & leveling** — Stats scale with your level
- **Mobile-first** — Virtual joystick + attack button, safe area support
- **Desktop support** — WASD/Arrow keys + Space/J to attack
- **Share on Farcaster** — Cast your progress with embedded Mini App link
- **Auto-save** — Progress saves every 5 seconds to localStorage

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Zustand (state management)
- HTML5 Canvas (game rendering)
- @farcaster/miniapp-sdk
- Zod (validation)

## Quick Start

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/farcaster-war.git
cd farcaster-war

# Install
npm install

# Copy env
cp .env.example .env.local

# Edit .env.local with your values
# NEXT_PUBLIC_APP_URL=http://localhost:3000

# Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing in Farcaster

1. Deploy to Vercel (see below)
2. Go to [Farcaster Mini App Developer Tools](https://warpcast.com/~/developers/mini-apps)
3. Enter your Vercel URL
4. Preview the app inside the Warpcast client
5. Sign the manifest with your FID custody key for production

### Local Testing with ngrok

```bash
npm run dev
# In another terminal:
ngrok http 3000
```

Use the ngrok HTTPS URL in Warpcast's Mini App developer tools.

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# NEXT_PUBLIC_APP_URL = https://your-app.vercel.app
```

Or push to GitHub and connect the repo to Vercel for automatic deploys.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | Yes | Your deployed app URL |
| `NEXT_PUBLIC_SUPABASE_URL` | No | Supabase project URL (for server persistence) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Supabase service role key |

## Architecture

```
app/                    # Next.js App Router
  page.tsx              # Main game entry
  layout.tsx            # Root layout + Farcaster meta
  embed/page.tsx        # Share preview page
  .well-known/          # Farcaster manifest
  api/                  # API routes (player, upgrades, leaderboard)

components/
  Game/GameCanvas.tsx   # Core game loop + canvas rendering
  UI/                   # TopBar, BottomHUD, BlacksmithModal, etc.

hooks/                  # useFarcasterUser, useJoystick, useSafeArea
lib/game/               # Balance, combat, NPC AI, progression, map
lib/farcaster/          # SDK wrapper
lib/db/                 # Persistence (localStorage, Supabase-ready)
store/                  # Zustand stores (player, game, UI)
```

## How It Works

### Authentication
The app uses `@farcaster/miniapp-sdk` to read the user's Farcaster context (FID, username, PFP) on load. No login screen needed. Outside Farcaster, a dev fallback identity is used.

### Game Loop
A single `requestAnimationFrame` loop handles movement, NPC AI, combat, camera, and rendering. The loop runs in the `GameCanvas` component and reads/writes to Zustand stores.

### Combat
Melee proximity combat with cooldowns. Player attacks in the direction they're facing. NPCs have idle → roam → chase → attack state machine AI. Damage = `ATK - DEF * 0.4` with ±20% variance.

### Persistence
V1 uses `localStorage` keyed by FID. Auto-saves every 5 seconds. API routes are stubbed and ready for Supabase integration — just uncomment the database calls.

### Sharing
The profile panel has a "Share on Farcaster" button that opens Warpcast compose with your stats and an embedded Mini App link.

## Farcaster Manifest

The manifest at `/.well-known/farcaster.json` needs to be signed with your FID's custody key for production. Update the `accountAssociation` fields:

1. Generate the signature using the [Farcaster Mini App docs](https://miniapps.farcaster.xyz/docs/guides/publishing)
2. Replace the placeholder values in `app/.well-known/farcaster.json/route.ts`

## Game Balance

All numbers are in `lib/game/constants.ts`:

| NPC | HP | ATK | Gold | XP |
|---|---|---|---|---|
| Goblin | 40 | 6 | 8 | 15 |
| Orc | 90 | 14 | 20 | 35 |
| Demon | 180 | 24 | 50 | 70 |

| Equipment | Bonus/Level | Max Level |
|---|---|---|
| Sword | +5 ATK | 10 |
| Shield | +4 DEF | 10 |
| Horse | +15 SPD | 10 |

Upgrade cost formula: `30 × (level + 1)^1.4`

## Production Checklist

- [ ] Replace placeholder images with real PNGs (icon 200×200, splash 600×400, OG 1200×630)
- [ ] Sign the Farcaster manifest with your FID custody key
- [ ] Set `NEXT_PUBLIC_APP_URL` to your production domain
- [ ] (Optional) Set up Supabase for server-side persistence
- [ ] (Optional) Convert localStorage saves to Supabase on first server load

## Known Limitations (V1)

- **Single-player only** — No real-time multiplayer; you fight NPCs
- **localStorage persistence** — Data is device-local until Supabase is configured
- **Placeholder images** — SVG placeholders need real PNG assets
- **No sound** — Audio system not implemented yet
- **No minimap** — Planned for V2

## Roadmap

- [ ] **V1.1** — Supabase persistence, server-validated upgrades
- [ ] **V1.2** — Leaderboard with real data, daily quests
- [ ] **V2.0** — Real-time multiplayer via Supabase Realtime (position + combat sync)
- [ ] **V2.1** — PvP duels, kill streaks, bounty system
- [ ] **V3.0** — Guilds/clans, clan wars, territory control
- [ ] **V3.1** — Map expansion, new zones, boss monsters
- [ ] **Future** — Mounts, cosmetics, achievements, seasonal events, Base token integration

## License

MIT
