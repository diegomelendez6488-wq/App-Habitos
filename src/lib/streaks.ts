import type { HabitLog, Streak } from "./models";

const ONE_DAY = 1000 * 60 * 60 * 24;

export function computeStreak(logs: HabitLog[]): Streak {
  const ordered = [...logs].sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
  let current = 0;
  let longest = 0;
  let lastDate: number | null = null;

  for (const log of ordered) {
    const logDate = Date.parse(new Date(log.completedAt).toDateString());
    if (lastDate === null) {
      current = 1;
      longest = 1;
      lastDate = logDate;
      continue;
    }

    const diff = lastDate - logDate;
    if (diff <= ONE_DAY * 1.2 && diff >= ONE_DAY * 0.8) {
      current += 1;
      longest = Math.max(longest, current);
      lastDate = logDate;
      continue;
    }

    if (diff < ONE_DAY * 0.8) {
      continue;
    }

    break;
  }

  return {
    id: `streak-${logs[0]?.habitId ?? "unknown"}`,
    habitId: logs[0]?.habitId ?? "unknown",
    current,
    longest,
    lastCompletedAt: ordered[0]?.completedAt ?? null,
    protectedUntil: null
  };
}
