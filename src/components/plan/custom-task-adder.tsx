"use client";

import { motion } from "framer-motion";
import { Check, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TASK_META } from "./task-meta";
import type { CustomTask, TaskType } from "@/lib/plan/types";

interface CustomTaskAdderProps {
  dayId: string;
  customTasks: CustomTask[];
  doneMap: Record<string, boolean>;
  onAdd: (dayId: string, task: CustomTask) => void;
  onRemove: (dayId: string, taskId: string) => void;
  onToggle: (taskId: string) => void;
}

const TYPES: TaskType[] = [
  "vocabulary",
  "grammar",
  "reading",
  "listening",
  "speaking",
  "writing",
  "ielts",
  "review",
];

export function CustomTaskAdder({
  dayId,
  customTasks,
  doneMap,
  onAdd,
  onRemove,
  onToggle,
}: CustomTaskAdderProps) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<TaskType>("vocabulary");
  const [duration, setDuration] = useState(20);

  const submit = () => {
    if (!title.trim()) return;
    const task: CustomTask = {
      id: `custom-${dayId}-${Date.now()}`,
      title: title.trim(),
      type,
      duration,
      createdAt: new Date().toISOString(),
    };
    onAdd(dayId, task);
    setTitle("");
    setDuration(20);
    setAdding(false);
  };

  return (
    <div className="space-y-2">
      {customTasks.map((task) => {
        const meta = TASK_META[task.type];
        const Icon = meta.icon;
        const done = !!doneMap[task.id];
        return (
          <motion.div
            key={task.id}
            layout
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className={cn(
              "group flex items-start gap-3 rounded-xl border p-3 transition card-hover",
              done ? "bg-muted/40" : "bg-card hover:border-foreground/20"
            )}
          >
            <button
              onClick={() => onToggle(task.id)}
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition",
                done
                  ? "border-emerald-500 bg-emerald-500 text-white"
                  : "border-muted-foreground/30 hover:border-emerald-500"
              )}
            >
              {done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
            </button>
            <span
              className={cn(
                "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ring-1",
                meta.color,
                meta.ring
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <h4
                className={cn(
                  "text-sm font-semibold leading-snug",
                  done && "text-muted-foreground line-through"
                )}
              >
                {task.title}
              </h4>
              {task.duration > 0 && (
                <span className="text-[10px] text-muted-foreground">{task.duration} min</span>
              )}
            </div>
            <button
              onClick={() => onRemove(dayId, task.id)}
              className="mt-0.5 rounded-md p-1 text-muted-foreground/40 opacity-0 transition hover:bg-rose-50 hover:text-rose-500 group-hover:opacity-100 dark:hover:bg-rose-950/30"
              aria-label="Eliminar tarea"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        );
      })}

      {adding ? (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="overflow-hidden rounded-xl border-2 border-dashed border-violet-300 bg-violet-50/30 p-3 dark:border-violet-800 dark:bg-violet-950/20"
        >
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") submit();
              if (e.key === "Escape") setAdding(false);
            }}
            placeholder="Ej: Repasar phrasal verbs del capítulo 5"
            className="mb-2 w-full rounded-lg border bg-background px-2.5 py-1.5 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
          />
          <div className="mb-2 flex flex-wrap gap-1">
            {TYPES.map((t) => {
              const m = TASK_META[t];
              const Icon = m.icon;
              return (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium transition",
                    type === t
                      ? "border-transparent " + m.color
                      : "border-border bg-background hover:bg-muted"
                  )}
                >
                  <Icon className="h-2.5 w-2.5" />
                  {m.label}
                </button>
              );
            })}
          </div>
          <div className="mb-2 flex items-center gap-2">
            <label className="text-[10px] text-muted-foreground">Duración:</label>
            <input
              type="range"
              min={5}
              max={90}
              step={5}
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="flex-1"
            />
            <span className="w-12 text-right text-[10px] font-semibold tabular-nums">
              {duration} min
            </span>
          </div>
          <div className="flex justify-end gap-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setAdding(false)}
              className="h-7 px-2"
            >
              <X className="mr-1 h-3 w-3" />
              Cancelar
            </Button>
            <Button
              size="sm"
              onClick={submit}
              disabled={!title.trim()}
              className="h-7 bg-violet-600 px-2 text-white hover:bg-violet-700"
            >
              <Plus className="mr-1 h-3 w-3" />
              Añadir
            </Button>
          </div>
        </motion.div>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="flex w-full items-center gap-1.5 rounded-xl border border-dashed border-muted-foreground/25 px-3 py-2 text-xs text-muted-foreground/70 transition hover:border-violet-400 hover:text-violet-600"
        >
          <Plus className="h-3.5 w-3.5" />
          Añadir tarea personalizada
        </button>
      )}
    </div>
  );
}
