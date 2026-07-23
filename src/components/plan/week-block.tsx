"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  CalendarRange,
  ChevronDown,
  CircleDot,
  Target,
  Trophy,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DayCard } from "./day-card";
import type { CustomTask, ProgressState, TestResult, WeekPlan } from "@/lib/plan/types";

interface WeekBlockProps {
  week: WeekPlan;
  index: number;
  defaultOpen?: boolean;
  todayDate: string;
  progress: ProgressState;
  onToggleTask: (taskId: string) => void;
  onSetNote: (dayId: string, text: string) => void;
  onAddCustomTask: (dayId: string, task: CustomTask) => void;
  onRemoveCustomTask: (dayId: string, taskId: string) => void;
  onOpenWeeklyTest: (week: WeekPlan) => void;
  weeklyResult?: TestResult;
}

export function WeekBlock({
  week,
  index,
  defaultOpen,
  todayDate,
  progress,
  onToggleTask,
  onSetNote,
  onAddCustomTask,
  onRemoveCustomTask,
  onOpenWeeklyTest,
  weeklyResult,
}: WeekBlockProps) {
  const [open, setOpen] = useState(!!defaultOpen);

  const hasToday = week.days.some((d) => d.date === todayDate);
  const realTasks = week.days.flatMap((d) => d.tasks.filter((t) => t.type !== "rest"));
  const doneCount = realTasks.filter((t) => progress.tasks[t.id]).length;
  const totalTasks = realTasks.length;
  const pct = totalTasks ? Math.round((doneCount / totalTasks) * 100) : 0;
  const allDone = totalTasks > 0 && doneCount === totalTasks;

  const testDone = !!weeklyResult;
  const testPct = weeklyResult
    ? Math.round((weeklyResult.score / weeklyResult.total) * 100)
    : 0;

  return (
    <div
      className={cn(
        "rounded-2xl border bg-card/60 backdrop-blur-sm transition card-hover",
        hasToday && "border-violet-300 dark:border-violet-700",
        allDone && "border-emerald-300 dark:border-emerald-800"
      )}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 p-4 text-left"
      >
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white",
            allDone
              ? "bg-gradient-to-br from-emerald-500 to-teal-500"
              : hasToday
              ? "bg-gradient-to-br from-violet-500 to-fuchsia-500"
              : "bg-gradient-to-br from-slate-500 to-slate-600"
          )}
        >
          {week.number}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-sm font-semibold sm:text-base">
              {week.label} · {week.theme}
            </h3>
            {hasToday && (
              <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-bold uppercase text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                Semana actual
              </span>
            )}
          </div>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarRange className="h-3 w-3" />
            {week.dateRange}
            <span className="text-muted-foreground/40">·</span>
            <span className="tabular-nums">
              {doneCount}/{totalTasks} tareas
            </span>
          </div>
        </div>

        {/* progress mini bar */}
        <div className="hidden w-24 sm:block">
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <motion.div
              className={cn(
                "h-full rounded-full",
                allDone
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                  : "bg-gradient-to-r from-violet-500 to-fuchsia-500"
              )}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>
        </div>

        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-4 px-4 pb-4">
              {/* Objectives */}
              <div className="rounded-xl border border-dashed bg-muted/30 p-3">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <Target className="h-3.5 w-3.5" />
                  Objetivos de la semana
                </div>
                <div className="flex flex-wrap gap-2">
                  {week.objectives.map((obj, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-full bg-background px-2.5 py-1 text-xs font-medium"
                    >
                      <CircleDot className="h-3 w-3 text-violet-500" />
                      {obj}
                    </span>
                  ))}
                </div>
              </div>

              {/* Weekly test CTA */}
              <div
                className={cn(
                  "flex flex-col gap-3 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between",
                  testDone && testPct >= 70
                    ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30"
                    : testDone
                    ? "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30"
                    : "border-violet-200 bg-violet-50 dark:border-violet-900 dark:bg-violet-950/30"
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl text-white",
                      testDone && testPct >= 70
                        ? "bg-emerald-500"
                        : testDone
                        ? "bg-amber-500"
                        : "bg-gradient-to-br from-violet-500 to-fuchsia-500"
                    )}
                  >
                    {testDone && testPct >= 70 ? (
                      <Trophy className="h-5 w-5" />
                    ) : (
                      <Target className="h-5 w-5" />
                    )}
                  </span>
                  <div>
                    <div className="text-sm font-semibold">
                      {week.weeklyTest.title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {testDone
                        ? `Último intento: ${weeklyResult!.score}/${weeklyResult!.total} (${testPct}%) · ${
                            testPct >= 70 ? "Aprobado" : "Reintentar"
                          }`
                        : "10 preguntas · 20 min · aún no realizado"}
                    </div>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant={testDone ? "outline" : "default"}
                  onClick={() => onOpenWeeklyTest(week)}
                  className="shrink-0"
                >
                  <Award className="mr-1.5 h-4 w-4" />
                  {testDone ? "Repetir test" : "Hacer test"}
                </Button>
              </div>

              {/* Days */}
              <div className="grid gap-3 md:grid-cols-2">
                {week.days.map((day) => (
                  <DayCard
                    key={day.id}
                    day={day}
                    isToday={day.date === todayDate}
                    progress={progress}
                    onToggleTask={onToggleTask}
                    onSetNote={onSetNote}
                    onAddCustomTask={onAddCustomTask}
                    onRemoveCustomTask={onRemoveCustomTask}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
