import { NextResponse } from "next/server";
import type { Habit } from "@/lib/models";
import { buildNudge } from "@/lib/notifications";

export async function POST(request: Request) {
  const payload = (await request.json()) as { habit: Habit; when: string };
  const notification = buildNudge(payload.habit, new Date(payload.when));
  return NextResponse.json({ notification });
}
