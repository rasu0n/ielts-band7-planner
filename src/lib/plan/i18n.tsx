"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "es" | "en";

interface I18nContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: "es",
  setLang: () => {},
  t: (k) => k,
});

const LANG_KEY = "ielts-band7-lang";

const TRANSLATIONS: Record<string, { es: string; en: string }> = {
  // App general
  "app.title": { es: "IELTS Band 7 · Ruta 12 meses", en: "IELTS Band 7 · 12-month Path" },
  "app.subtitle": { es: "Ruta 12 meses · A2 → B7", en: "12-month path · A2 → B7" },
  "app.heroTitle": { es: "De A2 a IELTS Band 7", en: "From A2 to IELTS Band 7" },
  "app.heroDesc": {
    es: "Planificación completa por trimestres, meses, semanas y días. Contenidos de la vida diaria en Canadá, tests online cada semana y prueba mensual de nivel. Inicio: 22 de julio.",
    en: "Complete plan by trimesters, months, weeks and days. Canadian daily life content, weekly online tests and monthly level test. Start: July 22nd.",
  },
  // Nav
  "nav.overview": { es: "Resumen general", en: "Overview" },
  "nav.today": { es: "Hoy", en: "Today" },
  "nav.month": { es: "Mes", en: "Month" },
  "nav.stats": { es: "Estadísticas", en: "Statistics" },
  "nav.grammar": { es: "Gramática", en: "Grammar" },
  "nav.search": { es: "Buscar", en: "Search" },
  "nav.level": { es: "Nivel", en: "Level" },
  "nav.focus": { es: "Foco", en: "Focus" },
  "nav.cards": { es: "Cards", en: "Cards" },
  "nav.listen": { es: "Listen", en: "Listen" },
  "nav.shortcuts": { es: "Atajos de teclado", en: "Keyboard shortcuts" },
  // Sidebar
  "sidebar.studyPlan": { es: "Plan de estudio", en: "Study plan" },
  "sidebar.trimester": { es: "Trimestre", en: "Trimester" },
  "sidebar.overallProgress": { es: "Progreso general", en: "Overall progress" },
  "sidebar.export": { es: "Exportar", en: "Export" },
  "sidebar.import": { es: "Importar", en: "Import" },
  "sidebar.darkMode": { es: "Modo claro", en: "Light mode" },
  "sidebar.lightMode": { es: "Modo oscuro", en: "Dark mode" },
  "sidebar.reset": { es: "Reiniciar progreso", en: "Reset progress" },
  "sidebar.achievements": { es: "Logros", en: "Achievements" },
  // Tasks
  "task.markDone": { es: "Marcar como hecho", en: "Mark as done" },
  "task.addCustom": { es: "Añadir tarea personalizada", en: "Add custom task" },
  "task.add": { es: "Añadir", en: "Add" },
  "task.cancel": { es: "Cancelar", en: "Cancel" },
  "task.title": { es: "Título", en: "Title" },
  "task.duration": { es: "Duración:", en: "Duration:" },
  "task.resources": { es: "Recursos para esta clase", en: "Resources for this class" },
  "task.showResources": { es: "Ver recursos", en: "Show resources" },
  "task.hideResources": { es: "Ocultar recursos", en: "Hide resources" },
  "task.downloadPdf": { es: "Descargar PDF", en: "Download PDF" },
  // Day
  "day.tasks": { es: "tareas", en: "tasks" },
  "day.addNote": { es: "Añadir nota personal", en: "Add personal note" },
  "day.myNote": { es: "MI NOTA", en: "MY NOTE" },
  "day.note": { es: "Nota", en: "Note" },
  "day.save": { es: "Guardar", en: "Save" },
  "day.holiday": { es: "Feriado en Chile", en: "Chilean holiday" },
  // Test
  "test.weekly": { es: "Test Semanal", en: "Weekly Test" },
  "test.monthly": { es: "Prueba Mensual", en: "Monthly Test" },
  "test.start": { es: "Comenzar test", en: "Start test" },
  "test.confirm": { es: "Confirmar respuesta", en: "Confirm answer" },
  "test.next": { es: "Siguiente", en: "Next" },
  "test.results": { es: "Ver resultados", en: "See results" },
  "test.correct": { es: "¡Correcto!", en: "Correct!" },
  "test.retry": { es: "Repasar y reintentar", en: "Review and retry" },
  "test.repeat": { es: "Repetir", en: "Repeat" },
  "test.close": { es: "Cerrar", en: "Close" },
  "test.question": { es: "Pregunta", en: "Question" },
  "test.of": { es: "de", en: "of" },
  // Streak
  "streak.title": { es: "racha", en: "streak" },
  "streak.daysCompleted": { es: "días completados en total", en: "total days completed" },
  // Common
  "common.minutes": { es: "min", en: "min" },
  "common.language": { es: "Idioma", en: "Language" },
};

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const saved = typeof window !== "undefined"
      ? (window.localStorage.getItem(LANG_KEY) as Lang | null)
      : null;
    if (saved === "es" || saved === "en") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLangState(saved);
    }
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(LANG_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const t = useCallback(
    (key: string) => {
      const entry = TRANSLATIONS[key];
      if (!entry) return key;
      return entry[lang] || entry.es || key;
    },
    [lang]
  );

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
