import { NextResponse } from "next/server";
import type { Habit } from "@/lib/models";

const habits: Habit[] = [
  {
    id: "agua",
    userId: "demo",
    name: "Hidratación consciente",
    type: "count",
    target: 600,
    unit: "ml",
    color: "#2ee6a6",
    icon: "💧",
    schedule: { days: [1, 2, 3, 4, 5, 6, 0], preferredTime: "09:00" },
    difficulty: "standard"
  }
];

export async function GET() {
  return NextResponse.json({ habits });
}

export async function POST(request: Request) {
  const payload = (await request.json()) as Habit;
  habits.push(payload);
  return NextResponse.json({ ok: true });
}
