import { NextResponse } from "next/server";
import type { HabitLog } from "@/lib/models";
import { computeStreak } from "@/lib/streaks";

export async function POST(request: Request) {
  const payload = (await request.json()) as { logs: HabitLog[] };
  const streak = computeStreak(payload.logs);
  return NextResponse.json({ streak });
}
