"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Lock, Star, Trophy, X } from "lucide-react";
import { useMemo } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
  TIER_META,
  computeAchievements,
} from "@/lib/plan/achievements";
import type { Achievement, ProgressState } from "@/lib/plan/types";

interface AchievementsModalProps {
  open: boolean;
  onClose: () => void;
  progress: ProgressState;
}

const TIER_ORDER: Achievement["tier"][] = ["platinum", "gold", "silver", "bronze"];

export function AchievementsModal({ open, onClose, progress }: AchievementsModalProps) {
  const achievements = useMemo(() => computeAchievements(progress), [progress]);
  const unlocked = achievements.filter((a) => a.unlocked);
  const total = achievements.length;
  const pct = total ? Math.round((unlocked.length / total) * 100) : 0;

  const byTier = TIER_ORDER.map((tier) => ({
    tier,
    items: achievements.filter((a) => a.tier === tier),
  }));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="relative z-10 w-full max-w-3xl"
          >
            <div className="overflow-hidden rounded-3xl border-0 bg-card shadow-2xl">
              {/* Header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-500 p-6 text-white">
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-16 left-1/3 h-32 w-32 rounded-full bg-yellow-300/30 blur-2xl" />
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 rounded-full bg-white/20 p-1.5 text-white transition hover:bg-white/30"
                  aria-label="Cerrar"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="relative flex items-center gap-4">
                  <motion.div
                    initial={{ rotate: -20, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur"
                  >
                    <Trophy className="h-7 w-7" />
                  </motion.div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-white/80">
                      Logros y medallas
                    </div>
                    <h2 className="text-2xl font-black">Tu colección</h2>
                    <p className="mt-0.5 text-sm text-white/85">
                      {unlocked.length} de {total} desbloqueados · {pct}% completado
                    </p>
                  </div>
                </div>
                {/* progress bar */}
                <div className="relative mt-4 h-2 overflow-hidden rounded-full bg-white/20">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-yellow-300 to-amber-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </div>

              <ScrollArea className="max-h-[65vh] notion-scroll">
                <div className="space-y-5 p-5 sm:p-6">
                  {byTier.map(({ tier, items }) => {
                    const meta = TIER_META[tier];
                    const tierUnlocked = items.filter((i) => i.unlocked).length;
                    return (
                      <div key={tier}>
                        <div className="mb-2 flex items-center gap-2">
                          <span
                            className={cn(
                              "inline-flex h-7 items-center gap-1.5 rounded-full bg-gradient-to-r px-3 text-xs font-bold uppercase tracking-wider text-white",
                              meta.grad
                            )}
                          >
                            <Star className="h-3 w-3" />
                            {meta.label}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {tierUnlocked}/{items.length}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {items.map((a) => (
                            <AchievementCard key={a.id} ach={a} />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AchievementCard({ ach }: { ach: Achievement }) {
  const meta = TIER_META[ach.tier];
  const pct = ach.goal ? Math.min(100, Math.round((ach.progress / ach.goal) * 100)) : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -2 }}
      className={cn(
        "relative flex items-center gap-3 overflow-hidden rounded-2xl border p-3 transition",
        ach.unlocked
          ? cn("border-transparent ring-2", meta.bg, meta.ring)
          : "border-border bg-muted/30 opacity-80"
      )}
    >
      {ach.unlocked && (
        <div
          className={cn(
            "pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gradient-to-br opacity-20 blur-xl",
            meta.grad
          )}
        />
      )}
      <div
        className={cn(
          "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl",
          ach.unlocked
            ? cn("bg-gradient-to-br text-white shadow-lg", meta.grad, meta.glow)
            : "bg-muted grayscale"
        )}
      >
        {ach.unlocked ? (
          <span>{ach.icon}</span>
        ) : (
          <Lock className="h-5 w-5 text-muted-foreground" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <h4 className={cn("truncate text-sm font-bold", !ach.unlocked && "text-muted-foreground")}>
            {ach.title}
          </h4>
        </div>
        <p className="truncate text-xs text-muted-foreground">{ach.description}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            <motion.div
              className={cn("h-full rounded-full bg-gradient-to-r", meta.grad)}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.6 }}
            />
          </div>
          <span className="shrink-0 text-[10px] font-semibold tabular-nums text-muted-foreground">
            {ach.progress}/{ach.goal}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
