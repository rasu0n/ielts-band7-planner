import type { Achievement, ProgressState } from "./types";
import { getAllMonths, getAllWeeks } from "./plan-index";

interface RawAch {
  id: string;
  title: string;
  description: string;
  tier: Achievement["tier"];
  icon: string;
  goal: number;
  compute: (ctx: AchContext) => number;
}

interface AchContext {
  tasksDone: number;
  tasksTotal: number;
  daysCompleted: number;
  daysTotal: number;
  weeklyTestsTaken: number;
  weeklyTestsPassed: number;
  monthlyTestsTaken: number;
  monthlyTestsPassed: number;
  weeksCompleted: number;
  weeksTotal: number;
  monthsCompleted: number;
  monthsTotal: number;
  trimestersCompleted: number;
  trimestersTotal: number;
  streak: number;
  notesWritten: number;
  perfectScoreCount: number;
  overallPct: number;
}

const DEFS: RawAch[] = [
  // ===== Bronze =====
  {
    id: "first-step",
    title: "Primer paso",
    description: "Completa tu primera tarea de estudio.",
    tier: "bronze",
    icon: "👟",
    goal: 1,
    compute: (c) => c.tasksDone,
  },
  {
    id: "first-day",
    title: "Día completo",
    description: "Termina todas las tareas de un día.",
    tier: "bronze",
    icon: "✅",
    goal: 1,
    compute: (c) => c.daysCompleted,
  },
  {
    id: "first-note",
    title: "Tomando apuntes",
    description: "Escribe tu primera nota personal.",
    tier: "bronze",
    icon: "📝",
    goal: 1,
    compute: (c) => c.notesWritten,
  },
  {
    id: "first-test",
    title: "Bautismo de fuego",
    description: "Rinde tu primer test (semanal o mensual).",
    tier: "bronze",
    icon: "🎯",
    goal: 1,
    compute: (c) => c.weeklyTestsTaken + c.monthlyTestsTaken,
  },
  {
    id: "first-pass",
    title: "¡Aprobado!",
    description: "Aprueba tu primer test con 70% o más.",
    tier: "bronze",
    icon: "🎉",
    goal: 1,
    compute: (c) => c.weeklyTestsPassed + c.monthlyTestsPassed,
  },
  {
    id: "streak-3",
    title: "Constancia",
    description: "Mantén una racha de 3 días seguidos.",
    tier: "bronze",
    icon: "🔥",
    goal: 3,
    compute: (c) => c.streak,
  },
  // ===== Silver =====
  {
    id: "week-done",
    title: "Semana completada",
    description: "Termina todas las tareas de una semana.",
    tier: "silver",
    icon: "📆",
    goal: 1,
    compute: (c) => c.weeksCompleted,
  },
  {
    id: "streak-7",
    title: "Una semana entera",
    description: "Mantén una racha de 7 días seguidos.",
    tier: "silver",
    icon: "⚡",
    goal: 7,
    compute: (c) => c.streak,
  },
  {
    id: "perfect-score",
    title: "Puntuación perfecta",
    description: "Saca 100% en un test.",
    tier: "silver",
    icon: "💯",
    goal: 1,
    compute: (c) => c.perfectScoreCount,
  },
  {
    id: "tasks-100",
    title: "Centurión",
    description: "Completa 100 tareas en total.",
    tier: "silver",
    icon: "🏛️",
    goal: 100,
    compute: (c) => c.tasksDone,
  },
  {
    id: "weekly-pass-5",
    title: "Racha de tests",
    description: "Aprueba 5 tests semanales.",
    tier: "silver",
    icon: "🏆",
    goal: 5,
    compute: (c) => c.weeklyTestsPassed,
  },
  {
    id: "notes-10",
    title: "Diario de estudio",
    description: "Escribe 10 notas personales.",
    tier: "silver",
    icon: "📔",
    goal: 10,
    compute: (c) => c.notesWritten,
  },
  // ===== Gold =====
  {
    id: "month-done",
    title: "Mes completado",
    description: "Termina todas las tareas de un mes entero.",
    tier: "gold",
    icon: "🌙",
    goal: 1,
    compute: (c) => c.monthsCompleted,
  },
  {
    id: "streak-30",
    title: "Mes de fuego",
    description: "Mantén una racha de 30 días seguidos.",
    tier: "gold",
    icon: "🌋",
    goal: 30,
    compute: (c) => c.streak,
  },
  {
    id: "monthly-pass-3",
    title: "Subiendo de nivel",
    description: "Aprueba 3 pruebas mensuales seguidas.",
    tier: "gold",
    icon: "📈",
    goal: 3,
    compute: (c) => c.monthlyTestsPassed,
  },
  {
    id: "tasks-500",
    title: "Medio millar",
    description: "Completa 500 tareas en total.",
    tier: "gold",
    icon: "⚙️",
    goal: 500,
    compute: (c) => c.tasksDone,
  },
  {
    id: "overall-50",
    title: "Mitad del camino",
    description: "Alcanza 50% de progreso general.",
    tier: "gold",
    icon: "🚀",
    goal: 50,
    compute: (c) => c.overallPct,
  },
  // ===== Platinum =====
  {
    id: "trimester-done",
    title: "Trimestre completado",
    description: "Termina todas las tareas de un trimestre.",
    tier: "platinum",
    icon: "💠",
    goal: 1,
    compute: (c) => c.trimestersCompleted,
  },
  {
    id: "all-weekly",
    title: "Maestro de los tests",
    description: "Aprueba todos los tests semanales.",
    tier: "platinum",
    icon: "👑",
    goal: 48,
    compute: (c) => c.weeklyTestsPassed,
  },
  {
    id: "all-monthly",
    title: "Dominio total",
    description: "Aprueba las 12 pruebas mensuales.",
    tier: "platinum",
    icon: "🌟",
    goal: 12,
    compute: (c) => c.monthlyTestsPassed,
  },
  {
    id: "overall-100",
    title: "¡Band 7 alcanzado!",
    description: "Completa el 100% de la ruta y migra a Canadá.",
    tier: "platinum",
    icon: "🇨🇦",
    goal: 100,
    compute: (c) => c.overallPct,
  },
];

