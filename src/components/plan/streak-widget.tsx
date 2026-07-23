"use client";

import { motion } from "framer-motion";
import { Flame, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { computeContext } from "@/lib/plan/achievements";
import type { ProgressState } from "@/lib/plan/types";

const MOTIVATION: { threshold: number; title: string; msg: string }[] = [
  { threshold: 0, title: "¡A empezar!", msg: "Completa tu primer día para encender la racha." },
  { threshold: 1, title: "¡Primer día!", msg: "Has empezado tu camino a Band 7." },
  { threshold: 3, title: "Constancia", msg: "3 días seguidos — el hábito empieza a formarse." },
  { threshold: 7, title: "Una semana entera", msg: "7 días consecutivos. ¡Imparable!" },
  { threshold: 14, title: "Dos semanas de fuego", msg: "El progreso se acumula. Sigue así." },
  { threshold: 21, title: "Hábito consolidado", msg: "21 días — el hábito ya es tuyo." },
  { threshold: 30, title: "Mes de fuego", msg: "30 días seguidos. ¡Eres una máquina!" },
  { threshold: 50, title: "Mitad del camino", msg: "50 días — ya no hay marcha atrás." },
  { threshold: 100, title: "Centurión", msg: "100 días de racha. Legendario." },
];

export function StreakWidget({ progress }: { progress: ProgressState }) {
  const ctx = computeContext(progress);
  const streak = ctx.streak;
  const daysCompleted = ctx.daysCompleted;

  const tier = [...MOTIVATION].reverse().find((m) => streak >= m.threshold) ?? MOTIVATION[0];
  const intensity = streak >= 30 ? "fire" : streak >= 7 ? "zap" : "off";

  return (
    <div className="relative overflow-hidden rounded-xl border border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50 p-3 dark:border-orange-900/50 dark:from-orange-950/30 dark:to-amber-950/20">
      {intensity !== "off" && (
        <div className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-orange-400/30 blur-xl" />
      )}
      <div className="relative flex items-center gap-3">
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-md",
            intensity === "fire"
              ? "bg-gradient-to-br from-orange-500 to-red-500 shadow-orange-500/30"
              : intensity === "zap"
              ? "bg-gradient-to-br from-amber-500 to-orange-500 shadow-amber-500/30"
              : "bg-gradient-to-br from-stone-400 to-stone-500"
          )}
        >
          {intensity === "zap" ? (
            <Zap className="h-6 w-6" fill="currentColor" />
          ) : (
            <Flame
              className={cn("h-6 w-6", intensity === "fire" && "animate-pulse")}
              fill={intensity === "fire" ? "currentColor" : "none"}
            />
          )}
        </motion.div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black tabular-nums leading-none">{streak}</span>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              racha
            </span>
          </div>
          <div className="truncate text-[11px] font-semibold text-orange-700 dark:text-orange-300">
            {tier.title}
          </div>
          <div className="truncate text-[10px] text-muted-foreground">{tier.msg}</div>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
        <span>{daysCompleted} días completados en total</span>
      </div>
    </div>
  );
}
