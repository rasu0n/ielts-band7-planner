"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Compass,
  Gauge,
  Plane,
  Sparkles,
  Target,
  Timer,
  Trophy,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface WelcomeModalProps {
  open: boolean;
  onClose: () => void;
  onStartDiagnostic: () => void;
  onGoToday: () => void;
}

const FEATURES = [
  {
    icon: BookOpen,
    title: "Plan de 12 meses",
    desc: "4 trimestres, 48 semanas, 336 días con tareas concretas de inglés enfocado en Canadá.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Target,
    title: "Tests semanales y mensuales",
    desc: "Evalúa tu progreso cada semana y mide tu nivel CEFR cada mes.",
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    icon: Brain,
    title: "Flashcards Leitner",
    desc: "96 tarjetas de vocabulario con repetición espaciada para retención a largo plazo.",
    color: "from-teal-500 to-cyan-500",
  },
  {
    icon: Timer,
    title: "Pomodoro + Estadísticas",
    desc: "Temporizador de estudio y dashboard con tu evolución por habilidad.",
    color: "from-rose-500 to-orange-500",
  },
  {
    icon: Trophy,
    title: "Logros y racha",
    desc: "21 medallas por desbloquear y racha diaria que te mantiene constante.",
    color: "from-amber-500 to-yellow-500",
  },
  {
    icon: Compass,
    title: "Atajos y navegación",
    desc: "Presiona ⌘K / Ctrl+K para buscar cualquier mes, semana o acción al instante.",
    color: "from-sky-500 to-blue-500",
  },
];

export function WelcomeModal({
  open,
  onClose,
  onStartDiagnostic,
  onGoToday,
}: WelcomeModalProps) {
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
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative z-10 w-full max-w-2xl"
          >
            <div className="overflow-hidden rounded-3xl border-0 bg-card shadow-2xl">
              {/* Hero header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-violet-900 to-fuchsia-900 p-6 text-white sm:p-8">
                <div className="pointer-events-none absolute inset-0 opacity-40">
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500 blur-3xl" />
                  <div className="absolute -bottom-20 left-1/4 h-40 w-40 rounded-full bg-emerald-500 blur-3xl" />
                  <div className="absolute right-1/3 top-1/2 h-32 w-32 rounded-full bg-rose-500 blur-3xl" />
                </div>
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 rounded-full bg-white/15 p-1.5 text-white transition hover:bg-white/25"
                  aria-label="Cerrar"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                    className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur"
                  >
                    <Plane className="h-7 w-7" />
                  </motion.div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/70">
                    <Sparkles className="h-3.5 w-3.5" />
                    ¡Bienvenido a tu ruta a Canadá!
                  </div>
                  <h2 className="mt-1.5 text-2xl font-black leading-tight sm:text-3xl">
                    De A2 a IELTS Band 7 en 12 meses
                  </h2>
                  <p className="mt-2 max-w-lg text-sm text-white/75">
                    Tu plan de estudio completo para migrar a Canadá: contenidos de la
                    vida diaria canadiense, tests online, gamificación y herramientas de
                    estudio.
                  </p>
                </div>
              </div>

              <ScrollArea className="max-h-[55vh] notion-scroll">
                <div className="p-6 sm:p-8">
                  {/* Features grid */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    {FEATURES.map((f, i) => {
                      const Icon = f.icon;
                      return (
                        <motion.div
                          key={f.title}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 + i * 0.05 }}
                          className="flex gap-3 rounded-2xl border bg-card p-3.5 card-hover"
                        >
                          <span
                            className={cn(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm",
                              f.color
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <div className="min-w-0">
                            <h4 className="text-sm font-bold">{f.title}</h4>
                            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                              {f.desc}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Quick start tip */}
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border-2 border-dashed border-violet-300 bg-violet-50/50 p-4 dark:border-violet-800 dark:bg-violet-950/20">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white">
                      <Gauge className="h-5 w-5" />
                    </span>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold">
                        ¿No sabes por dónde empezar?
                      </h4>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Toma el test diagnóstico (8 min) y te recomendaremos en qué mes
                        del plan comenzar según tu nivel actual.
                      </p>
                    </div>
                  </div>

                  {/* CTA buttons */}
                  <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <Button
                      onClick={() => {
                        onClose();
                        onStartDiagnostic();
                      }}
                      className="flex-1 bg-gradient-to-r from-sky-600 to-cyan-600 text-white hover:from-sky-700 hover:to-cyan-700"
                    >
                      <Gauge className="mr-2 h-4 w-4" />
                      Hacer test diagnóstico
                    </Button>
                    <Button
                      onClick={() => {
                        onClose();
                        onGoToday();
                      }}
                      variant="outline"
                      className="flex-1"
                    >
                      Empezar a estudiar hoy
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>

                  <p className="mt-3 text-center text-[11px] text-muted-foreground">
                    Tu progreso se guarda automáticamente en este navegador. Puedes
                    exportarlo cuando quieras.
                  </p>
                </div>
              </ScrollArea>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