export function computeContext(progress: ProgressState): AchContext {
  const months = getAllMonths();
  const weeks = getAllWeeks();

  const allTasks = months.flatMap((m) =>
    m.weeks.flatMap((w) => w.days.flatMap((d) => d.tasks.filter((t) => t.type !== "rest")))
  );
  const tasksTotal = allTasks.length;
  const tasksDone = allTasks.filter((t) => progress.tasks[t.id]).length;

  const allDays = months.flatMap((m) => m.weeks.flatMap((w) => w.days));
  const realDays = allDays.filter((d) => !d.isHoliday);
  const daysTotal = realDays.length;
  const daysCompleted = realDays.filter((d) => {
    const rt = d.tasks.filter((t) => t.type !== "rest");
    return rt.length > 0 && rt.every((t) => progress.tasks[t.id]);
  }).length;

  // Streak: count the longest run of consecutive completed (non-holiday) days.
  // Holidays are skipped (don't break the streak). Days with no real tasks are skipped too.
  let streak = 0;
  let best = 0;
  for (const d of allDays) {
    if (d.isHoliday) continue;
    const rt = d.tasks.filter((t) => t.type !== "rest");
    if (rt.length === 0) continue;
    if (rt.every((t) => progress.tasks[t.id])) {
      streak++;
      if (streak > best) best = streak;
    } else {
      streak = 0;
    }
  }
  streak = best;

  const weeklyTestsTaken = Object.keys(progress.weeklyTests).length;
  const weeklyTestsPassed = Object.values(progress.weeklyTests).filter(
    (r) => r.score / r.total >= 0.7
  ).length;
  const monthlyTestsTaken = Object.keys(progress.monthlyTests).length;
  const monthlyTestsPassed = Object.values(progress.monthlyTests).filter(
    (r) => r.score / r.total >= 0.7
  ).length;

  const perfectScoreCount = [...Object.values(progress.weeklyTests), ...Object.values(progress.monthlyTests)].filter(
    (r) => r.score === r.total
  ).length;

  // Weeks completed
  let weeksCompleted = 0;
  for (const w of weeks) {
    const wt = w.days.flatMap((d) => d.tasks.filter((t) => t.type !== "rest"));
    if (wt.length > 0 && wt.every((t) => progress.tasks[t.id])) weeksCompleted++;
  }

  // Months completed
  let monthsCompleted = 0;
  const trimestersCompletedArr: boolean[] = [false, false, false, false];
  const trimesterList = getTrimesters();
  for (const t of trimesterList) {
    const tt = t.months.flatMap((m) =>
      m.weeks.flatMap((w) => w.days.flatMap((d) => d.tasks.filter((x) => x.type !== "rest")))
    );
    if (tt.length > 0 && tt.every((x) => progress.tasks[x.id])) {
      monthsCompleted += t.months.length;
      trimestersCompletedArr[t.index] = true;
    }
  }

  const notesWritten = Object.keys(progress.notes).filter((k) => progress.notes[k]?.trim()).length;
  const overallPct = tasksTotal ? Math.round((tasksDone / tasksTotal) * 100) : 0;

  return {
    tasksDone,
    tasksTotal,
    daysCompleted,
    daysTotal,
    weeklyTestsTaken,
    weeklyTestsPassed,
    monthlyTestsTaken,
    monthlyTestsPassed,
    weeksCompleted,
    weeksTotal: weeks.length,
    monthsCompleted,
    monthsTotal: months.length,
    trimestersCompleted: trimestersCompletedArr.filter(Boolean).length,
    trimestersTotal: 4,
    streak,
    notesWritten,
    perfectScoreCount,
    overallPct,
  };
}

