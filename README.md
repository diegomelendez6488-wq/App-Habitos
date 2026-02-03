# RITMO — Tu mejor versión. Cada día.

## Stack (decisión y justificación)
- **Frontend**: **Next.js (React) + App Router** — PWA mobile-first, routing sencillo y rendimiento optimizado, ideal para iterar rápido sin perder calidad UX.  
- **UI**: **Componentes propios + CSS moderno** — control total de identidad visual, micro-interacciones y optimización de performance.  
- **Backend**: **API Routes en Next.js** — permite empezar rápido con un monolito sólido y migrar a microservicios sin rehacer lógica.  
- **DB**: **PostgreSQL (relacional)** — modelo rico de hábitos, logs y experimentos con queries analíticas.  
- **Auth**: **Email + OAuth** — entrada suave y escalable a social login.  
- **Notificaciones**: **Web Push + móvil** — triggers contextuales y reenganche ético.  
- **Estado**: **Offline-first** con queue local + sincronización.  
- **Deploy**: **Vercel** (frontend + API) y DB en Neon/Supabase.

## Arquitectura explicada
RITMO usa un monolito modular: UI, lógica de hábitos y API conviven en Next.js para velocidad de desarrollo. La lógica de hábitos, rachas y notificaciones vive en módulos aislados para migrar a servicios dedicados si escala. Offline-first mantiene una cola local que sincroniza cuando hay conectividad.  

## Estructura de carpetas
```
src/
  app/
    api/               # endpoints clave (hábitos, rachas, notificaciones, sync)
    globals.css        # estilos base
    layout.tsx         # layout y service worker
    manifest.ts        # PWA metadata
    page.tsx           # pantalla HOY
  components/
    HabitStack.tsx     # cards apiladas + feedback
    ServiceWorker.tsx  # registro PWA
  lib/
    models.ts          # entidades de datos
    streaks.ts         # lógica de rachas
    notifications.ts   # construcción de nudges
    offlineQueue.ts    # cola offline-first
public/
  sw.js                # service worker
```

## Código frontend clave
- `src/app/page.tsx`: layout de la pantalla **HOY** con stack de hábitos, micro-misiones y CTA flotante.  
- `src/components/HabitStack.tsx`: cards con feedback y cambios de estado rápidos (simulación de swipe).  

## Código backend clave
- `src/app/api/habits/route.ts`: CRUD mínimo de hábitos.  
- `src/app/api/streaks/route.ts`: cálculo de rachas desde logs.  
- `src/app/api/notifications/route.ts`: generación de nudges.  
- `src/app/api/sync/route.ts`: recepción de logs offline.  

## Ejemplo de animaciones
El stack de hábitos usa transformaciones y transiciones con easing tipo spring:  
`globals.css` define la transición en `.habit-card` y las escalas para cartas inactivas.

## Lógica de hábitos y rachas
`src/lib/streaks.ts` calcula rachas con tolerancia horaria (0.8–1.2 días) para mantener consistencia UX sin castigar al usuario.

## Sistema de notificaciones
`src/lib/notifications.ts` construye un “nudge” contextual, ideal para triggers éticos y personalizados.

## Modelo de datos
- **Users**: perfil, zona horaria, identidad.  
- **Habits**: tipo, objetivo, color, icono, dificultad, schedule.  
- **HabitLogs**: check-ins con notas y origen offline/online.  
- **Streaks**: rachas actuales/longest + protección temporal.  
- **Rewards**: medallas y recompensas de temporada.  
- **Notifications**: nudges planificados y entregados.  
- **Experiments**: feature flags / A/B tests.  

## Cómo ejecutar el proyecto
1. Instala dependencias: `npm install`
2. Ejecuta en local: `npm run dev`
3. Abre: `http://localhost:3000`
