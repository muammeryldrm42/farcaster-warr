import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { upgradeCost, MAX_EQUIP_LV } from "@/lib/game/constants";

const Schema = z.object({
  fid: z.number().int().positive(),
  item: z.enum(["sword", "shield", "horse"]),
  currentLevel: z.number().int().min(0).max(MAX_EQUIP_LV - 1),
  gold: z.number().int().min(0),
});

export async function POST(req: NextRequest) {
  try {
    const data = Schema.parse(await req.json());
    const cost = upgradeCost(data.currentLevel);
    if (data.gold < cost) return NextResponse.json({ ok: false, error: "Not enough gold" }, { status: 400 });
    return NextResponse.json({ ok: true, newLevel: data.currentLevel + 1, goldSpent: cost });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid data" }, { status: 400 });
  }
}
