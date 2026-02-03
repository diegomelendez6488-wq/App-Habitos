export type User = {
  id: string;
  email: string;
  displayName: string;
  timezone: string;
  createdAt: string;
};

export type Habit = {
  id: string;
  userId: string;
  name: string;
  type: "boolean" | "count" | "duration" | "chain";
  target?: number;
  unit?: "ml" | "reps" | "mins";
  color: string;
  icon: string;
  schedule: {
    days: number[];
    preferredTime: string;
  };
  difficulty: "micro" | "standard" | "stretch";
};

export type HabitLog = {
  id: string;
  habitId: string;
  userId: string;
  completedAt: string;
  value?: number;
  note?: string;
  source: "online" | "offline";
};

export type Streak = {
  id: string;
  habitId: string;
  current: number;
  longest: number;
  lastCompletedAt: string | null;
  protectedUntil?: string | null;
};

export type Reward = {
  id: string;
  userId: string;
  season: string;
  title: string;
  rarity: "common" | "rare" | "legendary";
  earnedAt: string;
};

export type Notification = {
  id: string;
  userId: string;
  habitId?: string;
  type: "nudge" | "streak-save" | "challenge";
  scheduledFor: string;
  deliveredAt?: string;
  payload: Record<string, string>;
};

export type Experiment = {
  id: string;
  key: string;
  variant: "control" | "treatment";
  startedAt: string;
};
