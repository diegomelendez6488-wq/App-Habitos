"use client";

import { useMemo, useState } from "react";

type HabitCard = {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: string;
  points: number;
  streak: string;
};

const habits: HabitCard[] = [
  {
    id: "agua",
    title: "Hidratación consciente",
    description: "600ml antes de las 10:30",
    color: "#2ee6a6",
    icon: "💧",
    points: 24,
    streak: "Racha 6"
  },
  {
    id: "movimiento",
    title: "Movimiento rápido",
    description: "12 min. movilidad + core",
    color: "#ffb648",
    icon: "⚡",
    points: 32,
    streak: "Racha 9"
  },
  {
    id: "focus",
    title: "Focus profundo",
    description: "45 min sin notificaciones",
    color: "#7c5cff",
    icon: "🎧",
    points: 42,
    streak: "Racha 4"
  }
];

export function HabitStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeHabit = habits[activeIndex];

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % habits.length);
  };

  const feedback = useMemo(() => {
    return [
      "Buen ritmo. Sigue.",
      "Micro victoria registrada.",
      "Racha protegida.",
      "Recompensa sorpresa desbloqueada."
    ];
  }, []);

  return (
    <div className="card-stack" aria-live="polite">
      {habits.map((habit, index) => {
        const isActive = index === activeIndex;
        return (
          <article
            key={habit.id}
            className="habit-card"
            data-active={isActive}
            style={{
              transform: isActive ? "translateX(0)" : "scale(0.94) translateY(18px)"
            }}
          >
            <div className="meta">
              <div className="icon" style={{ background: `${habit.color}22`, color: habit.color }}>
                {habit.icon}
              </div>
              <div>
                <h2>{habit.title}</h2>
                <p>{habit.description}</p>
              </div>
            </div>
            <div className="actions">
              <span className="chip">{habit.points} pts</span>
              <span className="chip">{habit.streak}</span>
              <span className="chip">{feedback[index % feedback.length]}</span>
            </div>
            <div className="actions">
              <button className="chip" onClick={next}>
                Swipe ➜ Completar
              </button>
              <button className="chip" onClick={next}>
                Swipe ⇦ Posponer
              </button>
            </div>
          </article>
        );
      })}
      <div aria-hidden="true" className="habit-card" data-active="false" />
      {activeHabit ? null : null}
    </div>
  );
}
