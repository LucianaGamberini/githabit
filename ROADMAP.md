# GitHabit: hoja de ruta

Marca cada casilla con `[x]` cuando la completes.

## Decisiones de diseño

- [x] Tipo de visualización: **híbrido**. Cuadrícula global (color según el % de hábitos
      completados en el día) en la pantalla principal y en el widget; cuadrícula individual
      por hábito, con su propio color, al tocarlo.
- [x] Tipo de hábito: **solo sí/no**. El mínimo se describe en el nombre del hábito
      (ej. "Leer 10 páginas").

## Fase 0: Herramientas

- [x] Instalar Node.js (LTS) y verificar con `node -v`
- [x] Verificar Git (`git --version`) y configurar nombre y correo
- [x] Instalar VS Code y las extensiones Svelte, ESLint y Prettier
- [x] Crear una cuenta en GitHub y el repositorio `githabit`
- [x] Primer commit con `README.md`, `CLAUDE.md` y `ROADMAP.md`

## Fase 1: Dominio (lógica pura + tests)

- [x] Crear el proyecto con Vite + Svelte + TypeScript
- [x] Configurar ESLint, Prettier y Vitest
- [x] Modelar `Habit` y `CheckIn`
- [x] Función que calcula la intensidad (nivel de color 0–4) de un día
- [x] Función que genera la cuadrícula de las últimas N semanas
- [x] Tests de todo lo anterior

## Fase 2: UI local

- [x] Definir la interfaz `HabitRepository` (capa application)
- [ ] Implementación con `localStorage` (capa infrastructure)
- [ ] Casos de uso: crear hábito, marcar o desmarcar, obtener la cuadrícula
- [ ] Pantalla: lista de hábitos de hoy
- [ ] Componente: cuadrícula estilo GitHub

## Fase 3: Deploy

- [ ] Workflow de GitHub Actions: lint + tests + build
- [ ] Publicación automática en GitHub Pages

## Fase 4: PWA

- [ ] Manifest e íconos
- [ ] Service worker (funciona offline)
- [ ] Instalar en el iPhone y el iPad ("Agregar a inicio")

## Fase 5: Supabase y sincronización

- [ ] Crear el proyecto y las tablas en Supabase
- [ ] Reglas RLS (solo tú puedes ver tus datos)
- [ ] Login con magic link
- [ ] `SupabaseHabitRepository` que reemplaza al de localStorage

## Fase 6: Personalización

- [ ] Elegir la paleta de colores de la cuadrícula
- [ ] Frecuencia por días específicos (ej. "Gimnasio" solo lunes y miércoles); los días
      que no tocan no cuentan como "no cumplido"
- [ ] Vista del año completo (1 de enero a 31 de diciembre); los días fuera del año y los
      días futuros se muestran del color del fondo

## Fase 7: Recordatorios

- [ ] Automatización diaria en Atajos de iOS que abre la app

## Fase 8: Widget

- [ ] Script de Scriptable que lee tus datos y dibuja la cuadrícula
