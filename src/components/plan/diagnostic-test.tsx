"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Flag,
  Gauge,
  PartyPopper,
  Plane,
  RotateCcw,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { getQuestionMap, getPlan } from "@/lib/plan/plan-index";
import type { MonthPlan, Question } from "@/lib/plan/types";

interface DiagnosticTestProps {
  open: boolean;
  onClose: () => void;
  onComplete: (result: DiagnosticResult) => void;
}

export interface DiagnosticResult {
  cefr: string;
  bandEstimate: string;
  recommendedMonthId: string;
  recommendedMonthNumber: number;
  score: number;
  total: number;
  perMonth: { monthIndex: number; correct: number; total: number }[];
}

type Phase = "intro" | "quiz" | "done";

// One question per month (12 total) — sampled deterministically
function buildDiagnosticQuestions(): Question[] {
  const plan = getPlan();
  const qmap = getQuestionMap();
  const months = plan.trimesters.flatMap((t) => t.months);
  const out: Question[] = [];
  for (const m of months) {
    const pool = Array.from(qmap.values()).filter((q) => q.monthIndex === m.index);
    if (pool.length > 0) {
      // pick middle question for stability
      out.push(pool[Math.floor(pool.length / 2)]);
    }
  }
  return out;
}

export function DiagnosticTest({ open, onClose, onComplete }: DiagnosticTestProps) {
  const questions = useMemo(() => buildDiagnosticQuestions(), []);
  const [phase, setPhase] = useState<Phase>("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const reset = () => {
    setPhase("intro");
    setCurrent(0);
    setAnswers([]);
    setSelected(null);
    setRevealed(false);
  };

  const total = questions.length;
  const q = questions[current];

  const perMonth = useMemo(() => {
    const map = new Map<number, { correct: number; total: number }>();
    questions.forEach((qq, i) => {
      const acc = map.get(qq.monthIndex) ?? { correct: 0, total: 0 };
      acc.total += 1;
      if (answers[i] === qq.answer) acc.correct += 1;
      map.set(qq.monthIndex, acc);
    });
    return Array.from(map.entries())
      .map(([monthIndex, v]) => ({ monthIndex, ...v }))
      .sort((a, b) => a.monthIndex - b.monthIndex);
  }, [answers, questions]);

  const score = perMonth.reduce((acc, m) => acc + m.correct, 0);

  const handleConfirm = () => {
    if (selected === null || !q) return;
    setRevealed(true);
  };

  const handleNext = () => {
    if (!q || selected === null) return;
    const newAnswers = [...answers, selected];
    setAnswers(newAnswers);
    setSelected(null);
    setRevealed(false);
    if (current + 1 >= total) {
      // compute result
      const pm = new Map<number, { correct: number; total: number }>();
      questions.forEach((qq, i) => {
        const acc = pm.get(qq.monthIndex) ?? { correct: 0, total: 0 };
        acc.total += 1;
        if (newAnswers[i] === qq.answer) acc.correct += 1;
        pm.set(qq.monthIndex, acc);
      });
      const perMonthArr = Array.from(pm.entries())
        .map(([monthIndex, v]) => ({ monthIndex, ...v }))
        .sort((a, b) => a.monthIndex - b.monthIndex);

      // Find the highest month where the user scored >= 60%
      let recommendedMonthIndex = 0;
      for (const m of perMonthArr) {
        if (m.total > 0 && m.correct / m.total >= 0.6) {
          recommendedMonthIndex = m.monthIndex;
        }
      }
      const plan = getPlan();
      const months = plan.trimesters.flatMap((t) => t.months);
      const recommendedMonth = months[recommendedMonthIndex] ?? months[0];

      // CEFR + band estimate based on recommended month
      const { cefr, band } = estimateLevel(recommendedMonthIndex);

      onComplete({
        cefr,
        bandEstimate: band,
        recommendedMonthId: recommendedMonth.id,
        recommendedMonthNumber: recommendedMonth.number,
        score: perMonthArr.reduce((a, m) => a + m.correct, 0),
        total,
        perMonth: perMonthArr,
      });
      setPhase("done");
    } else {
      setCurrent((c) => c + 1);
    }
  };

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
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="relative z-10 w-full max-w-2xl"
          >
            <Card className="overflow-hidden border-0 shadow-2xl">
              {/* Header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-cyan-600 to-emerald-600 px-5 py-4 text-white sm:px-6">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 rounded-full bg-white/20 p-1.5 text-white transition hover:bg-white/30"
                  aria-label="Cerrar"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/80">
                  <Gauge className="h-3.5 w-3.5" />
                  Test diagnóstico
                </div>
                <h3 className="mt-1 text-lg font-bold sm:text-xl">
                  ¿Por dónde empezamos?
                </h3>
                {phase === "intro" && (
                  <p className="mt-1 text-sm text-white/85">
                    12 preguntas (1 por mes) para ubicarte en tu nivel real y recomendarte un punto de partida.
                  </p>
                )}
              </div>

              <ScrollArea className="max-h-[70vh]">
                <div className="p-5 sm:p-6">
                  <AnimatePresence mode="wait">
                    {phase === "intro" && (
                      <motion.div
                        key="intro"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-3 gap-3">
                          <Stat icon={<Target className="h-4 w-4" />} value={String(total)} label="Preguntas" />
                          <Stat icon={<Gauge className="h-4 w-4" />} value="~8 min" label="Duración" />
                          <Stat icon={<Compass className="h-4 w-4" />} value="A2→B7" label="Rango" />
                        </div>
                        <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
                          <p className="mb-2 font-medium text-foreground">¿Cómo funciona?</p>
                          <ul className="list-disc space-y-1 pl-5">
                            <li>Responde 1 pregunta representativa de cada mes del plan.</li>
                            <li>Detectaremos tu nivel CEFR actual y tu banda estimada.</li>
                            <li>Te recomendaremos en qué mes empezar (puedes saltar meses ya dominados).</li>
                            <li>No afecta tu progreso existente — es solo una guía.</li>
                          </ul>
                        </div>
                        <Button
                          onClick={() => setPhase("quiz")}
                          className="w-full bg-gradient-to-r from-sky-600 to-cyan-600 text-white hover:from-sky-700 hover:to-cyan-700"
                        >
                          Comenzar diagnóstico
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </motion.div>
                    )}

                    {phase === "quiz" && q && (
                      <motion.div
                        key={`diag-${current}`}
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
                          <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:bg-sky-950/50 dark:text-sky-300">
                            Mes {q.monthIndex + 1}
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
                            return (
                              <button
                                key={i}
                                disabled={revealed}
                                onClick={() => setSelected(i)}
                                className={cn(
                                  "flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm transition card-hover",
                                  !revealed && isSelected && "border-sky-500 bg-sky-50 dark:bg-sky-950/40",
                                  !revealed && !isSelected && "border-border hover:border-sky-300 hover:bg-muted/50",
                                  revealed && isCorrect && "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40",
                                  revealed && isSelected && !isCorrect && "border-rose-500 bg-rose-50 dark:bg-rose-950/40",
                                  revealed && !isCorrect && !isSelected && "border-border opacity-60"
                                )}
                              >
                                <span
                                  className={cn(
                                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                                    !revealed && isSelected && "border-sky-500 bg-sky-500 text-white",
                                    !revealed && !isSelected && "border-muted-foreground/30",
                                    revealed && isCorrect && "border-emerald-500 bg-emerald-500 text-white",
                                    revealed && isSelected && !isCorrect && "border-rose-500 bg-rose-500 text-white",
                                    revealed && !isCorrect && !isSelected && "border-muted-foreground/20"
                                  )}
                                >
                                  {String.fromCharCode(65 + i)}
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
                                  "rounded-xl border p-3 text-sm",
                                  selected === q.answer
                                    ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30"
                                    : "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30"
                                )}
                              >
                                <p className="font-semibold">
                                  {selected === q.answer ? "✓ Correcto" : "Respuesta:"}
                                </p>
                                <p className="mt-0.5 text-muted-foreground">{q.explanation}</p>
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
                              Confirmar
                            </Button>
                          ) : (
                            <Button
                              onClick={handleNext}
                              className="flex-1 bg-gradient-to-r from-sky-600 to-cyan-600 text-white hover:from-sky-700 hover:to-cyan-700"
                            >
                              {current + 1 >= total ? "Ver resultados" : "Siguiente"}
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          )}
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

function estimateLevel(recommendedMonthIndex: number): { cefr: string; band: string } {
  // Map month index to CEFR + IELTS band estimate
  const map: { cefr: string; band: string }[] = [
    { cefr: "A2", band: "Band 4" }, // month 0
    { cefr: "A2+", band: "Band 4.5" },
    { cefr: "B1", band: "Band 5" },
    { cefr: "B1+", band: "Band 5.5" },
    { cefr: "B1+ fuerte", band: "Band 5.5–6" },
    { cefr: "B1+ fuerte", band: "Band 6" },
    { cefr: "B2", band: "Band 6" },
    { cefr: "B2", band: "Band 6.5" },
    { cefr: "B2 sólido", band: "Band 6.5–7" },
    { cefr: "B2+", band: "Band 7" },
    { cefr: "Band 7 (entrada)", band: "Band 7" },
    { cefr: "Band 7", band: "Band 7+" },
  ];
  return map[recommendedMonthIndex] ?? { cefr: "A2", band: "Band 4" };
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-xl border bg-card p-3 text-center">
      <div className="mb-1 flex items-center justify-center text-sky-500">{icon}</div>
      <div className="text-lg font-bold tabular-nums">{value}</div>
      <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</div>
    </div>
  );
}

// ===== Result panel (shown inside the modal via parent) =====
export function DiagnosticResultPanel({
  result,
  onJumpToMonth,
  onClose,
}: {
  result: DiagnosticResult;
  onJumpToMonth: (monthId: string) => void;
  onClose: () => void;
}) {
  const pct = result.total ? Math.round((result.score / result.total) * 100) : 0;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-5 text-center"
    >
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-cyan-500 text-white shadow-lg shadow-sky-500/30"
      >
        <Gauge className="h-10 w-10" />
      </motion.div>
      <div>
        <h3 className="text-2xl font-black">Tu nivel estimado</h3>
        <p className="mt-1 text-muted-foreground">
          {result.score}/{result.total} correctas ({pct}%)
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border bg-gradient-to-br from-sky-50 to-cyan-50 p-4 dark:from-sky-950/30 dark:to-cyan-950/30">
          <div className="text-3xl font-black text-sky-600 dark:text-sky-400">{result.cefr}</div>
          <div className="text-xs uppercase tracking-wide text-muted-foreground">Nivel CEFR</div>
        </div>
        <div className="rounded-2xl border bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4 dark:from-violet-950/30 dark:to-fuchsia-950/30">
          <div className="text-3xl font-black text-violet-600 dark:text-violet-400">
            {result.bandEstimate}
          </div>
          <div className="text-xs uppercase tracking-wide text-muted-foreground">Banda IELTS est.</div>
        </div>
      </div>
      {/* Per-month breakdown */}
      <div className="rounded-xl border p-3 text-left">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Desempeño por mes
        </div>
        <div className="space-y-1.5">
          {result.perMonth.map((m) => {
            const ratio = m.total ? m.correct / m.total : 0;
            const ok = ratio >= 0.6;
            return (
              <div key={m.monthIndex} className="flex items-center gap-2 text-xs">
                <span className="w-12 shrink-0 text-muted-foreground">Mes {m.monthIndex + 1}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      ok ? "bg-emerald-500" : ratio >= 0.3 ? "bg-amber-500" : "bg-rose-400"
                    )}
                    style={{ width: `${ratio * 100}%` }}
                  />
                </div>
                <span className="w-10 shrink-0 text-right tabular-nums text-muted-foreground">
                  {m.correct}/{m.total}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="rounded-xl border-2 border-dashed border-sky-300 bg-sky-50/50 p-4 dark:border-sky-800 dark:bg-sky-950/20">
        <div className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-300">
          <Sparkles className="h-3.5 w-3.5" />
          Recomendación
        </div>
        <p className="mt-1 text-sm">
          Empieza en el{" "}
          <span className="font-bold">Mes {result.recommendedMonthNumber}</span> del plan, donde ya
          dominas lo anterior pero encontrarás desafíos nuevos.
        </p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={onClose} className="flex-1">
          Cerrar
        </Button>
        <Button
          onClick={() => onJumpToMonth(result.recommendedMonthId)}
          className="flex-1 bg-gradient-to-r from-sky-600 to-cyan-600 text-white hover:from-sky-700 hover:to-cyan-700"
        >
          <Plane className="mr-2 h-4 w-4" />
          Ir al Mes {result.recommendedMonthNumber}
        </Button>
      </div>
    </motion.div>
  );
}
