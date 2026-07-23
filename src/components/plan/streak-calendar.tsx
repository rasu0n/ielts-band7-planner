"use client";

import { motion } from "framer-motion";
import { CalendarCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { getAllMonths } from "@/lib/plan/plan-index";
import type { ProgressState } from "@/lib/plan/types";

interface StreakCalendarProps {
  progress: ProgressState;
}

const MONTHS_ES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];
const WEEKDAYS_ES = ["L", "M", "X", "J", "V", "S", "D"];

export function StreakCalendar({ progress }: StreakCalendarProps) {
  const allDays = useMemo(
    () => getAllMonths().flatMap((m) => m.weeks.flatMap((w) => w.days)),
    []
  );
  const [offset, setOffset] = useState(0); // months from current plan start

  // The plan starts in July 2026. offset 0 = July 2026.
  const baseDate = new Date(2026, 6, 1); // Jul 2026
  const viewDate = new Date(baseDate.getFullYear(), baseDate.getMonth() + offset, 1);
  const viewYear = viewDate.getFullYear();
  const viewMonth = viewDate.getMonth();

  // Build calendar grid for this month
  const firstDay = new Date(viewYear, viewMonth, 1);
  const lastDay = new Date(viewYear, viewMonth + 1, 0);
  const startWeekday = (firstDay.getDay() + 6) % 7; // Mon=0..Sun=6
  const daysInMonth = lastDay.getDate();

  const cells: { day: number | null; iso: string | null }[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push({ day: null, iso: null });
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({ day: d, iso });
  }
  while (cells.length % 7 !== 0) cells.push({ day: null, iso: null });

  // Map iso -> day plan
  const dayByIso = useMemo(() => {
    const m = new Map<string, (typeof allDays)[number]>();
    for (const d of allDays) m.set(d.date, d);
    return m;
  }, [allDays]);

  const monthDays = cells
    .map((c) => (c.iso ? dayByIso.get(c.iso) : null))
    .filter((d): d is NonNullable<typeof d> => !!d);
  const completedDays = monthDays.filter((d) => {
    if (d.isHoliday) return false;
    const rt = d.tasks.filter((t) => t.type !== "rest");
    return rt.length > 0 && rt.every((t) => progress.tasks[t.id]);
  }).length;
  const holidayDays = monthDays.filter((d) => d.isHoliday).length;
  const studyDays = monthDays.filter((d) => !d.isHoliday && d.tasks.some((t) => t.type !== "rest")).length;

  const maxOffset = 11; // 12 months total
  const minOffset = 0;

  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <CalendarCheck className="h-4 w-4 text-emerald-500" />
            Calendario de estudio
          </h3>
          <p className="text-xs text-muted-foreground">
            {completedDays} días completados · {holidayDays} feriados · {studyDays - completedDays} pendientes
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setOffset((o) => Math.max(minOffset, o - 1))}
            disabled={offset <= minOffset}
            className="rounded-md p-1.5 text-muted-foreground transition hover:bg-muted disabled:opacity-30"
            aria-label="Mes anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="min-w-[120px] text-center text-sm font-semibold">
            {MONTHS_ES[viewMonth]} {viewYear}
          </div>
          <button
            onClick={() => setOffset((o) => Math.min(maxOffset, o + 1))}
            disabled={offset >= maxOffset}
            className="rounded-md p-1.5 text-muted-foreground transition hover:bg-muted disabled:opacity-30"
            aria-label="Mes siguiente"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="mb-1 grid grid-cols-7 gap-1">
        {WEEKDAYS_ES.map((w, i) => (
          <div
            key={i}
            className="py-1 text-center text-[10px] font-bold uppercase text-muted-foreground/60"
          >
            {w}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell, i) => {
          if (!cell.iso) {
            return <div key={i} className="aspect-square" />;
          }
          const day = dayByIso.get(cell.iso);
          if (!day) {
            return (
              <div
                key={i}
                className="flex aspect-square items-center justify-center rounded-md text-xs text-muted-foreground/30"
              >
                {cell.day}
              </div>
            );
          }
          const isHoliday = day.isHoliday;
          const rt = day.tasks.filter((t) => t.type !== "rest");
          const hasStudy = rt.length > 0;
          const allDone = hasStudy && rt.every((t) => progress.tasks[t.id]);
          const someDone = hasStudy && rt.some((t) => progress.tasks[t.id]) && !allDone;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.005 }}
              whileHover={{ scale: 1.08 }}
              title={
                isHoliday
                  ? `Feriado: ${day.holidayName}`
                  : allDone
                  ? "Día completado"
                  : someDone
                  ? "Parcialmente completado"
                  : "Pendiente"
              }
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-md text-xs font-medium transition",
                isHoliday
                  ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                  : allDone
                  ? "bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-sm"
                  : someDone
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                  : hasStudy
                  ? "bg-muted text-muted-foreground hover:bg-muted/70"
                  : "text-muted-foreground/40"
              )}
            >
              {cell.day}
              {isHoliday && (
                <span className="absolute right-0.5 top-0.5 h-1 w-1 rounded-full bg-amber-500" />
              )}
              {allDone && !isHoliday && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 6L5 8.5L9.5 3.5"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-br from-emerald-500 to-teal-500" />
          Completado
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-sm bg-emerald-200 dark:bg-emerald-900" />
          Parcial
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-sm bg-muted" />
          Pendiente
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-sm bg-amber-200 dark:bg-amber-900" />
          Feriado
        </span>
      </div>
    </Card>
  );
}
