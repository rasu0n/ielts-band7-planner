"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { computeAchievements } from "@/lib/plan/achievements";
import type { ProgressState } from "@/lib/plan/types";
import { useConfetti } from "./use-confetti";

/**
 * Watches progress for newly-unlocked achievements and fires a celebration
 * (confetti + toast with the badge). Tracks which achievement ids have already
 * been celebrated in this session to avoid double-firing.
 */
export function useAchievementCelebration(progress: ProgressState) {
  const { burst } = useConfetti();
  const celebratedRef = useRef<Set<string>>(new Set());
  const firstRunRef = useRef(true);

  useEffect(() => {
    const achievements = computeAchievements(progress);
    if (firstRunRef.current) {
      // On first run, mark all already-unlocked as celebrated (don't fire on load)
      achievements.forEach((a) => {
        if (a.unlocked) celebratedRef.current.add(a.id);
      });
      firstRunRef.current = false;
      return;
    }
    const newlyUnlocked = achievements.filter(
      (a) => a.unlocked && !celebratedRef.current.has(a.id)
    );
    if (newlyUnlocked.length === 0) return;

    // Celebrate the first new one prominently; queue the rest as toasts
    newlyUnlocked.forEach((a, idx) => {
      celebratedRef.current.add(a.id);
      if (idx === 0) {
        // Big celebration with confetti
        burst({ count: 120 });
        toast.success(`¡Logro desbloqueado! ${a.icon}`, {
          description: `${a.title} — ${a.description}`,
          duration: 5000,
        });
      } else {
        toast.success(`¡Logro desbloqueado! ${a.icon}`, {
          description: a.title,
          duration: 4000,
        });
      }
    });
  }, [progress, burst]);
}
