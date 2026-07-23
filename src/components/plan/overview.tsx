"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Compass,
  Flame,
  Globe2,
  GraduationCap,
  LineChart,
  Lock,
  PartyPopper,
  Plane,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart as RLineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  TRIMESTER_ACCENTS,
  getAllMonths,
  getPlan,
} from "@/lib/plan/plan-index";
import {
  TIER_META,
  computeAchievements,
} from "@/lib/plan/achievements";
import type { MonthPlan, ProgressState, TrimesterPlan } from "@/lib/plan/types";
import { AnimatedCounter } from "./animated-counter";
import { CalendarHeatmap } from "./calendar-heatmap";
import { GoalSetter } from "./goal-setter";
import { MilestoneRoadmap } from "./milestone-roadmap";
import { ProgressRing } from "./progress-ring";
import { QuoteWidget } from "./quote-widget";
import { StreakCalendar } from "./streak-calendar";
import { TipsCarousel } from "./tips-carousel";
import { WordOfDay } from "./word-of-day";

interface OverviewProps {
  progress: ProgressState;
  todayDate: string;
  onSelectMonth: (monthId: string) => void;
  onGoToday: () => void;
  onOpenAchievements: () => void;
}

const SKILL_LABELS = ["Reading", "Listening", "Speaking", "Writing", "Vocab", "Grammar"] as const;

