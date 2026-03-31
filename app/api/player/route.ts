import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const Schema = z.object({
  fid: z.number().int().positive(),
  gold: z.number().int().min(0),
  level: z.number().int().min(1),
  xp: z.number().int().min(0),
  swordLevel: z.number().int().min(0).max(10),
  shieldLevel: z.number().int().min(0).max(10),
  horseLevel: z.number().int().min(0).max(10),
});

export async function POST(req: NextRequest) {
  try {
    const data = Schema.parse(await req.json());
    return NextResponse.json({ ok: true, saved: data });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid data" }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  const fid = req.nextUrl.searchParams.get("fid");
  if (!fid) return NextResponse.json({ ok: false, error: "Missing fid" }, { status: 400 });
  return NextResponse.json({ ok: true, data: null });
}
