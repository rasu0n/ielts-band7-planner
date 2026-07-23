"use client";

import { motion } from "framer-motion";
import { Calendar, Flag, Target, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const GOAL_KEY = "ielts-band7-goal-date";

function loadGoal(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(GOAL_KEY);
  } catch {
    return null;
  }
}

function saveGoal(date: string | null) {
  try {
    if (date) window.localStorage.setItem(GOAL_KEY, date);
    else window.localStorage.removeItem(GOAL_KEY);
  } catch {
    /* ignore */
  }
}

function daysBetween(from: Date, to: Date): number {
  const ms = to.getTime() - from.getTime();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

export function GoalSetter() {
  const [goalDate, setGoalDate] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGoalDate(loadGoal());
    const t = setInterval(() => setNow(new Date()), 1000 * 60); // update every min
    return () => clearInterval(t);
  }, []);

  const { daysLeft, isPast, pct } = useMemo(() => {
    if (!goalDate) return { daysLeft: 0, isPast: false, pct: 0 };
    const target = new Date(goalDate + "T00:00:00");
    const planStart = new Date(2026, 6, 22); // 22 jul 2026
    const total = daysBetween(planStart, target);
    const left = daysBetween(now, target);
    return {
      daysLeft: left,
      isPast: left < 0,
      pct: total > 0 ? Math.max(0, Math.min(100, Math.round(((total - left) / total) * 100))) : 0,
    };
  }, [goalDate, now]);

  const startEdit = () => {
    setDraft(goalDate || "");
    setEditing(true);
  };

  const save = () => {
    setGoalDate(draft || null);
    saveGoal(draft || null);
    setEditing(false);
  };

  const clear = () => {
    setGoalDate(null);
    saveGoal(null);
    setEditing(false);
  };

  return (
    <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-500 p-5 text-white shadow-lg">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-10 left-1/4 h-28 w-28 rounded-full bg-yellow-300 blur-3xl" />
      </div>
      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/80">
            <Flag className="h-3.5 w-3.5" />
            Meta del examen IELTS
          </div>
          {goalDate && !editing && (
            <button
              onClick={startEdit}
              className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold transition hover:bg-white/25"
            >
              Editar
            </button>
          )}
        </div>

        {!goalDate || editing ? (
          <div className="mt-3 space-y-2">
            <p className="text-xs text-white/80">
              {editing ? "Elige tu fecha objetivo:" : "¿Cuándo planeas rendir el IELTS?"}
            </p>
            <Input
              type="date"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="border-white/30 bg-white/10 text-white placeholder:text-white/50 [color-scheme:dark]"
            />
            <div className="flex gap-2">
              {editing && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clear}
                  className="text-white/70 hover:bg-white/15 hover:text-white"
                >
                  <X className="mr-1 h-3.5 w-3.5" />
                  Quitar
                </Button>
              )}
              <Button
                size="sm"
                onClick={save}
                disabled={!draft}
                className="flex-1 bg-white text-violet-700 hover:bg-white/90"
              >
                <Target className="mr-1.5 h-3.5 w-3.5" />
                {goalDate ? "Guardar" : "Fijar meta"}
              </Button>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black tabular-nums leading-none">
                {isPast ? "0" : daysLeft}
              </span>
              <span className="text-sm font-medium text-white/80">
                {isPast ? "días vencido" : "días restantes"}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
              <Calendar className="h-3 w-3" />
              {new Date(goalDate + "T00:00:00").toLocaleDateString("es-CL", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
            {/* Progress bar */}
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-[10px] text-white/70">
                <span>Inicio del plan</span>
                <span>{pct}% completado</span>
                <span>Examen</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/20">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-yellow-300 to-amber-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
            {isPast && (
              <p className="mt-2 text-xs font-medium text-yellow-200">
                ¡Tu fecha pasó! Actualiza tu meta o rinde el examen cuanto antes. 💪
              </p>
            )}
          </motion.div>
        )}
      </div>
    </Card>
  );
}
