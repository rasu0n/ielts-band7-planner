import { generatePlan } from "./curriculum";
import type { DayPlan, MonthPlan, PlanData, Question, WeekPlan } from "./types";

let _plan: PlanData | null = null;
let _qMap: Map<string, Question> | null = null;

export function getPlan(): PlanData {
  if (!_plan) _plan = generatePlan();
  return _plan;
}

export function getQuestionMap(): Map<string, Question> {
  if (!_qMap) {
    const plan = getPlan();
    _qMap = new Map(plan.questions.map((q) => [q.id, q]));
  }
  return _qMap;
}

export function getQuestion(id: string): Question | undefined {
  return getQuestionMap().get(id);
}

export function getAllMonths(): MonthPlan[] {
  return getPlan().trimesters.flatMap((t) => t.months);
}

export function getAllWeeks(): WeekPlan[] {
  return getAllMonths().flatMap((m) => m.weeks);
}

export function getAllDays(): DayPlan[] {
  return getAllWeeks().flatMap((w) => w.days);
}

export function totalTaskCount(): number {
  let n = 0;
  for (const d of getAllDays()) for (const t of d.tasks) if (t.type !== "rest") n++;
  return n;
}

// "Hoy" dentro del plan: para un plan de estudio secuencial, el día actual es
// el primer día (no feriado) con tareas aún sin completar. Así "Ir a hoy" lleva
// al usuario a retomar donde lo dejó. Si todo está completo, el último día.
export function findCurrentStudyDate(
  doneMap: Record<string, boolean>
): string {
  const days = getAllDays();
  for (const d of days) {
    if (d.isHoliday) continue;
    const real = d.tasks.filter((t) => t.type !== "rest");
    if (real.length === 0) continue;
    const allDone = real.every((t) => doneMap[t.id]);
    if (!allDone) return d.date;
  }
  // Todo completo → último día
  return days[days.length - 1]?.date ?? days[0]?.date ?? "";
}

export const TRIMESTER_ACCENTS: Record<
  string,
  {
    text: string;
    bg: string;
    bgSoft: string;
    border: string;
    ring: string;
    dot: string;
    grad: string;
  }
> = {
  emerald: {
    text: "text-emerald-700 dark:text-emerald-300",
    bg: "bg-emerald-600",
    bgSoft: "bg-emerald-50 dark:bg-emerald-950/40",
    border: "border-emerald-200 dark:border-emerald-900",
    ring: "ring-emerald-500/30",
    dot: "bg-emerald-500",
    grad: "from-emerald-500 to-teal-500",
  },
  amber: {
    text: "text-amber-700 dark:text-amber-300",
    bg: "bg-amber-500",
    bgSoft: "bg-amber-50 dark:bg-amber-950/40",
    border: "border-amber-200 dark:border-amber-900",
    ring: "ring-amber-500/30",
    dot: "bg-amber-500",
    grad: "from-amber-500 to-orange-500",
  },
  rose: {
    text: "text-rose-700 dark:text-rose-300",
    bg: "bg-rose-600",
    bgSoft: "bg-rose-50 dark:bg-rose-950/40",
    border: "border-rose-200 dark:border-rose-900",
    ring: "ring-rose-500/30",
    dot: "bg-rose-500",
    grad: "from-rose-500 to-pink-500",
  },
  violet: {
    text: "text-violet-700 dark:text-violet-300",
    bg: "bg-violet-600",
    bgSoft: "bg-violet-50 dark:bg-violet-950/40",
    border: "border-violet-200 dark:border-violet-900",
    ring: "ring-violet-500/30",
    dot: "bg-violet-500",
    grad: "from-violet-500 to-fuchsia-500",
  },
};
