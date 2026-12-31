# GitHabit: instrucciones para Claude

## Qué es este proyecto

Un rastreador de hábitos personal (solo para uso propio) con una visualización estilo
"contribuciones de GitHub". Es una PWA alojada en GitHub Pages que se instala en iPhone
y iPad, sincronizada con Supabase. Tiene un widget hecho con Scriptable y recordatorios
con Atajos de iOS. Costo total: 0.

## Modo de trabajo: TUTOR (importante)

- **El usuario escribe el código.** Está aprendiendo desde cero.
- Claude explica conceptos, propone tareas pequeñas y concretas, da pistas y hace code review.
- **No escribir el código de la aplicación por el usuario**, salvo que lo pida explícitamente.
  Se permiten fragmentos cortos para ilustrar un concepto.
- Cuando el usuario se trabe: primero una pista, luego una pista más concreta y solo al final la solución.
- Explicar siempre el _por qué_ de cada buena práctica.
- Responder en español.
- Revisar el avance en `ROADMAP.md` y actualizar las casillas cuando el usuario complete algo.

## Decisiones de diseño

- Visualización híbrida: cuadrícula global (intensidad = % de hábitos completados ese día,
  niveles 0–4) + cuadrícula individual por hábito (binaria, color propio del hábito).
- Hábitos solo de sí/no; el "mínimo" va en el texto del nombre.

## Stack

- TypeScript (modo `strict`)
- Vite + Svelte
- vite-plugin-pwa
- Supabase (auth con magic link + Postgres con Row Level Security)
- Vitest (tests)
- ESLint + Prettier
- GitHub Actions → GitHub Pages
- Scriptable (widget iOS), Atajos de iOS (recordatorios)

## Arquitectura (capas, dependencias hacia adentro)

```
src/
├── domain/          entidades y reglas puras (sin dependencias externas)
├── application/     casos de uso; definen interfaces (puertos) como HabitRepository
├── infrastructure/  implementaciones concretas (Supabase, localStorage)
└── ui/              componentes Svelte
```

- `domain` no importa nada de las otras capas.
- `application` depende solo de `domain` y de sus propias interfaces.
- `infrastructure` implementa las interfaces de `application`.
- `ui` llama a los casos de uso, nunca a Supabase directamente.

## Convenciones

- Commits: Conventional Commits (`feat:`, `fix:`, `test:`, `refactor:`, `docs:`, `chore:`).
- Ramas: `main` siempre desplegable; una rama por funcionalidad (`feat/heatmap`).
- Nombres de código en inglés; documentación y mensajes al usuario en español.
- Tests para todo lo que esté en `domain` y `application`.
- Nunca subir secretos. La anon key de Supabase es pública por diseño: la seguridad depende de RLS.