// Import here to avoid circular dependency at module top
import { getPlan } from "./plan-index";
function getTrimesters() {
  return getPlan().trimesters;
}

export function computeAchievements(progress: ProgressState): Achievement[] {
  const ctx = computeContext(progress);
  return DEFS.map((d) => {
    const value = d.compute(ctx);
    const unlocked = value >= d.goal;
    return {
      id: d.id,
      title: d.title,
      description: d.description,
      tier: d.tier,
      icon: d.icon,
      goal: d.goal,
      progress: Math.min(value, d.goal),
      unlocked,
    } satisfies Achievement;
  });
}

export const TIER_META: Record<
  Achievement["tier"],
  { label: string; ring: string; bg: string; text: string; grad: string; glow: string }
> = {
  bronze: {
    label: "Bronce",
    ring: "ring-amber-700/30",
    bg: "bg-amber-100 dark:bg-amber-950/40",
    text: "text-amber-800 dark:text-amber-300",
    grad: "from-amber-600 to-orange-700",
    glow: "shadow-amber-500/20",
  },
  silver: {
    label: "Plata",
    ring: "ring-slate-400/40",
    bg: "bg-slate-100 dark:bg-slate-800/40",
    text: "text-slate-700 dark:text-slate-200",
    grad: "from-slate-400 to-slate-600",
    glow: "shadow-slate-400/20",
  },
  gold: {
    label: "Oro",
    ring: "ring-yellow-500/40",
    bg: "bg-yellow-100 dark:bg-yellow-950/40",
    text: "text-yellow-800 dark:text-yellow-300",
    grad: "from-yellow-400 to-amber-500",
    glow: "shadow-yellow-400/30",
  },
  platinum: {
    label: "Platino",
    ring: "ring-violet-500/40",
    bg: "bg-violet-100 dark:bg-violet-950/40",
    text: "text-violet-800 dark:text-violet-300",
    grad: "from-violet-500 to-fuchsia-500",
    glow: "shadow-violet-500/30",
  },
};
