"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, RotateCcw, Timer, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { StudySession } from "@/lib/plan/types";

interface PomodoroTimerProps {
  open: boolean;
  onClose: () => void;
  onSessionComplete: (s: StudySession) => void;
  defaultLabel?: string;
  dayId?: string | null;
}

type Mode = "focus" | "break";
const FOCUS_MIN = 25;
const BREAK_MIN = 5;

export function PomodoroTimer({
  open,
  onClose,
  onSessionComplete,
  defaultLabel = "Sesión de estudio",
  dayId = null,
}: PomodoroTimerProps) {
  const [mode, setMode] = useState<Mode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_MIN * 60);
  const [running, setRunning] = useState(false);
  const [label, setLabel] = useState(defaultLabel);
  const [sessionsDone, setSessionsDone] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef<number | null>(null);

  const total = (mode === "focus" ? FOCUS_MIN : BREAK_MIN) * 60;

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          // session complete
          if (mode === "focus" && startRef.current) {
            const session: StudySession = {
              id: `s-${Date.now()}`,
              dayId,
              startedAt: new Date(startRef.current).toISOString(),
              durationSec: FOCUS_MIN * 60,
              label,
              completed: true,
            };
            onSessionComplete(session);
            setSessionsDone((n) => n + 1);
          }
          // switch mode
          const nextMode: Mode = mode === "focus" ? "break" : "focus";
          setMode(nextMode);
          setRunning(false);
          startRef.current = null;
          return nextMode === "focus" ? FOCUS_MIN * 60 : BREAK_MIN * 60;
        }
        return s - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, mode, label, dayId, onSessionComplete]);

  const start = () => {
    if (!running && startRef.current === null) {
      startRef.current = Date.now();
    }
    setRunning(true);
  };
  const pause = () => setRunning(false);
  const reset = () => {
    setRunning(false);
    startRef.current = null;
    setSecondsLeft(mode === "focus" ? FOCUS_MIN * 60 : BREAK_MIN * 60);
  };
  const switchMode = (m: Mode) => {
    setMode(m);
    setRunning(false);
    startRef.current = null;
    setSecondsLeft(m === "focus" ? FOCUS_MIN * 60 : BREAK_MIN * 60);
  };

  const pct = ((total - secondsLeft) / total) * 100;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  const accent =
    mode === "focus"
      ? { from: "#8b5cf6", to: "#ec4899", name: "violet" }
      : { from: "#10b981", to: "#14b8a6", name: "emerald" };

  // circle geometry
  const R = 110;
  const C = 2 * Math.PI * R;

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
            initial={{ scale: 0.95, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="relative z-10 w-full max-w-md"
          >
            <Card className="overflow-hidden border-0 shadow-2xl">
              <div
                className="relative px-5 py-4 text-white"
                style={{
                  background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                }}
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 rounded-full bg-white/20 p-1.5 text-white transition hover:bg-white/30"
                  aria-label="Cerrar"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/80">
                  <Timer className="h-3.5 w-3.5" />
                  Temporizador Pomodoro
                </div>
                <h3 className="mt-1 text-lg font-bold">
                  {mode === "focus" ? "Concentración" : "Descanso"}
                </h3>
              </div>

              <div className="p-6">
                {/* Mode tabs */}
                <div className="mb-5 flex gap-1 rounded-xl bg-muted p-1">
                  <button
                    onClick={() => switchMode("focus")}
                    className={cn(
                      "flex-1 rounded-lg px-3 py-1.5 text-sm font-semibold transition",
                      mode === "focus"
                        ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Focus 25'
                  </button>
                  <button
                    onClick={() => switchMode("break")}
                    className={cn(
                      "flex-1 rounded-lg px-3 py-1.5 text-sm font-semibold transition",
                      mode === "break"
                        ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Break 5'
                  </button>
                </div>

                {/* Circular timer */}
                <div className="relative mx-auto mb-5 flex h-64 w-64 items-center justify-center">
                  <svg width="256" height="256" className="-rotate-90">
                    <defs>
                      <linearGradient id="pomo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={accent.from} />
                        <stop offset="100%" stopColor={accent.to} />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="128"
                      cy="128"
                      r={R}
                      fill="none"
                      strokeWidth="12"
                      className="text-muted-foreground/10"
                      stroke="currentColor"
                    />
                    <motion.circle
                      cx="128"
                      cy="128"
                      r={R}
                      fill="none"
                      strokeWidth="12"
                      stroke="url(#pomo-grad)"
                      strokeLinecap="round"
                      strokeDasharray={C}
                      animate={{ strokeDashoffset: C * (1 - pct / 100) }}
                      transition={{ duration: 0.5, ease: "linear" }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-5xl font-black tabular-nums tracking-tight">
                      {mm}:{ss}
                    </span>
                    <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {mode === "focus" ? "concéntrate" : "relájate"}
                    </span>
                    {sessionsDone > 0 && (
                      <span className="mt-1 text-[11px] text-muted-foreground">
                        {sessionsDone} sesión{sessionsDone !== 1 ? "es" : ""} hoy
                      </span>
                    )}
                  </div>
                </div>

                {/* Label input */}
                <input
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="¿En qué estás trabajando?"
                  className="mb-4 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                />

                {/* Controls */}
                <div className="flex gap-2">
                  {!running ? (
                    <Button
                      onClick={start}
                      className="flex-1 text-white"
                      style={{
                        background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                      }}
                    >
                      <Play className="mr-2 h-4 w-4" />
                      Iniciar
                    </Button>
                  ) : (
                    <Button onClick={pause} variant="outline" className="flex-1">
                      <Pause className="mr-2 h-4 w-4" />
                      Pausar
                    </Button>
                  )}
                  <Button onClick={reset} variant="outline" size="icon">
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>

                <p className="mt-3 text-center text-[11px] text-muted-foreground">
                  {mode === "focus"
                    ? "25 min de estudio enfocado, luego 5 min de descanso."
                    : "Tómate un descanso real. Levántate, estírate, hidrátate."}
                </p>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