export function Overview({ progress, todayDate, onSelectMonth, onGoToday, onOpenAchievements }: OverviewProps) {
  const plan = getPlan();
  const months = getAllMonths();

  // Overall task progress
  const allTasks = months.flatMap((m) =>
    m.weeks.flatMap((w) => w.days.flatMap((d) => d.tasks.filter((t) => t.type !== "rest")))
  );
  const totalTasks = allTasks.length;
  const doneTasks = allTasks.filter((t) => progress.tasks[t.id]).length;
  const overallPct = totalTasks ? doneTasks / totalTasks : 0;

  // Days completed (a day is "completed" if all its real tasks are done)
  const allDays = months.flatMap((m) => m.weeks.flatMap((w) => w.days));
  const realDays = allDays.filter((d) => !d.isHoliday);
  const completedDays = realDays.filter((d) => {
    const rt = d.tasks.filter((t) => t.type !== "rest");
    return rt.length > 0 && rt.every((t) => progress.tasks[t.id]);
  }).length;

  // Tests
  const weeklyResults = Object.values(progress.weeklyTests);
  const monthlyResults = Object.values(progress.monthlyTests);
  const weeklyPassed = weeklyResults.filter((r) => r.score / r.total >= 0.7).length;
  const monthlyPassed = monthlyResults.filter((r) => r.score / r.total >= 0.7).length;

  // Monthly test scores for chart
  const monthlyChart = months.map((m) => {
    const r = progress.monthlyTests[m.monthTest.id];
    return {
      mes: m.name.split(" ")[0].slice(0, 3),
      puntaje: r ? Math.round((r.score / r.total) * 100) : null,
      objetivo: 70,
      nivel: m.number,
    };
  });

  // Skill distribution: count done tasks by skill
  const skillData = SKILL_LABELS.map((s) => {
    const total = allTasks.filter((t) => t.skill === s).length;
    const done = allTasks.filter((t) => t.skill === s && progress.tasks[t.id]).length;
    return {
      skill: s,
      progreso: total ? Math.round((done / total) * 100) : 0,
    };
  });

  // Streak: longest run of consecutive completed (non-holiday) days.
  // Holidays are skipped (don't break the streak).
  let streak = 0;
  let bestStreak = 0;
  for (const d of allDays) {
    if (d.isHoliday) continue;
    const rt = d.tasks.filter((t) => t.type !== "rest");
    if (rt.length > 0 && rt.every((t) => progress.tasks[t.id])) {
      streak++;
      if (streak > bestStreak) bestStreak = streak;
    } else {
      streak = 0;
    }
  }
  void todayDate; // (kept for potential future use)

  // Next upcoming monthly test
  const nextMonthTest = months.find((m) => !progress.monthlyTests[m.monthTest.id]);

  return (
    <div className="space-y-5">
      {/* HERO */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white sm:p-8"
      >
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500 blur-3xl" />
          <div className="absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-emerald-500 blur-3xl" />
          <div className="absolute right-1/3 top-1/2 h-40 w-40 rounded-full bg-rose-500 blur-3xl" />
        </div>
        <div className="relative">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/70">
            <Plane className="h-4 w-4" />
            Ruta de migración a Canadá · 12 meses
          </div>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl">
            De <span className="text-gradient bg-gradient-to-r from-emerald-300 to-teal-300">A2</span> a{" "}
            <span className="text-gradient bg-gradient-to-r from-violet-300 to-fuchsia-300">IELTS Band 7</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white/70">
            Planificación completa por trimestres, meses, semanas y días. Contenidos de la vida diaria en
            Canadá, tests online cada semana y prueba mensual de nivel. Inicio: 22 de julio.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button onClick={onGoToday} className="bg-white text-slate-900 hover:bg-white/90">
              <Compass className="mr-2 h-4 w-4" />
              Ir a hoy
            </Button>
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              {plan.startDate} → {plan.endDate}
            </div>
          </div>

          {/* Big stats */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <HeroStat
              icon={<CheckCircle2 className="h-4 w-4" />}
              value={<AnimatedCounter value={completedDays} />}
              label="días completados"
              sub={`de ${realDays.length}`}
            />
            <HeroStat
              icon={<Target className="h-4 w-4" />}
              value={<AnimatedCounter value={doneTasks} />}
              label="tareas hechas"
              sub={`de ${totalTasks}`}
            />
            <HeroStat
              icon={<Trophy className="h-4 w-4" />}
              value={<AnimatedCounter value={weeklyPassed + monthlyPassed} />}
              label="tests aprobados"
              sub={`de ${weeklyResults.length + monthlyResults.length} rendidos`}
            />
            <HeroStat
              icon={<Flame className="h-4 w-4" />}
              value={<AnimatedCounter value={streak} />}
              label="racha de días"
              sub={streak > 0 ? "¡sigue así!" : "arranca hoy"}
            />
          </div>
        </div>
      </motion.div>

      {/* Achievements strip */}
      <AchievementsStrip progress={progress} onOpen={onOpenAchievements} />

      {/* Quote + Milestone roadmap */}
      <div className="grid gap-4 lg:grid-cols-3">
        <QuoteWidget className="lg:col-span-1" />
        <div className="lg:col-span-2">
          <MilestoneRoadmap progress={progress} />
        </div>
      </div>

      {/* Word of day + Streak calendar */}
      <div className="grid gap-4 lg:grid-cols-3">
        <WordOfDay />
        <div className="lg:col-span-2">
          <StreakCalendar progress={progress} />
        </div>
      </div>

      {/* Goal setter + Tips carousel */}
      <div className="grid gap-4 lg:grid-cols-3">
        <GoalSetter />
        <div className="lg:col-span-2">
          <TipsCarousel />
        </div>
      </div>

      {/* Progress + Ring */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="flex flex-col items-center justify-center p-6 text-center">
          <ProgressRing
            value={overallPct}
            size={140}
            stroke={12}
            gradientFrom="#8b5cf6"
            gradientTo="#ec4899"
          />
          <h3 className="mt-3 text-sm font-semibold">Progreso general</h3>
          <p className="text-xs text-muted-foreground">de toda la ruta de 12 meses</p>
        </Card>

        {/* Monthly scores line chart */}
        <Card className="p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <TrendingUp className="h-4 w-4 text-violet-500" />
                Evolución de pruebas mensuales
              </h3>
              <p className="text-xs text-muted-foreground">
                Objetivo de aprobación: 70% · meta final Band 7
              </p>
            </div>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RLineChart data={monthlyChart} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="mes" tick={{ fontSize: 11 }} className="text-muted-foreground" />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} className="text-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid var(--border)",
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="objetivo"
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                  dot={false}
                  name="Objetivo 70%"
                />
                <Line
                  type="monotone"
                  dataKey="puntaje"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#8b5cf6" }}
                  activeDot={{ r: 6 }}
                  name="Tu puntaje"
                  connectNulls
                />
              </RLineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Skill radar + Trimester timeline */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <LineChart className="h-4 w-4 text-emerald-500" />
            Progreso por habilidad
          </h3>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skillData} outerRadius="75%">
                <PolarGrid className="stroke-muted" />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11 }} />
                <Radar
                  name="Progreso"
                  dataKey="progreso"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.4}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid var(--border)",
                    fontSize: 12,
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <GraduationCap className="h-4 w-4 text-violet-500" />
            Avance por trimestre
          </h3>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trimesterData(plan.trimesters, progress)} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }}
                  cursor={{ fill: "var(--muted)", fillOpacity: 0.3 }}
                />
                <Bar dataKey="progreso" radius={[8, 8, 0, 0]} name="Progreso %">
                  {plan.trimesters.map((t, i) => (
                    <Cell key={i} fill={ACCENT_HEX[t.accent]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Trimester roadmap */}
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 px-1 text-sm font-semibold">
          <Globe2 className="h-4 w-4 text-rose-500" />
          Los 4 trimestres · hoja de ruta
        </h3>
        <div className="grid gap-3 md:grid-cols-2">
          {plan.trimesters.map((t, i) => {
            const accent = TRIMESTER_ACCENTS[t.accent];
            const tTasks = t.months.flatMap((m) =>
              m.weeks.flatMap((w) => w.days.flatMap((d) => d.tasks.filter((x) => x.type !== "rest")))
            );
            const tDone = tTasks.filter((x) => progress.tasks[x.id]).length;
            const tPct = tTasks.length ? Math.round((tDone / tTasks.length) * 100) : 0;
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className={cn("h-full p-5 card-hover", accent.bgSoft, accent.border)}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className={cn("text-xs font-bold uppercase tracking-wider", accent.text)}>
                        {t.name}
                      </div>
                      <h4 className="mt-1 text-base font-bold">{t.title}</h4>
                      <p className="mt-1 text-xs text-muted-foreground">{t.levelRange}</p>
                    </div>
                    <ProgressRing
                      value={tPct / 100}
                      size={52}
                      stroke={6}
                      gradientFrom={ACCENT_HEX_FROM[t.accent]}
                      gradientTo={ACCENT_HEX_TO[t.accent]}
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{t.goal}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {t.months.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => onSelectMonth(m.id)}
                        className="inline-flex items-center gap-1 rounded-lg border bg-background px-2 py-1 text-xs font-medium transition hover:border-foreground/30"
                      >
                        <span className={cn("h-1.5 w-1.5 rounded-full", accent.dot)} />
                        {m.number}. {m.name.split(" ")[0]}
                        <ArrowRight className="h-3 w-3 text-muted-foreground" />
                      </button>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Calendar heatmap */}
      <CalendarHeatmap progress={progress} onSelectDay={() => onGoToday()} />

      {/* Next test + Holidays */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <CalendarClock className="h-4 w-4 text-violet-500" />
            Próximos hitos
          </h3>
          <div className="space-y-2">
            {nextMonthTest ? (
              <button
                onClick={() => onSelectMonth(nextMonthTest.id)}
                className="flex w-full items-center gap-3 rounded-xl border-2 border-dashed border-violet-300 p-3 text-left transition hover:bg-violet-50 dark:border-violet-800 dark:hover:bg-violet-950/20"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
                  <Trophy className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <div className="text-sm font-semibold">
                    Prueba mensual · {nextMonthTest.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Aún no rendida · objetivo {nextMonthTest.levelEnd}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </button>
            ) : (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm dark:border-emerald-900 dark:bg-emerald-950/30">
                ¡Todas las pruebas mensuales completadas! 🎉
              </div>
            )}
            <button
              onClick={onGoToday}
              className="flex w-full items-center gap-3 rounded-xl border p-3 text-left transition hover:bg-muted/50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-slate-600 to-slate-700 text-white">
                <Compass className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <div className="text-sm font-semibold">Estudiar el día de hoy</div>
                <div className="text-xs text-muted-foreground">Continúa tu racha diaria</div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <PartyPopper className="h-4 w-4 text-amber-500" />
            Feriados de Chile · pausas
          </h3>
          <div className="max-h-56 space-y-1.5 overflow-y-auto notion-scroll pr-1">
            {allHolidays(months).map((h) => (
              <div
                key={h.date + h.name}
                className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50/50 px-3 py-1.5 text-xs dark:border-amber-900 dark:bg-amber-950/20"
              >
                <PartyPopper className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                <span className="font-medium">{h.name}</span>
                <span className="ml-auto tabular-nums text-muted-foreground">{formatHoliday(h.date)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

const ACCENT_HEX: Record<string, string> = {
  emerald: "#10b981",
  amber: "#f59e0b",
  rose: "#f43f5e",
  violet: "#8b5cf6",
};
const ACCENT_HEX_FROM: Record<string, string> = {
  emerald: "#10b981",
  amber: "#f59e0b",
  rose: "#f43f5e",
  violet: "#8b5cf6",
};
const ACCENT_HEX_TO: Record<string, string> = {
  emerald: "#14b8a6",
  amber: "#f97316",
  rose: "#ec4899",
  violet: "#ec4899",
};

function trimesterData(
  trimesters: TrimesterPlan[],
  progress: ProgressState
) {
  return trimesters.map((t) => {
    const tasks = t.months.flatMap((m) =>
      m.weeks.flatMap((w) => w.days.flatMap((d) => d.tasks.filter((x) => x.type !== "rest")))
    );
    const done = tasks.filter((x) => progress.tasks[x.id]).length;
    return {
      name: t.name.replace("Trimestre ", "T"),
      progreso: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
    };
  });
}

function allHolidays(months: MonthPlan[]) {
  return months
    .flatMap((m) => m.holidays)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function formatHoliday(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

function HeroStat({
  icon,
  value,
  label,
  sub,
}: {
  icon: React.ReactNode;
  value: React.ReactNode;
  label: string;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur transition hover:bg-white/10">
      <div className="flex items-center gap-1.5 text-violet-300">{icon}</div>
      <div className="mt-1 text-2xl font-black tabular-nums">{value}</div>
      <div className="text-xs font-medium text-white/80">{label}</div>
      <div className="text-[10px] text-white/50">{sub}</div>
    </div>
  );
}

function AchievementsStrip({
  progress,
  onOpen,
}: {
  progress: ProgressState;
  onOpen: () => void;
}) {
  const achievements = computeAchievements(progress);
  const unlocked = achievements.filter((a) => a.unlocked);
  const total = achievements.length;
  const pct = total ? Math.round((unlocked.length / total) * 100) : 0;
  // Show unlocked first, then locked (closest to unlocking)
  const sorted = [...achievements].sort((a, b) => {
    if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
    const ap = a.goal ? a.progress / a.goal : 0;
    const bp = b.goal ? b.progress / b.goal : 0;
    return bp - ap;
  });
  const showcase = sorted.slice(0, 8);

  return (
    <Card className="overflow-hidden p-0">
      <button
        onClick={onOpen}
        className="flex w-full items-center justify-between gap-3 bg-gradient-to-r from-violet-50 to-fuchsia-50 p-4 text-left transition hover:from-violet-100 hover:to-fuchsia-100 dark:from-violet-950/30 dark:to-fuchsia-950/30 dark:hover:from-violet-950/50 dark:hover:to-fuchsia-950/50"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/30">
            <Trophy className="h-6 w-6" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold sm:text-base">Logros</h3>
              <span className="rounded-full bg-violet-600 px-2 py-0.5 text-[10px] font-bold text-white">
                {unlocked.length}/{total}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {pct}% desbloqueado · toca para ver todos
            </p>
          </div>
        </div>
        <ArrowRight className="h-5 w-5 shrink-0 text-violet-500" />
      </button>
      <div className="grid grid-cols-4 gap-2 p-4 sm:grid-cols-8">
        {showcase.map((a) => {
          const meta = TIER_META[a.tier];
          return (
            <div
              key={a.id}
              className={cn(
                "group relative flex aspect-square flex-col items-center justify-center rounded-xl border text-center transition",
                a.unlocked
                  ? cn("border-transparent ring-2", meta.bg, meta.ring)
                  : "border-dashed border-border bg-muted/30"
              )}
              title={`${a.title} — ${a.description}`}
            >
              <span
                className={cn(
                  "text-2xl",
                  a.unlocked ? "" : "opacity-30 grayscale"
                )}
              >
                {a.unlocked ? a.icon : "🔒"}
              </span>
              <span className="mt-0.5 line-clamp-1 px-1 text-[8px] font-medium text-muted-foreground">
                {a.title}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
