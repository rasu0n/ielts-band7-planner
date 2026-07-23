"use client";

import { motion } from "framer-motion";
import { Calendar, FileDown, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";
import { CustomTaskAdder } from "./custom-task-adder";
import { DayNotes } from "./day-notes";
import { DayResources } from "./day-resources";
import { TaskItem } from "./task-item";
import { generateDayPDF } from "@/lib/plan/pdf-generator";
import type { CustomTask, DayPlan, ProgressState } from "@/lib/plan/types";

interface DayCardProps {
  day: DayPlan;
  isToday: boolean;
  progress: ProgressState;
  onToggleTask: (taskId: string) => void;
  onSetNote: (dayId: string, text: string) => void;
  onAddCustomTask: (dayId: string, task: CustomTask) => void;
  onRemoveCustomTask: (dayId: string, taskId: string) => void;
  compact?: boolean;
}

const WEEKDAY_FULL: Record<string, string> = {
  Mié: "Miércoles",
  Jue: "Jueves",
  Vie: "Viernes",
  Sáb: "Sábado",
  Dom: "Domingo",
  Lun: "Lunes",
  Mar: "Martes",
};

function parseDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d };
}

export function DayCard({
  day,
  isToday,
  progress,
  onToggleTask,
  onSetNote,
  onAddCustomTask,
  onRemoveCustomTask,
  compact,
}: DayCardProps) {
  const { y, m, d } = parseDate(day.date);
  const MONTHS = [
    "ene",
    "feb",
    "mar",
    "abr",
    "may",
    "jun",
    "jul",
    "ago",
    "sep",
    "oct",
    "nov",
    "dic",
  ];
  const realTasks = day.tasks.filter((t) => t.type !== "rest");
  const customTasks = progress.customTasks[day.id] || [];
  const allRealTasks = [...realTasks, ...customTasks];
  const doneCount = allRealTasks.filter((t) => progress.tasks[t.id]).length;
  const totalTasks = allRealTasks.length;
  const allDone = totalTasks > 0 && doneCount === totalTasks;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "relative rounded-2xl border bg-card p-4 transition card-hover",
        isToday && "border-violet-400 ring-2 ring-violet-500/20",
        allDone && "border-emerald-300 dark:border-emerald-800",
        day.isHoliday && "border-dashed border-amber-300 dark:border-amber-800"
      )}
    >
      {isToday && (
        <span className="absolute -top-2.5 left-4 inline-flex items-center gap-1 rounded-full bg-violet-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow">
          Hoy
        </span>
      )}

      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-12 w-12 flex-col items-center justify-center rounded-xl text-white shadow-sm",
              day.isHoliday
                ? "bg-gradient-to-br from-amber-500 to-orange-500"
                : isToday
                ? "bg-gradient-to-br from-violet-500 to-fuchsia-500"
                : "bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-500 dark:to-slate-600"
            )}
          >
            <span className="text-[9px] font-semibold uppercase leading-none opacity-80">
              {MONTHS[m - 1]}
            </span>
            <span className="text-lg font-bold leading-none">{d}</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-sm font-semibold">
              {WEEKDAY_FULL[day.weekday] || day.weekday}
              {day.isHoliday && <PartyPopper className="h-3.5 w-3.5 text-amber-500" />}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {y}
            </div>
          </div>
        </div>

        {totalTasks > 0 && (
          <div className="flex flex-col items-end gap-1">
            <div className="text-right">
              <div
                className={cn(
                  "text-sm font-bold tabular-nums",
                  allDone ? "text-emerald-600" : "text-muted-foreground"
                )}
              >
                {doneCount}/{totalTasks}
              </div>
              <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                tareas
              </div>
            </div>
            {!day.isHoliday && (
              <button
                onClick={() => generateDayPDF(day)}
                className="inline-flex items-center gap-1 rounded-md border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[9px] font-semibold text-indigo-600 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-300"
                title="Descargar PDF de esta clase"
              >
                <FileDown className="h-2.5 w-2.5" />
                PDF
              </button>
            )}
          </div>
        )}
      </div>

      {day.isHoliday && day.holidayName && (
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs dark:border-amber-900 dark:bg-amber-950/40">
          <PartyPopper className="h-4 w-4 shrink-0 text-amber-600" />
          <span className="font-medium text-amber-800 dark:text-amber-300">
            Feriado en Chile: {day.holidayName}
          </span>
        </div>
      )}

      <div className={cn("space-y-2", compact && "max-h-72 overflow-y-auto notion-scroll")}>
        {day.tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            done={!!progress.tasks[task.id]}
            onToggle={() => onToggleTask(task.id)}
          />
        ))}
      </div>

      {!day.isHoliday && <DayResources day={day} />}

      {!day.isHoliday && (
        <div className="mt-3 border-t pt-3">
          <CustomTaskAdder
            dayId={day.id}
            customTasks={customTasks}
            doneMap={progress.tasks}
            onAdd={onAddCustomTask}
            onRemove={onRemoveCustomTask}
            onToggle={onToggleTask}
          />
        </div>
      )}

      {!day.isHoliday && totalTasks > 0 && (
        <div className="mt-3">
          <DayNotes
            dayId={day.id}
            date={day.date}
            value={progress.notes[day.id] || ""}
            onChange={onSetNote}
          />
        </div>
      )}
    </motion.div>
  );
}
