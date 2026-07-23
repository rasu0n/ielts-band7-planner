"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Check,
  RotateCcw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { VOCAB_BANK, buildDeck, type VocabCard } from "@/lib/plan/vocab";
import type { FlashcardState } from "@/lib/plan/types";

interface FlashcardsAppProps {
  open: boolean;
  onClose: () => void;
  flashState: FlashcardState;
  onReview: (cardId: string, correct: boolean) => void;
}

export function FlashcardsApp({
  open,
  onClose,
  flashState,
  onReview,
}: FlashcardsAppProps) {
  const [deck, setDeck] = useState<VocabCard[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewed, setReviewed] = useState<{ correct: number; total: number }>({
    correct: 0,
    total: 0,
  });
  const [finished, setFinished] = useState(false);

  const stats = useMemo(() => {
    const total = VOCAB_BANK.length;
    const seen = Object.keys(flashState).length;
    const mastered = Object.values(flashState).filter((s) => s.box >= 4).length;
    return { total, seen, mastered };
  }, [flashState]);

  const startDeck = () => {
    const d = buildDeck(flashState, 20);
    setDeck(d);
    setIdx(0);
    setFlipped(false);
    setReviewed({ correct: 0, total: 0 });
    setFinished(false);
  };

  const current = deck[idx];

  const review = (correct: boolean) => {
    if (!current) return;
    onReview(current.id, correct);
    setReviewed((r) => ({
      correct: r.correct + (correct ? 1 : 0),
      total: r.total + 1,
    }));
    if (idx + 1 >= deck.length) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setFlipped(false);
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
            initial={{ scale: 0.95, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="relative z-10 w-full max-w-lg"
          >
            <Card className="overflow-hidden border-0 shadow-2xl">
              <div className="relative bg-gradient-to-br from-teal-600 via-cyan-600 to-sky-600 px-5 py-4 text-white">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 rounded-full bg-white/20 p-1.5 text-white transition hover:bg-white/30"
                  aria-label="Cerrar"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/80">
                  <Brain className="h-3.5 w-3.5" />
                  Flashcards · Repaso espaciado
                </div>
                <h3 className="mt-1 text-lg font-bold">
                  Vocabulario de Canadá
                </h3>
                <p className="mt-1 text-xs text-white/85">
                  {stats.mastered} dominadas · {stats.seen}/{stats.total} vistas
                </p>
              </div>

              <div className="p-6">
                {!current || finished ? (
                  // Start / finished screen
                  <div className="space-y-4 text-center">
                    {finished ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30"
                      >
                        <Check className="h-10 w-10" strokeWidth={3} />
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-lg shadow-teal-500/30"
                      >
                        <Brain className="h-10 w-10" />
                      </motion.div>
                    )}

                    {finished ? (
                      <>
                        <h3 className="text-2xl font-black">¡Sesión completa!</h3>
                        <p className="text-muted-foreground">
                          Revisaste {reviewed.total} tarjetas
                        </p>
                        <div className="inline-flex items-baseline gap-1">
                          <span className="text-4xl font-black text-emerald-600">
                            {reviewed.correct}
                          </span>
                          <span className="text-2xl text-muted-foreground">
                            / {reviewed.total}
                          </span>
                          <span className="ml-2 text-sm text-muted-foreground">
                            ({Math.round((reviewed.correct / Math.max(reviewed.total, 1)) * 100)}%)
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <h3 className="text-2xl font-black">
                          ¿Listo para repasar?
                        </h3>
                        <p className="text-muted-foreground">
                          20 tarjetas priorizadas por tu nivel de dominio. Las que
                          más te cuestan aparecen primero.
                        </p>
                      </>
                    )}

                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-xl border bg-card p-2">
                        <div className="text-lg font-bold">{stats.total}</div>
                        <div className="text-[10px] uppercase text-muted-foreground">
                          Total
                        </div>
                      </div>
                      <div className="rounded-xl border bg-card p-2">
                        <div className="text-lg font-bold text-sky-600">
                          {stats.seen}
                        </div>
                        <div className="text-[10px] uppercase text-muted-foreground">
                          Vistas
                        </div>
                      </div>
                      <div className="rounded-xl border bg-card p-2">
                        <div className="text-lg font-bold text-emerald-600">
                          {stats.mastered}
                        </div>
                        <div className="text-[10px] uppercase text-muted-foreground">
                          Dominadas
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={startDeck}
                      className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white hover:from-teal-700 hover:to-cyan-700"
                    >
                      {finished ? (
                        <>
                          <RotateCcw className="mr-2 h-4 w-4" />
                          Repasar otra vez
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-4 w-4" />
                          Empezar repaso
                        </>
                      )}
                    </Button>
                  </div>
                ) : (
                  // Active card
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-muted-foreground">
                        Tarjeta {idx + 1} de {deck.length}
                      </span>
                      <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-700 dark:bg-teal-950/50 dark:text-teal-300">
                        {current.category} · Mes {current.monthIndex + 1}
                      </span>
                    </div>
                    <Progress
                      value={((idx + (flipped ? 0.5 : 0)) / deck.length) * 100}
                      className="h-1.5"
                    />

                    {/* Flashcard */}
                    <motion.div
                      className="relative h-56 cursor-pointer select-none"
                      onClick={() => setFlipped((f) => !f)}
                      style={{ perspective: 1000 }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={flipped ? "back" : "front"}
                          initial={{ rotateY: 90, opacity: 0 }}
                          animate={{ rotateY: 0, opacity: 1 }}
                          exit={{ rotateY: -90, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className={cn(
                            "absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 p-6 text-center",
                            flipped
                              ? "border-teal-400 bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/30 dark:to-cyan-950/30"
                              : "border-violet-400 bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:from-violet-950/30 dark:to-fuchsia-950/30"
                          )}
                        >
                          <span className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            {flipped ? "Traducción" : "Inglés"}
                          </span>
                          <span
                            className={cn(
                              "font-black",
                              flipped ? "text-3xl text-teal-700 dark:text-teal-300" : "text-3xl text-violet-700 dark:text-violet-300"
                            )}
                          >
                            {flipped ? current.back : current.front}
                          </span>
                          {flipped && (
                            <motion.p
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.1 }}
                              className="mt-3 text-sm italic text-muted-foreground"
                            >
                              "{current.example}"
                            </motion.p>
                          )}
                          {!flipped && (
                            <span className="mt-3 text-xs text-muted-foreground">
                              Toca para girar
                            </span>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>

                    {flipped ? (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-2 gap-2"
                      >
                        <Button
                          onClick={() => review(false)}
                          variant="outline"
                          className="border-rose-300 text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-800 dark:hover:bg-rose-950/30"
                        >
                          <ThumbsDown className="mr-2 h-4 w-4" />
                          Me costó
                        </Button>
                        <Button
                          onClick={() => review(true)}
                          className="bg-emerald-600 text-white hover:bg-emerald-700"
                        >
                          <ThumbsUp className="mr-2 h-4 w-4" />
                          La sabía
                        </Button>
                      </motion.div>
                    ) : (
                      <Button
                        onClick={() => setFlipped(true)}
                        variant="outline"
                        className="w-full"
                      >
                        Mostrar respuesta
                      </Button>
                    )}

                    <div className="flex justify-between">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => idx > 0 && setIdx(idx - 1)}
                        disabled={idx === 0}
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </Button>
                      <span className="text-xs text-muted-foreground">
                        Caja actual: {flashState[current.id]?.box ?? 1}/5
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => idx < deck.length - 1 && setIdx(idx + 1)}
                        disabled={idx === deck.length - 1}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
