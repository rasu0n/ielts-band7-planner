"use client";

import { motion } from "framer-motion";
import { Check, Flag, Plane } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { computeContext } from "@/lib/plan/achievements";
import { getAllMonths } from "@/lib/plan/plan-index";
import type { ProgressState } from "@/lib/plan/types";

interface MilestoneRoadmapProps {
  progress: ProgressState;
}

interface Milestone {
  cefr: string;
  band: string;
  label: string;
  monthRange: string;
  color: string;
  grad: string;
}

const MILESTONES: Milestone[] = [
  {
    cefr: "A2",
    band: "Band 4",
    label: "Sobrevivencia",
    monthRange: "Mes 1–2",
    color: "text-emerald-600 dark:text-emerald-400",
    grad: "from-emerald-500 to-teal-500",
  },
  {
    cefr: "B1",
    band: "Band 5",
    label: "Independencia",
    monthRange: "Mes 3–5",
    color: "text-amber-600 dark:text-amber-400",
    grad: "from-amber-500 to-orange-500",
  },
  {
    cefr: "B1+",
    band: "Band 5.5",
    label: "Expansión",
    monthRange: "Mes 6–7",
    color: "text-orange-600 dark:text-orange-400",
    grad: "from-orange-500 to-rose-500",
  },
  {
    cefr: "B2",
    band: "Band 6",
    label: "Complejidad",
    monthRange: "Mes 8–9",
    color: "text-rose-600 dark:text-rose-400",
    grad: "from-rose-500 to-pink-500",
  },
  {
    cefr: "B2+",
    band: "Band 6.5",
    label: "Maestría",
    monthRange: "Mes 10–11",
    color: "text-violet-600 dark:text-violet-400",
    grad: "from-violet-500 to-fuchsia-500",
  },
  {
    cefr: "Band 7",
    band: "Band 7",
    label: "¡Meta alcanzada! 🇨🇦",
    monthRange: "Mes 12",
    color: "text-fuchsia-600 dark:text-fuchsia-400",
    grad: "from-fuchsia-500 to-purple-600",
  },
];

export function MilestoneRoadmap({ progress }: MilestoneRoadmapProps) {
  const ctx = computeContext(progress);
  const overallPct = ctx.overallPct;
  const monthsDone = ctx.monthsCompleted;

  // Determine current milestone index based on months completed
  // 0-2 months → milestone 0; 3-5 → 1; 6-7 → 2; 8-9 → 3; 10-11 → 4; 12 → 5
  const currentIdx =
    monthsDone >= 12 ? 5 :
    monthsDone >= 10 ? 4 :
    monthsDone >= 8 ? 3 :
    monthsDone >= 6 ? 2 :
    monthsDone >= 3 ? 1 :
    0;

  return (
    <Card className="overflow-hidden p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <Plane className="h-4 w-4 text-violet-500" />
            Tu viaje a Band 7
          </h3>
          <p className="text-xs text-muted-foreground">
            Hitos CEFR · {monthsDone} de 12 meses completados · {overallPct}% general
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-black text-gradient bg-gradient-to-r from-violet-600 to-fuchsia-600">
            {MILESTONES[currentIdx].cefr}
          </div>
          <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
            nivel actual
          </div>
        </div>
      </div>

      {/* Horizontal journey */}
      <div className="relative">
        {/* Progress line background */}
        <div className="absolute left-0 right-0 top-5 h-1 rounded-full bg-muted" />
        {/* Progress line fill */}
        <motion.div
          className="absolute left-0 top-5 h-1 rounded-full bg-gradient-to-r from-emerald-500 via-amber-500 via-rose-500 to-fuchsia-500"
          initial={{ width: 0 }}
          animate={{ width: `${(currentIdx / (MILESTONES.length - 1)) * 100}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        {/* Milestone dots */}
        <div className="relative flex justify-between">
          {MILESTONES.map((m, i) => {
            const reached = i <= currentIdx;
            const isCurrent = i === currentIdx;
            return (
              <div
                key={i}
                className="flex flex-col items-center"
                style={{ width: `${100 / MILESTONES.length}%` }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                  className={cn(
                    "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-sm transition",
                    reached
                      ? cn("border-transparent bg-gradient-to-br text-white", m.grad)
                      : "border-muted bg-background text-muted-foreground",
                    isCurrent && "ring-4 ring-violet-500/30"
                  )}
                >
                  {reached ? (
                    i === MILESTONES.length - 1 ? (
                      <Flag className="h-5 w-5" />
                    ) : (
                      <Check className="h-5 w-5" strokeWidth={3} />
                    )
                  ) : (
                    <span className="text-xs font-bold">{i + 1}</span>
                  )}
                  {isCurrent && (
                    <motion.span
                      className="absolute -inset-1 rounded-full border-2 border-violet-500"
                      animate={{ opacity: [0.4, 0, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.div>

                {/* Label below */}
                <div className="mt-2 text-center">
                  <div
                    className={cn(
                      "text-xs font-bold",
                      reached ? m.color : "text-muted-foreground/60"
                    )}
                  >
                    {m.cefr}
                  </div>
                  <div className="text-[10px] text-muted-foreground">{m.band}</div>
                  <div
                    className={cn(
                      "mt-0.5 hidden text-[10px] sm:block",
                      reached ? "text-foreground/80" : "text-muted-foreground/50"
                    )}
                  >
                    {m.label}
                  </div>
                  <div className="text-[9px] text-muted-foreground/60">
                    {m.monthRange}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Current milestone callout */}
      <div className="mt-4 rounded-xl border bg-gradient-to-br from-violet-50 to-fuchsia-50 p-3 dark:from-violet-950/30 dark:to-fuchsia-950/30">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br text-white",
              MILESTONES[currentIdx].grad
            )}
          >
            {currentIdx === MILESTONES.length - 1 ? (
              <Flag className="h-4 w-4" />
            ) : (
              <Check className="h-4 w-4" strokeWidth={3} />
            )}
          </span>
          <div className="flex-1">
            <div className="text-sm font-bold">
              Estás en: {MILESTONES[currentIdx].cefr} ·{" "}
              {MILESTONES[currentIdx].label}
            </div>
            <div className="text-xs text-muted-foreground">
              {currentIdx < MILESTONES.length - 1 ? (
                <>
                  Siguiente meta:{" "}
                  <span className="font-semibold">
                    {MILESTONES[currentIdx + 1].cefr} · {MILESTONES[currentIdx + 1].band}
                  </span>{" "}
                  ({MILESTONES[currentIdx + 1].monthRange})
                </>
              ) : (
                "¡Felicidades! Has alcanzado tu meta de Band 7. 🎉"
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
