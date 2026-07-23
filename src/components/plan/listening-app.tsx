"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Mic,
  MicOff,
  RefreshCw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useSpeech, useSpeechRecognition } from "@/lib/plan/use-speech";

interface ListeningAppProps {
  open: boolean;
  onClose: () => void;
}

interface Sentence {
  id: string;
  text: string;
  topic: string;
  level: string;
}

const SENTENCES: Sentence[] = [
  { id: "s1", text: "Welcome to Canada, may I see your passport please?", topic: "Airport", level: "A2" },
  { id: "s2", text: "I would like to open a bank account, please.", topic: "Banking", level: "A2" },
  { id: "s3", text: "The apartment is furnished and utilities are included.", topic: "Housing", level: "B1" },
  { id: "s4", text: "Could you tell me how to get to the nearest subway station?", topic: "Transport", level: "B1" },
  { id: "s5", text: "I have an appointment with the doctor at three o'clock.", topic: "Health", level: "A2" },
  { id: "s6", text: "If I had known earlier, I would have applied for the job.", topic: "Grammar", level: "B2" },
  { id: "s7", text: "The report must be submitted by the end of the week.", topic: "Work", level: "B1+" },
  { id: "s8", text: "Despite the snow, the meeting went ahead as planned.", topic: "Weather", level: "B2" },
  { id: "s9", text: "She has been studying French for almost three years.", topic: "Grammar", level: "B1" },
  { id: "s10", text: "I look forward to hearing from you soon.", topic: "Formal", level: "B1+" },
  { id: "s11", text: "The results were announced on the news last night.", topic: "Media", level: "B2" },
  { id: "s12", text: "Could you recommend a good place to grab a coffee around here?", topic: "Daily", level: "B1" },
];

