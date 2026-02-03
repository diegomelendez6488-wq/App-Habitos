import { NextResponse } from "next/server";
import type { HabitLog } from "@/lib/models";

export async function POST(request: Request) {
  const payload = (await request.json()) as { logs: HabitLog[] };
  return NextResponse.json({
    synced: payload.logs.length,
    acceptedAt: new Date().toISOString()
  });
}
