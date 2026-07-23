"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { CalendarHeart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { getPlan } from "@/lib/plan/plan-index";
import type { ProgressState } from "@/lib/plan/types";

interface CalendarHeatmapProps {
  progress: ProgressState;
  onSelectDay?: (dayId: string, monthId: string) => void;
}

const MONTHS_SHORT = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
];

export function CalendarHeatmap({ progress, onSelectDay }: CalendarHeatmapProps) {
  const { days, monthBoundaries, totalDone, totalReal } = useMemo(() => {
    const plan = getPlan();
    const allDays = plan.trimesters.flatMap((t) =>
      t.months.flatMap((m) => m.weeks.flatMap((w) => w.days))
    );
    // group by ISO month for labels
    const boundaries: { monthIdx: number; label: string; dayStartIdx: number }[] = [];
    let lastMonth = -1;
    allDays.forEach((d, i) => {
      const m = Number(d.date.slice(5, 7)) - 1;
      if (m !== lastMonth) {
        boundaries.push({ monthIdx: m, label: MONTHS_SHORT[m], dayStartIdx: i });
        lastMonth = m;
      }
    });
    let done = 0;
    let real = 0;
    for (const d of allDays) {
      const rt = d.tasks.filter((t) => t.type !== "rest");
      if (rt.length === 0) continue;
      real++;
      if (rt.every((t) => progress.tasks[t.id])) done++;
    }
    return { days: allDays, monthBoundaries: boundaries, totalDone: done, totalReal: real };
  }, [progress]);

  const pct = totalReal ? Math.round((totalDone / totalReal) * 100) : 0;

  function levelFor(day: (typeof days)[number]): 0 | 1 | 2 | 3 | 4 {
    if (day.isHoliday) return 0;
    const rt = day.tasks.filter((t) => t.type !== "rest");
    if (rt.length === 0) return 0;
    const done = rt.filter((t) => progress.tasks[t.id]).length;
    const ratio = done / rt.length;
    if (ratio >= 1) return 4;
    if (ratio >= 0.66) return 3;
    if (ratio >= 0.33) return 2;
    if (ratio > 0) return 1;
    return 0;
  }

  const LEVEL_CLASS = [
    "bg-muted/60 dark:bg-muted/30",
    "bg-emerald-200 dark:bg-emerald-900",
    "bg-emerald-400 dark:bg-emerald-700",
    "bg-emerald-500 dark:bg-emerald-600",
    "bg-emerald-600 dark:bg-emerald-500",
  ];

  // Layout: each week is a column (7 rows high). GitHub-style.
  // But our days are sequential; group into columns of 7.
  const columns: { days: (typeof days)[number][]; startIdx: number }[] = [];
  for (let i = 0; i < days.length; i += 7) {
    columns.push({ days: days.slice(i, i + 7), startIdx: i });
  }

  return (
    <Card className="p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <CalendarHeart className="h-4 w-4 text-emerald-500" />
            Mapa de constancia
          </h3>
          <p className="text-xs text-muted-foreground">
            {totalDone} de {totalReal} días completados · {pct}%
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <span>Menos</span>
          {LEVEL_CLASS.map((c, i) => (
            <span key={i} className={cn("h-3 w-3 rounded-sm", c)} />
          ))}
          <span>Más</span>
        </div>
      </div>

      <div className="overflow-x-auto notion-scroll">
        <div className="inline-block">
          {/* Month labels row */}
          <div className="mb-1 flex gap-[3px] pl-0">
            {columns.map((col, ci) => {
              const b = monthBoundaries.find((b) => b.dayStartIdx === col.startIdx);
              return (
                <div key={ci} className="w-[14px] text-[8px] leading-none text-muted-foreground">
                  {b ? b.label : ""}
                </div>
              );
            })}
          </div>
          {/* Grid: 7 rows × N columns */}
          <div className="flex gap-[3px]">
            {columns.map((col, ci) => (
              <div key={ci} className="flex flex-col gap-[3px]">
                {col.days.map((day, di) => {
                  const lvl = levelFor(day);
                  const isHoliday = day.isHoliday;
                  const date = day.date;
                  const [y, m, d] = date.split("-").map(Number);
                  return (
                    <motion.button
                      key={day.id}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: Math.min((ci * 7 + di) * 0.001, 0.3) }}
                      whileHover={{ scale: 1.4, zIndex: 10 }}
                      onClick={() =>
                        onSelectDay?.(day.id, day.id.split("-").slice(0, 2).join("-"))
                      }
                      title={`${d} ${MONTHS_SHORT[m - 1]} ${y}${
                        isHoliday ? ` · Feriado: ${day.holidayName ?? ""}` : ""
                      }`}
                      className={cn(
                        "h-3 w-3 rounded-sm transition-colors",
                        isHoliday
                          ? "bg-amber-300 dark:bg-amber-700"
                          : LEVEL_CLASS[lvl],
                        "hover:ring-2 hover:ring-violet-400"
                      )}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
