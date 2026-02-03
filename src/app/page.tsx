import { HabitStack } from "@/components/HabitStack";

const missions = [
  { title: "Completa 1 hábito", reward: "+15 pts" },
  { title: "Añade una nota corta", reward: "+10 pts" },
  { title: "Protege tu racha", reward: "Seguro 1/1" }
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <div>
          <p style={{ color: "var(--muted)", fontSize: 14 }}>Hoy, miércoles</p>
          <h1>Ritmo diario</h1>
        </div>
        <div className="streak">🔥 12 días</div>
      </header>

      <section aria-label="Hábitos destacados">
        <HabitStack />
      </section>

      <section className="micro-missions" aria-label="Micro misiones">
        {missions.map((mission) => (
          <div key={mission.title} className="micro-mission">
            <div>
              <strong>{mission.title}</strong>
              <span> · Hoy</span>
            </div>
            <span>{mission.reward}</span>
          </div>
        ))}
      </section>

      <section className="insights" aria-label="Insights inteligentes">
        <h3>Tu ritmo ideal</h3>
        <p>Los hábitos completados antes de las 09:20 tienen +28% adherencia.</p>
        <p>Hoy conviene dividir “Focus profundo” en 2 bloques de 20 min.</p>
      </section>

      <section className="insights" aria-label="Retos de temporada">
        <h3>Reto 7 días — Reset Dopamina</h3>
        <p>Vas 4/7. Recompensa rara si completas 3 días seguidos.</p>
      </section>

      <button className="fab" aria-label="Check rápido">
        ✓
      </button>

      <nav className="bottom-tabs" aria-label="Navegación principal">
        <button className="active">
          <span>●</span>
          Hoy
        </button>
        <button>
          <span>◎</span>
          Rituales
        </button>
        <button>
          <span>◉</span>
          Progreso
        </button>
        <button>
          <span>◆</span>
          Retos
        </button>
        <button>
          <span>☺</span>
          Perfil
        </button>
      </nav>
    </main>
  );
}
