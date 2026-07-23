"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  Clock,
  Flame,
  GraduationCap,
  Layers,
  Target,
  Timer,
  TrendingUp,
  Trophy,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { computeContext } from "@/lib/plan/achievements";
import { getAllMonths } from "@/lib/plan/plan-index";
import { VOCAB_BANK } from "@/lib/plan/vocab";
import type { FlashcardState, ProgressState, StudySession } from "@/lib/plan/types";

interface StatisticsViewProps {
  progress: ProgressState;
  sessions: StudySession[];
  flashState: FlashcardState;
}

const SKILL_COLORS: Record<string, string> = {
  Reading: "#0ea5e9",
  Listening: "#06b6d4",
  Speaking: "#f97316",
  Writing: "#d946ef",
  Vocabulary: "#14b8a6",
  Grammar: "#6366f1",
  Culture: "#ef4444",
  Mock: "#10b981",
};

export function StatisticsView({
  progress,
  sessions,
  flashState,
}: StatisticsViewProps) {
  const months = getAllMonths();
  const ctx = computeContext(progress);

  // Skill distribution (done tasks)
  const allTasks = months.flatMap((m) =>
    m.weeks.flatMap((w) => w.days.flatMap((d) => d.tasks.filter((t) => t.type !== "rest")))
  );
  const skillData = (() => {
    const map = new Map<string, { done: number; total: number }>();
    for (const t of allTasks) {
      const key = t.skill ?? "Other";
      const acc = map.get(key) ?? { done: 0, total: 0 };
      acc.total += 1;
      if (progress.tasks[t.id]) acc.done += 1;
      map.set(key, acc);
    }
    return Array.from(map.entries()).map(([name, v]) => ({
      name,
      done: v.done,
      total: v.total,
      pct: v.total ? Math.round((v.done / v.total) * 100) : 0,
    }));
  })();

  // Study time per day (last 14 sessions or all)
  const recentSessions = sessions.slice(-30);
  const timeByDay = (() => {
    const map = new Map<string, number>();
    for (const s of recentSessions) {
      const day = s.startedAt.slice(0, 10);
      map.set(day, (map.get(day) ?? 0) + s.durationSec / 60);
    }
    return Array.from(map.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-14)
      .map(([day, minutes]) => ({
        day: day.slice(5),
        minutes: Math.round(minutes),
      }));
  })();

  const totalStudyMinutes = sessions.reduce((acc, s) => acc + s.durationSec / 60, 0);

  // Monthly test history
  const monthlyHistory = months
    .map((m) => {
      const r = progress.monthlyTests[m.monthTest.id];
      return {
        mes: m.name.split(" ")[0].slice(0, 3),
        puntaje: r ? Math.round((r.score / r.total) * 100) : null,
        nivel: m.number,
      };
    })
    .filter((x) => x.puntaje !== null);

  // Weekly test pass rate over time
  const weeklyResults = months.flatMap((m) =>
    m.weeks.map((w) => {
      const r = progress.weeklyTests[w.weeklyTest.id];
      return r
        ? {
            semana: `S${w.number}`,
            puntaje: Math.round((r.score / r.total) * 100),
            aprobado: r.score / r.total >= 0.7,
          }
        : null;
    })
  ).filter((x): x is NonNullable<typeof x> => x !== null);

  // Flashcard mastery
  const flashStats = (() => {
    const total = VOCAB_BANK.length;
    const seen = Object.keys(flashState).length;
    const byBox = [0, 0, 0, 0, 0, 0];
    for (const v of Object.values(flashState)) {
      byBox[Math.min(5, v.box)]++;
    }
    return {
      total,
      seen,
      mastered: byBox.slice(4).reduce((a, b) => a + b, 0),
      learning: byBox.slice(1, 4).reduce((a, b) => a + b, 0),
      new: total - seen,
      byBox: byBox
        .slice(1)
        .map((value, i) => ({ name: `Caja ${i + 1}`, value, fill: `hsl(${200 - i * 40}, 70%, 55%)` })),
    };
  })();

  // Recent sessions list
  const recentList = sessions.slice(-5).reverse();

  return (
    <div className="space-y-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white sm:p-8"
      >
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-500 blur-3xl" />
          <div className="absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-violet-500 blur-3xl" />
        </div>
        <div className="relative">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/70">
            <BarChart3 className="h-4 w-4" />
            Estadísticas detalladas
          </div>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Tu progreso, en números
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white/70">
            Analiza tu tiempo de estudio, dominio por habilidad, historial de tests y
            maestría de vocabulario.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatTile
              icon={<Clock className="h-4 w-4" />}
              value={`${Math.round(totalStudyMinutes)}`}
              label="minutos estudiados"
              sub={`${sessions.length} sesiones`}
            />
            <StatTile
              icon={<Target className="h-4 w-4" />}
              value={`${ctx.tasksDone}`}
              label="tareas completadas"
              sub={`de ${ctx.tasksTotal}`}
            />
            <StatTile
              icon={<Trophy className="h-4 w-4" />}
              value={`${ctx.weeklyTestsPassed + ctx.monthlyTestsPassed}`}
              label="tests aprobados"
              sub={`de ${ctx.weeklyTestsTaken + ctx.monthlyTestsTaken}`}
            />
            <StatTile
              icon={<Flame className="h-4 w-4" />}
              value={`${ctx.streak}`}
              label="mejor racha"
              sub="días consecutivos"
            />
          </div>
        </div>
      </motion.div>

      {/* Skill distribution */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <Layers className="h-4 w-4 text-violet-500" />
            Dominio por habilidad
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={skillData}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  width={75}
                />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }}
                  cursor={{ fill: "var(--muted)", fillOpacity: 0.3 }}
                  formatter={(v: number, _n, p) => [
                    `${v}% (${p?.payload?.done}/${p?.payload?.total})`,
                    "Progreso",
                  ]}
                />
                <Bar dataKey="pct" radius={[0, 6, 6, 0]} name="Progreso %">
                  {skillData.map((entry, i) => (
                    <Cell key={i} fill={SKILL_COLORS[entry.name] ?? "#8884d8"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Study time trend */}
        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <Clock className="h-4 w-4 text-teal-500" />
            Tiempo de estudio (min/día)
          </h3>
          {timeByDay.length === 0 ? (
            <EmptyState
              icon={<Timer className="h-8 w-8" />}
              title="Sin sesiones aún"
              desc="Usa el temporizador Pomodoro para registrar tu tiempo de estudio."
            />
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timeByDay} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <defs>
                    <linearGradient id="timeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }}
                    formatter={(v: number) => [`${v} min`, "Estudio"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="minutes"
                    stroke="#14b8a6"
                    strokeWidth={2}
                    fill="url(#timeGrad)"
                    name="Minutos"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </div>

      {/* Tests history */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <TrendingUp className="h-4 w-4 text-violet-500" />
            Historial de pruebas mensuales
          </h3>
          {monthlyHistory.length === 0 ? (
            <EmptyState
              icon={<GraduationCap className="h-8 w-8" />}
              title="Sin pruebas mensuales"
              desc="Rinde tu primera prueba mensual para ver tu evolución."
            />
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyHistory} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }}
                    cursor={{ fill: "var(--muted)", fillOpacity: 0.3 }}
                    formatter={(v: number) => [`${v}%`, "Puntaje"]}
                  />
                  <Bar dataKey="puntaje" radius={[6, 6, 0, 0]} name="Puntaje %">
                    {monthlyHistory.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={(entry.puntaje ?? 0) >= 70 ? "#10b981" : "#f59e0b"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        {/* Weekly tests scatter */}
        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <Target className="h-4 w-4 text-amber-500" />
            Tests semanales ({weeklyResults.length})
          </h3>
          {weeklyResults.length === 0 ? (
            <EmptyState
              icon={<Target className="h-8 w-8" />}
              title="Sin tests semanales"
              desc="Completa tests semanales para ver tu progreso."
            />
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyResults} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="semana" tick={{ fontSize: 10 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }}
                    cursor={{ fill: "var(--muted)", fillOpacity: 0.3 }}
                    formatter={(v: number) => [`${v}%`, "Puntaje"]}
                  />
                  <Bar dataKey="puntaje" radius={[4, 4, 0, 0]} name="Puntaje %">
                    {weeklyResults.map((entry, i) => (
                      <Cell key={i} fill={entry.aprobado ? "#10b981" : "#f43f5e"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </div>

      {/* Flashcard mastery + Recent sessions */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <Brain className="h-4 w-4 text-teal-500" />
            Maestría de vocabulario (Leitner)
          </h3>
          <div className="flex items-center gap-4">
            <div className="h-40 w-40 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={flashStats.byBox}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={35}
                    outerRadius={70}
                    paddingAngle={2}
                  >
                    {flashStats.byBox.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2 text-sm">
              <FlashStat label="Total" value={flashStats.total} color="bg-slate-400" />
              <FlashStat label="Nuevas" value={flashStats.new} color="bg-sky-400" />
              <FlashStat
                label="Aprendiendo"
                value={flashStats.learning}
                color="bg-amber-400"
              />
              <FlashStat
                label="Dominadas"
                value={flashStats.mastered}
                color="bg-emerald-500"
              />
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <Timer className="h-4 w-4 text-violet-500" />
            Sesiones recientes
          </h3>
          {recentList.length === 0 ? (
            <EmptyState
              icon={<Timer className="h-8 w-8" />}
              title="Aún no hay sesiones"
              desc="Inicia un Pomodoro para registrar tu estudio."
            />
          ) : (
            <div className="space-y-2">
              {recentList.map((s) => {
                const mins = Math.round(s.durationSec / 60);
                const date = new Date(s.startedAt);
                return (
                  <div
                    key={s.id}
                    className="flex items-center gap-3 rounded-xl border bg-card p-2.5"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{s.label}</div>
                      <div className="text-xs text-muted-foreground">
                        {date.toLocaleDateString("es-CL", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                      {mins} min
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

function StatTile({
  icon,
  value,
  label,
  sub,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur transition hover:bg-white/10">
      <div className="flex items-center gap-1.5 text-teal-300">{icon}</div>
      <div className="mt-1 text-2xl font-black tabular-nums">{value}</div>
      <div className="text-xs font-medium text-white/80">{label}</div>
      <div className="text-[10px] text-white/50">{sub}</div>
    </div>
  );
}

function FlashStat({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className={cn("h-2.5 w-2.5 rounded-full", color)} />
      <span className="flex-1 text-muted-foreground">{label}</span>
      <span className="font-bold tabular-nums">{value}</span>
    </div>
  );
}

function EmptyState({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex h-56 flex-col items-center justify-center text-center text-muted-foreground">
      <div className="mb-2 opacity-40">{icon}</div>
      <p className="text-sm font-medium">{title}</p>
      <p className="mt-1 text-xs">{desc}</p>
    </div>
  );
}
