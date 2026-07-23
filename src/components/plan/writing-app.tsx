"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  FileText,
  PenLine,
  RefreshCw,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface WritingAppProps {
  open: boolean;
  onClose: () => void;
}

interface Prompt {
  id: string;
  type: "Task 1 GT" | "Task 2";
  prompt: string;
  minWords: number;
  minutes: number;
  checklist: string[];
}

const PROMPTS: Prompt[] = [
  {
    id: "p1",
    type: "Task 1 GT",
    prompt:
      "You recently moved to a new apartment in Toronto. Write a letter to your friend back home describing your new place, the neighborhood, and how you are settling in.",
    minWords: 150,
    minutes: 20,
    checklist: [
      "Saludo informal apropiado",
      "Describe el apartamento (3+ detalles)",
      "Menciona el vecindario",
      "Explica cómo te estás adaptando",
      "Cierre informal",
      "≥150 palabras",
    ],
  },
  {
    id: "p2",
    type: "Task 2",
    prompt:
      "Some people believe that living in a big city is the best way to experience a new country. Others prefer smaller towns. Discuss both views and give your own opinion.",
    minWords: 250,
    minutes: 40,
    checklist: [
      "Introducción con tesis clara",
      "Body 1: ventajas de la ciudad (1 idea + ejemplo)",
      "Body 2: ventajas de towns (1 idea + ejemplo)",
      "Opinión personal argumentada",
      "Conclusión que resume",
      "≥250 palabras",
      "Estructuras complejas (condicionales, relatives)",
    ],
  },
  {
    id: "p3",
    type: "Task 1 GT",
    prompt:
      "You want to apply for a part-time job at a local coffee shop. Write a letter to the manager expressing your interest, describing your relevant experience, and explaining your availability.",
    minWords: 150,
    minutes: 20,
    checklist: [
      "Saludo formal (Dear Manager,)",
      "Expresa interés en el puesto",
      "Describe experiencia relevante",
      "Menciona disponibilidad",
      "Cierre formal (Yours sincerely,)",
      "≥150 palabras",
    ],
  },
  {
    id: "p4",
    type: "Task 2",
    prompt:
      "In many countries, immigrants are encouraged to learn the local language. Do you think language learning should be mandatory for immigrants? Give reasons for your answer.",
    minWords: 250,
    minutes: 40,
    checklist: [
      "Tesis clara en la introducción",
      "Body 1: argumento a favor con ejemplo",
      "Body 2: contra-argumento o matiz",
      "Tu postura personal justificada",
      "Conclusión",
      "≥250 palabras",
      "Vocabulario formal (obtain, significant, therefore)",
    ],
  },
  {
    id: "p5",
    type: "Task 1 GT",
    prompt:
      "You had a problem with a product you bought online. Write an email to the customer service department explaining the issue, saying what you expect them to do, and giving any relevant details.",
    minWords: 150,
    minutes: 20,
    checklist: [
      "Tono firme pero cortés",
      "Describe el producto y el problema",
      "Número de orden / fecha",
      "Qué esperas (reembolso/reemplazo)",
      "Plazo para responder",
      "≥150 palabras",
    ],
  },
  {
    id: "p6",
    type: "Task 2",
    prompt:
      "Some people think that the best way to prepare for the IELTS exam is to take intensive courses. Others believe self-study is more effective. Discuss both sides and give your opinion.",
    minWords: 250,
    minutes: 40,
    checklist: [
      "Parafrasea el tema en la intro",
      "Body 1: beneficios de cursos intensivos",
      "Body 2: beneficios de self-study",
      "Tu opinión con razón",
      "Conclusión equilibrada",
      "≥250 palabras",
      "Linkers (However, On the other hand, Therefore)",
    ],
  },
];