export function ListeningApp({ open, onClose }: ListeningAppProps) {
  const { speak, speaking, stop: stopSpeak, supported: ttsSupported } = useSpeech();
  const {
    supported: sttSupported,
    listening,
    transcript,
    interim,
    start,
    stop,
    reset,
    setManual,
  } = useSpeechRecognition();

  const [idx, setIdx] = useState(0);
  const [attempts, setAttempts] = useState<Sentence[]>([]);
  const [revealed, setRevealed] = useState(false);

  const current = SENTENCES[idx];
  const ordered = useMemo(() => SENTENCES, []);

  const similarity = (a: string, b: string): number => {
    const na = a.toLowerCase().replace(/[^a-z\s]/g, "").trim().split(/\s+/);
    const nb = b.toLowerCase().replace(/[^a-z\s]/g, "").trim().split(/\s+/);
    if (na.length === 0 || nb.length === 0) return 0;
    const setA = new Set(na);
    let match = 0;
    for (const w of nb) if (setA.has(w)) match++;
    return Math.round((match / Math.max(na.length, nb.length)) * 100);
  };

  const score = attempts.reduce((acc, a) => acc + similarity(a.text, transcript || ""), 0);

  const handleCheck = () => {
    setRevealed(true);
  };

  const handleNext = () => {
    setAttempts((a) => [...a, current]);
    reset();
    setRevealed(false);
    setIdx((i) => (i + 1) % ordered.length);
  };

  const playSentence = () => {
    speak(current.text, { rate: 0.85 });
  };

  const similarityPct = revealed ? similarity(current.text, transcript) : 0;
  const passed = similarityPct >= 70;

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
              <div className="relative bg-gradient-to-br from-cyan-600 via-sky-600 to-blue-700 px-5 py-4 text-white">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 rounded-full bg-white/20 p-1.5 text-white transition hover:bg-white/30"
                  aria-label="Cerrar"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/80">
                  <Volume2 className="h-3.5 w-3.5" />
                  Listening & Dictation
                </div>
                <h3 className="mt-1 text-lg font-bold">Práctica de escucha y dictado</h3>
                <p className="mt-0.5 text-xs text-white/80">
                  Escucha, repite en voz alta y compara · {idx + 1} de {ordered.length}
                </p>
              </div>

              <div className="p-5 sm:p-6">
                {!sttSupported && (
                  <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs dark:border-amber-900 dark:bg-amber-950/30">
                    <p className="font-semibold text-amber-800 dark:text-amber-300">
                      Reconocimiento de voz no disponible
                    </p>
                    <p className="mt-0.5 text-amber-700 dark:text-amber-200">
                      Tu navegador no soporta dictado por voz. Usa Chrome o Edge.
                      Mientras tanto puedes escuchar y escribir manualmente.
                    </p>
                  </div>
                )}

                <Progress
                  value={((idx + (revealed ? 0.5 : 0)) / ordered.length) * 100}
                  className="mb-4 h-1.5"
                />

                {/* Topic badge */}
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:bg-sky-950/50 dark:text-sky-300">
                    {current.topic}
                  </span>
                  <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-semibold text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                    {current.level}
                  </span>
                </div>

                {/* Play button */}
                <div className="mb-4 flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/50 p-5 dark:border-sky-800 dark:bg-sky-950/20">
                  <button
                    onClick={playSentence}
                    disabled={!ttsSupported}
                    className={cn(
                      "flex h-16 w-16 items-center justify-center rounded-full text-white shadow-lg transition",
                      speaking
                        ? "bg-amber-500 shadow-amber-500/30"
                        : "bg-gradient-to-br from-sky-500 to-blue-600 shadow-sky-500/30 hover:scale-105"
                    )}
                  >
                    {speaking ? (
                      <RefreshCw className="h-7 w-7 animate-spin" />
                    ) : (
                      <Volume2 className="h-7 w-7" />
                    )}
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    {speaking ? "Reproduciendo audio…" : "Toca para escuchar la frase"}
                  </p>
                  {revealed && (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center text-sm font-semibold text-sky-700 dark:text-sky-300"
                    >
                      "{current.text}"
                    </motion.p>
                  )}
                </div>

                {/* Dictation area */}
                <div className="mb-3">
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-xs font-semibold text-muted-foreground">
                      Tu transcripción
                    </label>
                    {sttSupported && (
                      <button
                        onClick={listening ? stop : start}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition",
                          listening
                            ? "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
                            : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                        )}
                      >
                        {listening ? (
                          <>
                            <MicOff className="h-3 w-3" />
                            Detener
                          </>
                        ) : (
                          <>
                            <Mic className="h-3 w-3" />
                            Dictar
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <textarea
                    value={transcript + (interim ? " " + interim : "")}
                    onChange={(e) => setManual(e.target.value)}
                    readOnly={listening}
                    placeholder={sttSupported ? "Dicta o escribe lo que escuches…" : "Escribe lo que escuches…"}
                    rows={3}
                    className="w-full resize-none rounded-xl border-2 border-sky-200 bg-background px-3 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-sky-900"
                  />
                </div>

                {/* Result */}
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
                          "mb-3 flex items-center gap-3 rounded-xl border p-3",
                          passed
                            ? "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30"
                            : "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white",
                            passed ? "bg-emerald-500" : "bg-amber-500"
                          )}
                        >
                          {passed ? <Check className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                        </span>
                        <div className="flex-1">
                          <div className="text-sm font-bold">
                            {passed ? "¡Excelente!" : "Casi lo logras"}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Coincidencia: <span className="font-bold">{similarityPct}%</span>
                            {passed ? " · ¡Bien hecho!" : " · Vuelve a escuchar y reintenta."}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Controls */}
                <div className="flex gap-2">
                  {!revealed ? (
                    <>
                      <Button
                        variant="outline"
                        onClick={() => {
                          reset();
                        }}
                        className="flex-1"
                      >
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Limpiar
                      </Button>
                      <Button
                        onClick={handleCheck}
                        disabled={!transcript.trim()}
                        className="flex-1 bg-gradient-to-r from-sky-600 to-blue-600 text-white hover:from-sky-700 hover:to-blue-700"
                      >
                        <Check className="mr-2 h-4 w-4" />
                        Comprobar
                      </Button>
                    </>
                  ) : (
                    <Button
                      onClick={handleNext}
                      className="flex-1 bg-gradient-to-r from-sky-600 to-blue-600 text-white hover:from-sky-700 hover:to-blue-700"
                    >
                      Siguiente frase
                    </Button>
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
