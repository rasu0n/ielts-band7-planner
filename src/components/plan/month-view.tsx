"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Brain,
  CalendarDays,
  Flag,
  GraduationCap,
  MapPin,
  Sparkles,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TRIMESTER_ACCENTS } from "@/lib/plan/plan-index";
import type { CustomTask, MonthPlan, ProgressState, TestResult, TrimesterPlan } from "@/lib/plan/types";
import { WeekBlock } from "./week-block";

interface MonthViewProps {
  month: MonthPlan;
  trimester: TrimesterPlan;
  todayDate: string;
  progress: ProgressState;
  onToggleTask: (taskId: string) => void;
  onSetNote: (dayId: string, text: string) => void;
  onAddCustomTask: (dayId: string, task: CustomTask) => void;
  onRemoveCustomTask: (dayId: string, taskId: string) => void;
  onOpenWeeklyTest: (weekId: WeekOrMonthTest) => void;
  onOpenMonthlyTest: (month: MonthPlan) => void;
  monthlyResult?: TestResult;
}

type WeekOrMonthTest = import("@/lib/plan/types").WeekPlan;

export function MonthView({
  month,
  trimester,
  todayDate,
  progress,
  onToggleTask,
  onSetNote,
  onAddCustomTask,
  onRemoveCustomTask,
  onOpenWeeklyTest,
  onOpenMonthlyTest,
  monthlyResult,
}: MonthViewProps) {
  const accent = TRIMESTER_ACCENTS[trimester.accent];

  const realTasks = month.weeks.flatMap((w) =>
    w.days.flatMap((d) => d.tasks.filter((t) => t.type !== "rest"))
  );
  const doneCount = realTasks.filter((t) => progress.tasks[t.id]).length;
  const totalTasks = realTasks.length;
  const monthPct = totalTasks ? Math.round((doneCount / totalTasks) * 100) : 0;

  const monthlyPct = monthlyResult
    ? Math.round((monthlyResult.score / monthlyResult.total) * 100)
    : 0;
  const monthlyDone = !!monthlyResult;

  return (
    <div className="space-y-5">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn("relative overflow-hidden rounded-3xl border p-6 sm:p-8", accent.bgSoft, accent.border)}
      >
        <div
          className={cn(
            "pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br opacity-20 blur-2xl",
            accent.grad
          )}
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className={cn("flex items-center gap-2 text-xs font-semibold uppercase tracking-wider", accent.text)}>
              <span className={cn("inline-block h-2 w-2 rounded-full", accent.dot)} />
              {trimester.name} · Mes {month.number} de 12
            </div>
            <h1 className="mt-1.5 text-2xl font-black tracking-tight sm:text-3xl">
              {month.name}
              <span className="text-muted-foreground"> · {month.title}</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              {month.objective}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className={cn("rounded-full px-2.5 py-1 font-semibold text-white bg-gradient-to-r", accent.grad)}>
                {month.cefr}
              </span>
              <span className="rounded-full border bg-background px-2.5 py-1 font-medium">
                {month.levelStart} → {month.levelEnd}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-4 rounded-2xl border bg-background/70 p-4 backdrop-blur">
            <div className="text-center">
              <div className={cn("text-3xl font-black tabular-nums", accent.text)}>
                {monthPct}%
              </div>
              <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                progreso mes
              </div>
            </div>
            <div className="h-10 w-px bg-border" />
            <div className="text-center">
              <div className="text-3xl font-black tabular-nums">
                {doneCount}
                <span className="text-base text-muted-foreground">/{totalTasks}</span>
              </div>
              <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                tareas
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Pillars */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <PillarCard
          icon={<BookOpen className="h-4 w-4" />}
          title="Gramática"
          items={month.grammar}
          tint="indigo"
        />
        <PillarCard
          icon={<Brain className="h-4 w-4" />}
          title="Vocabulario"
          items={month.vocabulary}
          tint="teal"
        />
        <PillarCard
          icon={<MapPin className="h-4 w-4" />}
          title="Vida en Canadá"
          items={[month.canadianTopic]}
          tint="rose"
        />
        <PillarCard
          icon={<GraduationCap className="h-4 w-4" />}
          title="IELTS & ESL"
          items={[month.ieltsFocus, month.eslUnit]}
          tint="emerald"
        />
      </div>

      {/* Monthly test CTA */}
      <Card
        className={cn(
          "flex flex-col gap-4 border-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5",
          monthlyDone && monthlyPct >= 70
            ? "border-emerald-300 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20"
            : monthlyDone
            ? "border-amber-300 bg-amber-50/50 dark:border-amber-800 dark:bg-amber-950/20"
            : "border-dashed border-violet-300 dark:border-violet-800"
        )}
      >
        <div className="flex items-center gap-4">
          <span
            className={cn(
              "flex h-14 w-14 items-center justify-center rounded-2xl text-white",
              monthlyDone && monthlyPct >= 70
                ? "bg-emerald-500"
                : monthlyDone
                ? "bg-amber-500"
                : "bg-gradient-to-br from-violet-600 to-fuchsia-600"
            )}
          >
            <Trophy className="h-7 w-7" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold sm:text-lg">{month.monthTest.title}</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-bold uppercase text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                <Sparkles className="h-3 w-3" />
                Fin de mes
              </span>
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">{month.monthTest.description}</p>
            {monthlyDone && (
              <p className={cn("mt-1 text-sm font-semibold", monthlyPct >= 70 ? "text-emerald-600" : "text-amber-600")}>
                Último resultado: {monthlyResult!.score}/{monthlyResult!.total} ({monthlyPct}%) ·{" "}
                {monthlyPct >= 70 ? "✓ Nivel alcanzado" : "Repasa y reintenta"}
              </p>
            )}
          </div>
        </div>
        <Button
          size="lg"
          variant={monthlyDone ? "outline" : "default"}
          onClick={() => onOpenMonthlyTest(month)}
          className="shrink-0"
        >
          <Trophy className="mr-2 h-4 w-4" />
          {monthlyDone ? "Repetir prueba mensual" : "Rendir prueba mensual"}
        </Button>
      </Card>

      {/* Weeks */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 px-1 text-sm font-semibold text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          4 semanas de estudio
        </div>
        {month.weeks.map((week, i) => {
          const weeklyResult = progress.weeklyTests[week.weeklyTest.id];
          return (
            <WeekBlock
              key={week.id}
              week={week}
              index={i}
              defaultOpen={week.days.some((d) => d.date === todayDate)}
              todayDate={todayDate}
              progress={progress}
              onToggleTask={onToggleTask}
              onSetNote={onSetNote}
              onAddCustomTask={onAddCustomTask}
              onRemoveCustomTask={onRemoveCustomTask}
              onOpenWeeklyTest={onOpenWeeklyTest}
              weeklyResult={weeklyResult}
            />
          );
        })}
      </div>
    </div>
  );
}

const TINTS: Record<string, string> = {
  indigo: "border-indigo-200 bg-indigo-50/50 dark:border-indigo-900 dark:bg-indigo-950/20",
  teal: "border-teal-200 bg-teal-50/50 dark:border-teal-900 dark:bg-teal-950/20",
  rose: "border-rose-200 bg-rose-50/50 dark:border-rose-900 dark:bg-rose-950/20",
  emerald: "border-emerald-200 bg-emerald-50/50 dark:border-emerald-900 dark:bg-emerald-950/20",
};

function PillarCard({
  icon,
  title,
  items,
  tint,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
  tint: string;
}) {
  return (
    <Card className={cn("p-3.5 card-hover", TINTS[tint])}>
      <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
        {icon}
        {title}
      </div>
      <ul className="space-y-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-start gap-1.5 text-xs leading-snug">
            <Flag className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground/50" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