export function WritingApp({ open, onClose }: WritingAppProps) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const prompt = PROMPTS[idx];
  const wordCount = useMemo(
    () => (text.trim() ? text.trim().split(/\s+/).length : 0),
    [text]
  );
  const wordPct = Math.min(100, Math.round((wordCount / prompt.minWords) * 100));
  const timePct = running
    ? ((prompt.minutes * 60 - secondsLeft) / (prompt.minutes * 60)) * 100
    : 0;

  // Timer
  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const startTimer = () => {
    if (secondsLeft === 0) setSecondsLeft(prompt.minutes * 60);
    setRunning(true);
  };
  const pauseTimer = () => setRunning(false);
  const resetTimer = () => {
    setRunning(false);
    setSecondsLeft(0);
  };

  const switchPrompt = (dir: number) => {
    setIdx((i) => (i + dir + PROMPTS.length) % PROMPTS.length);
    setText("");
    setChecklist({});
    setRunning(false);
    setSecondsLeft(0);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const timeUp = secondsLeft === 0 && running === false && text.length > 0;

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
            className="relative z-10 w-full max-w-3xl"
          >
            <Card className="overflow-hidden border-0 shadow-2xl">
              <div className="relative bg-gradient-to-br from-fuchsia-600 via-pink-600 to-rose-600 px-5 py-4 text-white">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 rounded-full bg-white/20 p-1.5 text-white transition hover:bg-white/30"
                  aria-label="Cerrar"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/80">
                  <PenLine className="h-3.5 w-3.5" />
                  Writing Practice
                </div>
                <h3 className="mt-1 text-lg font-bold">
                  {prompt.type} · {prompt.minWords} palabras · {prompt.minutes} min
                </h3>
              </div>

              <div className="grid gap-4 p-5 sm:p-6 md:grid-cols-5">
                {/* Left: prompt + timer + checklist */}
                <div className="space-y-3 md:col-span-2">
                  <div className="rounded-xl border border-fuchsia-200 bg-fuchsia-50/50 p-3 dark:border-fuchsia-900 dark:bg-fuchsia-950/20">
                    <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-fuchsia-700 dark:text-fuchsia-300">
                      <FileText className="h-3 w-3" />
                      Enunciado
                    </div>
                    <p className="text-xs leading-relaxed text-foreground">
                      {prompt.prompt}
                    </p>
                  </div>

                  {/* Timer */}
                  <div className="rounded-xl border p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        Tiempo
                      </span>
                      <span
                        className={cn(
                          "text-2xl font-black tabular-nums",
                          secondsLeft === 0 && text.length > 0
                            ? "text-rose-500"
                            : secondsLeft < 60 && running
                            ? "text-amber-500"
                            : "text-foreground"
                        )}
                      >
                        {mm}:{ss}
                      </span>
                    </div>
                    <Progress value={timePct} className="mb-2 h-1.5" />
                    <div className="flex gap-1">
                      {!running ? (
                        <Button
                          size="sm"
                          onClick={startTimer}
                          className="flex-1 bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white hover:from-fuchsia-700 hover:to-pink-700"
                        >
                          {secondsLeft === 0 ? "Iniciar" : "Continuar"}
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={pauseTimer}
                          className="flex-1"
                        >
                          Pausar
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" onClick={resetTimer} className="px-2">
                        <RefreshCw className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  {/* Checklist */}
                  <div className="rounded-xl border p-3">
                    <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                      Checklist de autoevaluación
                    </div>
                    <div className="space-y-1">
                      {prompt.checklist.map((item, i) => (
                        <button
                          key={i}
                          onClick={() =>
                            setChecklist((c) => ({ ...c, [i]: !c[i] }))
                          }
                          className={cn(
                            "flex w-full items-start gap-1.5 rounded-md px-1.5 py-1 text-left text-[11px] transition",
                            checklist[i]
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-muted-foreground hover:bg-muted/50"
                          )}
                        >
                          <CheckCircle2
                            className={cn(
                              "mt-0.5 h-3 w-3 shrink-0",
                              checklist[i] ? "text-emerald-500" : "text-muted-foreground/40"
                            )}
                            fill={checklist[i] ? "currentColor" : "none"}
                          />
                          <span className={cn(checklist[i] && "line-through")}>
                            {item}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Nav */}
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => switchPrompt(-1)}
                      className="flex-1"
                    >
                      ← Anterior
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => switchPrompt(1)}
                      className="flex-1"
                    >
                      Siguiente →
                    </Button>
                  </div>
                </div>

                {/* Right: writing area */}
                <div className="md:col-span-3">
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-xs font-semibold text-muted-foreground">
                      Tu respuesta
                    </label>
                    <div className="flex items-center gap-3 text-xs">
                      <span
                        className={cn(
                          "font-bold tabular-nums",
                          wordCount >= prompt.minWords
                            ? "text-emerald-600"
                            : "text-muted-foreground"
                        )}
                      >
                        {wordCount}
                      </span>
                      <span className="text-muted-foreground">/ {prompt.minWords} palabras</span>
                    </div>
                  </div>
                  <Progress
                    value={wordPct}
                    className="mb-2 h-1.5"
                  />
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Escribe tu respuesta aquí…"
                    rows={16}
                    className="w-full resize-none rounded-xl border-2 border-fuchsia-200 bg-background px-3 py-2.5 text-sm leading-relaxed outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 dark:border-fuchsia-900"
                  />
                  {wordCount >= prompt.minWords && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs dark:border-emerald-900 dark:bg-emerald-950/30"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-emerald-700 dark:text-emerald-300">
                        ¡Meta de palabras alcanzada! Revisa el checklist antes de terminar.
                      </span>
                    </motion.div>
                  )}
                  {timeUp && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-2 flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs dark:border-rose-900 dark:bg-rose-950/30"
                    >
                      <Clock className="h-3.5 w-3.5 text-rose-500" />
                      <span className="text-rose-700 dark:text-rose-300">
                        ¡Tiempo agotado! Practica gestionar mejor tu tiempo.
                      </span>
                    </motion.div>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
