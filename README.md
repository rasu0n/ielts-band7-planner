# IELTS Band 7 · Ruta 12 meses (A2 → Band 7)

Aplicación web tipo Notion para planificar el estudio de inglés con el objetivo de alcanzar **IELTS General Band 7** en 12 meses y migrar a Canadá.

## ✨ Características

- **Plan completo de 12 meses**: 4 trimestres, 48 semanas, 336 días con tareas concretas
- **Contenidos de vida en Canadá**: aeropuerto/CBSA, vivienda, trabajo, salud, transporte, ciudadanía
- **Feriados de Chile** integrados como pausas regenerativas
- **Tests online**: test semanal (10 preguntas) + prueba mensual (25 preguntas) con feedback
- **Gamificación**: 21 logros, confetti, racha diaria, milestones A2→B7
- **Herramientas de estudio**:
  - 📝 Flashcards Leitner (96 tarjetas de vocabulario)
  - ⏱️ Pomodoro con tracking de sesiones
  - 🎧 Listening con Web Speech API (TTS + dictado por voz)
  - ✍️ Writing practice con prompts cronometrados y checklist
  - 📖 Grammar cheat sheet (32 reglas con buscador)
- **Analytics**: gráficos de progreso por habilidad, tiempo de estudio, historial de tests
- **Diagnóstico inicial** que ubica al usuario en el mes correcto del plan
- **Command palette** (⌘K) y atajos de teclado completos
- **Selector de idioma** español/inglés
- **PDF por clase** descargable
- **30 recursos IELTS** reales (videos, artículos, herramientas)
- **Exportar/Importar** progreso en JSON
- **Modo claro/oscuro**
- **Diseño responsive** (mobile-first)

## 🛠️ Stack

- **Next.js 16** con App Router
- **TypeScript 5**
- **Tailwind CSS 4** + **shadcn/ui**
- **Framer Motion** (animaciones)
- **Recharts** (gráficos)
- **next-themes** (dark mode)
- **cmdk** (command palette)
- **sonner** (toasts)
- **Web Speech API** (TTS + speech recognition)

## 🚀 Desarrollo

```bash
bun install
bun run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

## 📦 Build

```bash
bun run build
```

## ☁️ Deploy en Vercel

1. Sube este repo a GitHub
2. Conecta el repo en [vercel.com](https://vercel.com)
3. Vercel detecta Next.js automáticamente → Deploy

## ⌨️ Atajos de teclado

| Tecla | Acción |
|-------|--------|
| `⌘K` / `Ctrl+K` | Buscar / Command palette |
| `?` | Ayuda de atajos |
| `P` | Pomodoro |
| `F` | Flashcards |
| `L` | Listening |
| `W` | Writing |
| `D` | Test diagnóstico |
| `A` | Logros |
| `G` + `T` | Ir a hoy |
| `G` + `O` | Ir al resumen |
| `G` + `S` | Ir a estadísticas |

## 📊 Estructura del plan

| Trimestre | Nivel | Meses |
|-----------|-------|-------|
| T1 Cimientos | A2 → B1 | Julio, Agosto, Septiembre |
| T2 Expansión | B1 → B1+ | Octubre, Noviembre, Diciembre |
| T3 Complejidad | B1+ → B2 | Enero, Febrero, Marzo |
| T4 Maestría | B2 → Band 7 | Abril, Mayo, Junio-Julio |

## 📁 Estructura del proyecto

```
src/
├── app/                    # Layout y página principal
├── components/
│   ├── plan/              # Componentes de la app
│   └── ui/                # Componentes shadcn/ui
└── lib/
    └── plan/              # Lógica: currículo, tests, storage, i18n
        ├── curriculum.ts  # Generador del plan 12 meses
        ├── questions.ts   # Banco de 170 preguntas
        ├── achievements.ts # Motor de logros
        ├── vocab.ts       # 96 flashcards
        ├── resources.ts   # 30 recursos IELTS
        ├── i18n.tsx       # Contexto bilingüe
        └── pdf-generator.ts # PDF por clase
```

## 📝 Licencia

Uso personal.
