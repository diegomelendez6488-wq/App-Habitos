import type { HabitLog } from "./models";

const STORAGE_KEY = "ritmo-offline-logs";

export function enqueueOfflineLog(log: HabitLog) {
  if (typeof window === "undefined") return;
  const existing = getOfflineLogs();
  existing.push(log);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
}

export function getOfflineLogs(): HabitLog[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as HabitLog[];
  } catch {
    return [];
  }
}

export function clearOfflineLogs() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
