import type { Habit, Notification } from "./models";

export function buildNudge(habit: Habit, when: Date): Notification {
  return {
    id: `notif-${habit.id}-${when.toISOString()}`,
    userId: habit.userId,
    habitId: habit.id,
    type: "nudge",
    scheduledFor: when.toISOString(),
    payload: {
      title: `Hora de ${habit.name}`,
      body: "Micro paso ahora = racha segura."
    }
  };
}
