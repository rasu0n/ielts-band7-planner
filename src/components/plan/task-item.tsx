"use client";

import { motion } from "framer-motion";
import { Check, Clock, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { TASK_META } from "./task-meta";
import type { Task } from "@/lib/plan/types";

interface TaskItemProps {
  task: Task;
  done: boolean;
  onToggle: () => void;
}

export function TaskItem({ task, done, onToggle }: TaskItemProps) {
  const meta = TASK_META[task.type];
  const Icon = meta.icon;
  const isRest = task.type === "rest";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "group flex items-start gap-3 rounded-xl border p-3 transition card-hover",
        done && "bg-muted/40",
        !done && "bg-card hover:border-foreground/20",
        isRest && "border-dashed"
      )}
    >
      <button
        onClick={onToggle}
        disabled={isRest}
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition",
          isRest && "cursor-default opacity-0",
          done
            ? "border-emerald-500 bg-emerald-500 text-white"
            : "border-muted-foreground/30 hover:border-emerald-500"
        )}
        aria-label={done ? "Marcar como no hecho" : "Marcar como hecho"}
      >
        {done && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </motion.span>
        )}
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
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
              done && "line-through opacity-60"
            )}
          >
            {meta.label}
          </span>
          {!isRest && task.duration > 0 && (
            <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
              <Clock className="h-3 w-3" />
              {task.duration} min
            </span>
          )}
        </div>
        <h4
          className={cn(
            "text-sm font-semibold leading-snug",
            done && "text-muted-foreground line-through"
          )}
        >
          {task.title}
        </h4>
        <p
          className={cn(
            "mt-0.5 text-xs leading-relaxed text-muted-foreground",
            done && "opacity-60"
          )}
        >
          {task.description}
        </p>
        {task.resource && !isRest && (
          <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
            <ExternalLink className="h-3 w-3" />
            {task.resource}
          </span>
        )}
      </div>
    </motion.div>
  );
}
