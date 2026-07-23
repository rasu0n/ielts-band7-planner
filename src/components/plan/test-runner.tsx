"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Target,
  X,
  XCircle,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { getQuestion } from "@/lib/plan/plan-index";
import type { Question, TestResult } from "@/lib/plan/types";

interface TestRunnerProps {
  open: boolean;
  onClose: () => void;
  testId: string;
  title: string;
  description: string;
  questionIds: string[];
  variant: "weekly" | "monthly";
  previousResult?: TestResult;
  onComplete: (result: TestResult) => void;
}

type Phase = "intro" | "quiz" | "review" | "done";

export function TestRunner({
  open,
  onClose,
  testId,
  title,
  description,
  questionIds,
  variant,
  previousResult,
  onComplete,
}: TestRunnerProps) {
  const questions = useMemo<Question[]>(
    () =>
      questionIds
        .map((id) => getQuestion(id))
        .filter((q): q is Question => !!q),
    [questionIds]
  );

  const [phase, setPhase] = useState<Phase>("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const reset = useCallback(() => {
    setPhase("intro");
    setCurrent(0);
    setAnswers([]);
    setSelected(null);
    setRevealed(false);
  }, []);

  const start = useCallback(() => {
    reset();
    setPhase("quiz");
  }, [reset]);

  const total = questions.length;
  const q = questions[current];

  const score = useMemo(
    () => answers.reduce((acc, a, i) => acc + (a === questions[i]?.answer ? 1 : 0), 0),
    [answers, questions]
  );

  const handleConfirm = useCallback(() => {
    if (selected === null || !q) return;
    setRevealed(true);
  }, [selected, q]);

  const handleNext = useCallback(() => {
    if (!q || selected === null) return;
    const newAnswers = [...answers, selected];
    setAnswers(newAnswers);
    setSelected(null);
    setRevealed(false);
    if (current + 1 >= total) {
      const finalScore =
        newAnswers.reduce(
          (acc, a, i) => acc + (a === questions[i]?.answer ? 1 : 0),
          0
        );
      const result: TestResult = {
        testId,
        score: finalScore,
        total,
        date: new Date().toISOString(),
        answers: newAnswers,
      };
      onComplete(result);
      setPhase("done");
    } else {
      setCurrent((c) => c + 1);
      setPhase("quiz");
    }
  }, [q, selected, answers, current, total, questions, testId, onComplete]);

  const pct = total ? Math.round((score / total) * 100) : 0;
  const passed = pct >= 70;
  const accent =
    variant === "weekly"
      ? { from: "#8b5cf6", to: "#a855f7", name: "violet" }
      : { from: "#f43f5e", to: "#ec4899", name: "rose" };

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
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="relative z-10 w-full max-w-2xl"
          >
            <Card className="overflow-hidden border-0 shadow-2xl">
              {/* Header */}
              <div
                className="relative px-5 py-4 text-white sm:px-6"
                style={{
                  background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                }}
              >
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 rounded-full bg-white/20 p-1.5 text-white transition hover:bg-white/30"
                  aria-label="Cerrar"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/80">
                  <Target className="h-3.5 w-3.5" />
                  {variant === "weekly" ? "Test Semanal" : "Prueba Mensual"}
                </div>
                <h3 className="mt-1 text-lg font-bold sm:text-xl">{title}</h3>
                {phase === "intro" && (
                  <p className="mt-1 text-sm text-white/85">{description}</p>
                )}
              </div>

              {/* Body */}
              <ScrollArea className="max-h-[70vh]">
                <div className="p-5 sm:p-6">
                  <AnimatePresence mode="wait">
                    {/* INTRO */}
                    {phase === "intro" && (
                      <motion.div
                        key="intro"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-3 gap-3">
                          <Stat label="Preguntas" value={String(total)} icon={<Target className="h-4 w-4" />} />
                          <Stat
                            label="Duración"
                            value={`${variant === "weekly" ? "20" : "45"} min`}
                            icon={<Sparkles className="h-4 w-4" />}
                          />
                          <Stat
                            label="Aprobación"
                            value="70%"
                            icon={<Award className="h-4 w-4" />}
                          />
                        </div>
                        {previousResult && (
                          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm dark:border-amber-900 dark:bg-amber-950/40">
                            <span className="font-medium text-amber-800 dark:text-amber-300">
                              Último intento:
                            </span>{" "}
                            <span className="text-amber-700 dark:text-amber-200">
                              {previousResult.score}/{previousResult.total} (
                              {Math.round(
                                (previousResult.score / previousResult.total) * 100
                              )}
                              %)
                            </span>
                          </div>
                        )}
                        <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
                          <p className="mb-2 font-medium text-foreground">
                            Instrucciones
                          </p>
                          <ul className="list-disc space-y-1 pl-5">
                            <li>Selecciona una opción y confirma para ver la explicación.</li>
                            <li>Cada respuesta correcta suma 1 punto.</li>
                            <li>Al final verás tu puntaje y recomendaciones.</li>
                            <li>Puedes repetir el test las veces que quieras.</li>
                          </ul>
                        </div>
                        <Button
                          onClick={start}
                          className="w-full text-white"
                          style={{
                            background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                          }}
                        >
                          Comenzar test
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </motion.div>
                    )}

                    {/* QUIZ */}
                    {phase === "quiz" && q && (
                      <motion.div
                        key={`quiz-${current}`}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-muted-foreground">
                            Pregunta {current + 1} de {total}
                          </span>
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                              "bg-violet-100 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
                            )}
                          >
                            {q.skill} · {q.topic}
                          </span>
                        </div>
                        <Progress
                          value={((current + (revealed ? 1 : 0)) / total) * 100}
                          className="h-1.5"
                        />
                        <h4 className="text-base font-semibold leading-snug sm:text-lg">
                          {q.prompt}
                        </h4>
                        <div className="space-y-2">
                          {q.options.map((opt, i) => {
                            const isSelected = selected === i;
                            const isCorrect = q.answer === i;
                            const showState = revealed;
                            return (
                              <button
                                key={i}
                                disabled={revealed}
                                onClick={() => setSelected(i)}
                                className={cn(
                                  "flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm transition card-hover",
                                  !revealed &&
                                    isSelected &&
                                    "border-violet-500 bg-violet-50 dark:bg-violet-950/40",
                                  !revealed &&
                                    !isSelected &&
                                    "border-border hover:border-violet-300 hover:bg-muted/50",
                                  showState && isCorrect &&
                                    "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40",
                                  showState && isSelected && !isCorrect &&
                                    "border-rose-500 bg-rose-50 dark:bg-rose-950/40",
                                  showState && !isCorrect && !isSelected &&
                                    "border-border opacity-60"
                                )}
                              >
                                <span
                                  className={cn(
                                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                                    !revealed && isSelected &&
                                      "border-violet-500 bg-violet-500 text-white",
                                    !revealed && !isSelected && "border-muted-foreground/30",
                                    showState && isCorrect && "border-emerald-500 bg-emerald-500 text-white",
                                    showState && isSelected && !isCorrect && "border-rose-500 bg-rose-500 text-white",
                                    showState && !isCorrect && !isSelected && "border-muted-foreground/20"
                                  )}
                                >
                                  {showState && isCorrect ? (
                                    <CheckCircle2 className="h-4 w-4" />
                                  ) : showState && isSelected && !isCorrect ? (
                                    <XCircle className="h-4 w-4" />
                                  ) : (
                                    String.fromCharCode(65 + i)
                                  )}
                                </span>
                                <span className="flex-1">{opt}</span>
                              </button>
                            );
                          })}
                        </div>

                        <AnimatePresence>
                          {revealed && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div
                                className={cn(
                                  "flex gap-3 rounded-xl border p-3 text-sm",
                                  selected === q.answer
                                    ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30"
                                    : "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30"
                                )}
                              >
                                <Lightbulb
                                  className={cn(
                                    "h-5 w-5 shrink-0",
                                    selected === q.answer
                                      ? "text-emerald-600"
                                      : "text-amber-600"
                                  )}
                                />
                                <div>
                                  <p className="font-semibold">
                                    {selected === q.answer
                                      ? "¡Correcto!"
                                      : "Respuesta correcta:"}
                                  </p>
                                  <p className="mt-0.5 text-muted-foreground">
                                    {q.explanation}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="flex gap-2 pt-1">
                          {!revealed ? (
                            <Button
                              onClick={handleConfirm}
                              disabled={selected === null}
                              className="flex-1"
                            >
                              Confirmar respuesta
                            </Button>
                          ) : (
                            <Button
                              onClick={handleNext}
                              className="flex-1 text-white"
                              style={{
                                background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                              }}
                            >
                              {current + 1 >= total ? "Ver resultados" : "Siguiente"}
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {/* DONE */}
                    {phase === "done" && (
                      <motion.div
                        key="done"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-5 text-center"
                      >
                        <motion.div
                          initial={{ scale: 0, rotate: -30 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                          className={cn(
                            "mx-auto flex h-20 w-20 items-center justify-center rounded-full text-white",
                            passed ? "bg-emerald-500" : "bg-amber-500"
                          )}
                        >
                          {passed ? (
                            <Award className="h-10 w-10" />
                          ) : (
                            <RotateCcw className="h-10 w-10" />
                          )}
                        </motion.div>
                        <div>
                          <h3 className="text-2xl font-bold">
                            {passed ? "¡Excelente trabajo!" : "¡Sigue practicando!"}
                          </h3>
                          <p className="mt-1 text-muted-foreground">
                            {passed
                              ? "Alcanzaste el objetivo. ¡Vamos por más!"
                              : "Repasa los temas y vuelve a intentarlo."}
                          </p>
                        </div>
                        <div className="mx-auto inline-flex items-baseline gap-1">
                          <span
                            className="text-5xl font-black tabular-nums"
                            style={{
                              background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                              WebkitBackgroundClip: "text",
                              backgroundClip: "text",
                              color: "transparent",
                            }}
                          >
                            {score}
                          </span>
                          <span className="text-2xl font-semibold text-muted-foreground">
                            / {total}
                          </span>
                          <span className="ml-2 text-lg font-semibold text-muted-foreground">
                            ({pct}%)
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          <Stat
                            label="Correctas"
                            value={String(score)}
                            icon={<CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                          />
                          <Stat
                            label="Incorrectas"
                            value={String(total - score)}
                            icon={<XCircle className="h-4 w-4 text-rose-500" />}
                          />
                          <Stat
                            label="Nivel"
                            value={passed ? "✓ Aprobado" : "Reintentar"}
                            icon={<Target className="h-4 w-4 text-violet-500" />}
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" onClick={reset} className="flex-1">
                            <RotateCcw className="mr-2 h-4 w-4" />
                            Repetir
                          </Button>
                          <Button onClick={onClose} className="flex-1">
                            Cerrar
                            <ChevronRight className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollArea>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Stat({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-card p-3 text-center">
      <div className="mb-1 flex items-center justify-center">{icon}</div>
      <div className="text-lg font-bold tabular-nums">{value}</div>
      <div className="text-[11px] uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
