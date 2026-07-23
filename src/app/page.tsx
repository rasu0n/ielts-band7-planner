"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  BookMarked,
  Brain,
  CalendarDays,
  ChevronRight,
  Gauge,
  Keyboard,
  Menu,
  PenLine,
  Plane,
  Search,
  Timer,
  Trophy,
  Volume2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { AchievementsModal } from "@/components/plan/achievements-modal";
import { CommandPalette } from "@/components/plan/command-palette";
import {
  DiagnosticResultPanel,
  DiagnosticTest,
  type DiagnosticResult,
} from "@/components/plan/diagnostic-test";
import { FlashcardsApp } from "@/components/plan/flashcards-app";
import { GrammarCheatSheet } from "@/components/plan/grammar-cheat-sheet";
import { ListeningApp } from "@/components/plan/listening-app";
import { MilestoneRoadmap } from "@/components/plan/milestone-roadmap";
import { MonthView } from "@/components/plan/month-view";
import { Overview } from "@/components/plan/overview";
import { PomodoroTimer } from "@/components/plan/pomodoro-timer";
import { QuoteWidget } from "@/components/plan/quote-widget";
import { ShortcutsModal } from "@/components/plan/shortcuts-modal";
import { Sidebar } from "@/components/plan/sidebar";
import { StatisticsView } from "@/components/plan/statistics-view";
import { TestRunner } from "@/components/plan/test-runner";
import { useAchievementCelebration } from "@/components/plan/use-achievement-celebration";
import { WelcomeModal } from "@/components/plan/welcome-modal";
import { WritingApp } from "@/components/plan/writing-app";
import { computeAchievements } from "@/lib/plan/achievements";
import { useFlashcards, useStudySessions } from "@/lib/plan/extra-storage";
import { findCurrentStudyDate, getAllMonths, getPlan } from "@/lib/plan/plan-index";
import { useProgress } from "@/lib/plan/storage";
import type { MonthPlan, WeekPlan } from "@/lib/plan/types";

type TestState =
  | { kind: "weekly"; week: WeekPlan }
  | { kind: "monthly"; month: MonthPlan }
  | null;

export default function Page() {
  const months = useMemo(() => getAllMonths(), []);
  const plan = useMemo(() => getPlan(), []);
  const {
    state: progress,
    toggleTask,
    saveWeeklyTest,
    saveMonthlyTest,
    setNote,
    addCustomTask,
    removeCustomTask,
    reset,
    exportBundle,
    importBundle,
  } = useProgress();

  const [view, setView] = useState<"overview" | "month" | "stats" | "grammar">("overview");
  const [selectedMonthId, setSelectedMonthId] = useState<string | null>(months[0]?.id ?? null);
  const [mobileNav, setMobileNav] = useState(false);
  const [test, setTest] = useState<TestState>(null);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showCommand, setShowCommand] = useState(false);
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);
  const [showPomodoro, setShowPomodoro] = useState(false);
  const [showFlashcards, setShowFlashcards] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showListening, setShowListening] = useState(false);
  const [showWriting, setShowWriting] = useState(false);

  const { sessions, addSession } = useStudySessions();
  const { state: flashState, review: reviewCard } = useFlashcards();

  const unlockedCount = useMemo(
    () => computeAchievements(progress).filter((a) => a.unlocked).length,
    [progress]
  );

  // Fire confetti + toast when new achievements unlock
  useAchievementCelebration(progress);

  // Show welcome modal on first visit
  useEffect(() => {
    const seen = typeof window !== "undefined" && window.localStorage.getItem("ielts-band7-welcomed");
    if (!seen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowWelcome(true);
      try {
        window.localStorage.setItem("ielts-band7-welcomed", "1");
      } catch {
        /* ignore */
      }
    }
  }, []);

  const todayDate = useMemo(
    () => findCurrentStudyDate(progress.tasks),
    [progress.tasks]
  );

  // Find month containing today for "go to today"
  const todayMonth = useMemo(() => {
    const m = months.find((m) => m.weeks.some((w) => w.days.some((d) => d.date === todayDate)));
    return m ?? months[0];
  }, [months, todayDate]);

  const selectedMonth = useMemo(
    () => months.find((m) => m.id === selectedMonthId) ?? null,
    [months, selectedMonthId]
  );

  const trimesterOf = (month: MonthPlan | null) =>
    month ? plan.trimesters.find((t) => t.id === month.trimesterId) ?? null : null;

  const goToday = () => {
    if (todayMonth) {
      setSelectedMonthId(todayMonth.id);
      setView("month");
      setMobileNav(false);
      toast.success("Hoy · " + todayMonth.name, {
        description: "Semana actual expandida automáticamente.",
      });
    }
  };

  const selectMonth = (id: string) => {
    setSelectedMonthId(id);
    setView("month");
    setMobileNav(false);
  };

  const selectOverview = () => {
    setView("overview");
    setMobileNav(false);
  };

  const onReset = () => {
    if (confirm("¿Reiniciar todo tu progreso? Esta acción no se puede deshacer.")) {
      reset();
      toast.success("Progreso reiniciado");
    }
  };

  // Test handlers
  const openWeekly = (week: WeekPlan) => setTest({ kind: "weekly", week });
  const openMonthly = (month: MonthPlan) => setTest({ kind: "monthly", month });

  // Command palette handlers
  const selectWeek = (monthId: string, _weekId: string) => {
    selectMonth(monthId);
  };

  // Diagnostic result handler
  const onDiagnosticComplete = (result: DiagnosticResult) => {
    setDiagnosticResult(result);
    toast.success(`Nivel estimado: ${result.cefr} · ${result.bandEstimate}`, {
      description: `Te recomendamos empezar en el Mes ${result.recommendedMonthNumber}.`,
    });
  };

  const tri = trimesterOf(selectedMonth);

  // Global keyboard shortcuts (single-char + g-prefix sequences)
  useEffect(() => {
    let gPressed = false;
    let gTimer: ReturnType<typeof setTimeout> | null = null;

    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      const anyModalOpen =
        showAchievements || showCommand || showDiagnostic || showPomodoro ||
        showFlashcards || showShortcuts || showWelcome || showListening || showWriting || !!test || !!diagnosticResult;
      const key = e.key.toLowerCase();

      if (key === "escape") return;

      if (key === "?" && !anyModalOpen) {
        e.preventDefault();
        setShowShortcuts(true);
        return;
      }

      if (anyModalOpen) return;

      if (key === "g" && !gPressed) {
        gPressed = true;
        if (gTimer) clearTimeout(gTimer);
        gTimer = setTimeout(() => {
          gPressed = false;
        }, 800);
        return;
      }
      if (gPressed) {
        if (key === "t") {
          e.preventDefault();
          goToday();
        } else if (key === "o") {
          e.preventDefault();
          setView("overview");
        } else if (key === "s") {
          e.preventDefault();
          setView("stats");
        }
        gPressed = false;
        if (gTimer) clearTimeout(gTimer);
        return;
      }

      if (key === "p") {
        e.preventDefault();
        setShowPomodoro(true);
      } else if (key === "f") {
        e.preventDefault();
        setShowFlashcards(true);
      } else if (key === "l") {
        e.preventDefault();
        setShowListening(true);
      } else if (key === "w") {
        e.preventDefault();
        setShowWriting(true);
      } else if (key === "d") {
        e.preventDefault();
        setShowDiagnostic(true);
      } else if (key === "a") {
        e.preventDefault();
        setShowAchievements(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      if (gTimer) clearTimeout(gTimer);
    };
  }, [
    showAchievements,
    showCommand,
    showDiagnostic,
    showPomodoro,
    showFlashcards,
    showShortcuts,
    showWelcome,
    showListening,
    showWriting,
    test,
    diagnosticResult,
    goToday,
  ]);

  const sidebarEl = (
    <Sidebar
      progress={progress}
      selectedMonthId={selectedMonthId}
      view={view}
      onSelectOverview={selectOverview}
      onSelectMonth={selectMonth}
      onOpenAchievements={() => {
        setShowAchievements(true);
        setMobileNav(false);
      }}
      onExport={exportBundle}
      onImport={importBundle}
      onReset={onReset}
    />
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Toaster richColors position="top-center" />
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop sidebar */}
        <aside className="hidden w-72 shrink-0 border-r lg:block">{sidebarEl}</aside>

        {/* Mobile sidebar */}
        <Sheet open={mobileNav} onOpenChange={setMobileNav}>
          <SheetContent side="left" className="w-72 p-0">
            {sidebarEl}
          </SheetContent>
        </Sheet>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/80 px-3 backdrop-blur sm:px-5">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileNav(true)}
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </Button>

            <div className="flex items-center gap-1.5 text-sm">
              <Plane className="h-4 w-4 text-violet-500" />
              <button onClick={selectOverview} className="font-semibold hover:underline">
                Resumen
              </button>
              {selectedMonth && view === "month" && (
                <>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-muted-foreground">{tri?.name}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="font-semibold">{selectedMonth.name}</span>
                </>
              )}
            </div>

            <div className="ml-auto flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowPomodoro(true)}
                className="hidden h-8 w-8 sm:inline-flex"
                title="Temporizador Pomodoro (P)"
              >
                <Timer className="h-4 w-4 text-rose-500" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowFlashcards(true)}
                className="hidden h-8 w-8 sm:inline-flex"
                title="Flashcards de vocabulario (F)"
              >
                <Brain className="h-4 w-4 text-teal-500" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowListening(true)}
                className="hidden h-8 w-8 sm:inline-flex"
                title="Práctica de Listening (L)"
              >
                <Volume2 className="h-4 w-4 text-sky-500" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowWriting(true)}
                className="hidden h-8 w-8 sm:inline-flex"
                title="Práctica de Writing (W)"
              >
                <PenLine className="h-4 w-4 text-fuchsia-500" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowCommand(true)}
                className="h-8 w-8"
                title="Buscar (⌘K)"
              >
                <Search className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAchievements(true)}
                className="hidden h-8 w-8 sm:inline-flex"
                title="Logros (A)"
              >
                <Trophy className="h-4 w-4 text-violet-500" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowDiagnostic(true)}
                className="hidden h-8 w-8 md:inline-flex"
                title="Test diagnóstico de nivel (D)"
              >
                <Gauge className="h-4 w-4 text-sky-500" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowShortcuts(true)}
                className="hidden h-8 w-8 md:inline-flex"
                title="Atajos de teclado (?)"
              >
                <Keyboard className="h-4 w-4 text-muted-foreground" />
              </Button>
              <Button variant="outline" size="sm" onClick={goToday} className="gap-1.5">
                <CalendarDays className="h-4 w-4" />
                <span className="hidden sm:inline">Hoy</span>
              </Button>
            </div>
          </header>

          {/* Tab bar */}
          <div className="flex items-center gap-1 border-b bg-background/50 px-3 backdrop-blur sm:px-6">
            <TabButton
              active={view === "overview"}
              onClick={() => setView("overview")}
              icon={<Plane className="h-3.5 w-3.5" />}
              label="Resumen"
            />
            <TabButton
              active={view === "month"}
              onClick={() => selectedMonth && setView("month")}
              icon={<CalendarDays className="h-3.5 w-3.5" />}
              label={selectedMonth ? `Mes ${selectedMonth.number}` : "Mes"}
            />
            <TabButton
              active={view === "stats"}
              onClick={() => setView("stats")}
              icon={<BarChart3 className="h-3.5 w-3.5" />}
              label="Estadísticas"
            />
            <TabButton
              active={view === "grammar"}
              onClick={() => setView("grammar")}
              icon={<BookMarked className="h-3.5 w-3.5" />}
              label="Gramática"
            />
          </div>

          {/* Content */}
          <main className="notion-scroll flex-1 overflow-y-auto">
            <div className="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-7">
              <AnimatePresence mode="wait">
                {view === "grammar" ? (
                  <motion.div
                    key="grammar"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <GrammarCheatSheet />
                  </motion.div>
                ) : view === "stats" ? (
                  <motion.div
                    key="stats"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <StatisticsView
                      progress={progress}
                      sessions={sessions}
                      flashState={flashState}
                    />
                  </motion.div>
                ) : view === "overview" || !selectedMonth ? (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Overview
                      progress={progress}
                      todayDate={todayDate}
                      onSelectMonth={selectMonth}
                      onGoToday={goToday}
                      onOpenAchievements={() => setShowAchievements(true)}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key={selectedMonth.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <MonthView
                      month={selectedMonth}
                      trimester={tri!}
                      todayDate={todayDate}
                      progress={progress}
                      onToggleTask={toggleTask}
                      onSetNote={setNote}
                      onAddCustomTask={addCustomTask}
                      onRemoveCustomTask={removeCustomTask}
                      onOpenWeeklyTest={openWeekly}
                      onOpenMonthlyTest={openMonthly}
                      monthlyResult={progress.monthlyTests[selectedMonth.monthTest.id]}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>

      {/* Achievements modal */}
      <AchievementsModal
        open={showAchievements}
        onClose={() => setShowAchievements(false)}
        progress={progress}
      />

      {/* Test runner */}
      <TestRunner
        open={!!test}
        onClose={() => setTest(null)}
        testId={test ? (test.kind === "weekly" ? test.week.weeklyTest.id : test.month.monthTest.id) : ""}
        title={
          test
            ? test.kind === "weekly"
              ? test.week.weeklyTest.title
              : test.month.monthTest.title
            : ""
        }
        description={
          test
            ? test.kind === "weekly"
              ? test.week.weeklyTest.description
              : test.month.monthTest.description
            : ""
        }
        questionIds={
          test
            ? test.kind === "weekly"
              ? test.week.weeklyTest.questionIds
              : test.month.monthTest.questionIds
            : []
        }
        variant={test?.kind === "weekly" ? "weekly" : "monthly"}
        previousResult={
          test
            ? test.kind === "weekly"
              ? progress.weeklyTests[test.week.weeklyTest.id]
              : progress.monthlyTests[test.month.monthTest.id]
            : undefined
        }
        onComplete={(result) => {
          if (test?.kind === "weekly") {
            saveWeeklyTest(result);
            const pct = Math.round((result.score / result.total) * 100);
            toast[pct >= 70 ? "success" : "warning"](
              `${result.score}/${result.total} · ${pct}%`,
              {
                description: pct >= 70 ? "¡Test aprobado! 🎉" : "Repasa y vuelve a intentarlo.",
              }
            );
          } else if (test?.kind === "monthly") {
            saveMonthlyTest(result);
            const pct = Math.round((result.score / result.total) * 100);
            toast[pct >= 70 ? "success" : "warning"](
              `${result.score}/${result.total} · ${pct}%`,
              {
                description:
                  pct >= 70
                    ? `¡Nivel alcanzado! ${
                        test.month.levelEnd
                      }`
                    : "Sigue practicando para alcanzar el nivel.",
              }
            );
          }
        }}
      />

      {/* Command palette (Cmd+K) */}
      <CommandPalette
        open={showCommand}
        onOpenChange={setShowCommand}
        onGoOverview={selectOverview}
        onSelectMonth={selectMonth}
        onSelectWeek={selectWeek}
        onGoToday={goToday}
        onOpenAchievements={() => setShowAchievements(true)}
        onOpenDiagnostic={() => setShowDiagnostic(true)}
      />

      {/* Diagnostic test */}
      <DiagnosticTest
        open={showDiagnostic && !diagnosticResult}
        onClose={() => setShowDiagnostic(false)}
        onComplete={onDiagnosticComplete}
      />

      {/* Diagnostic result panel (shown in a separate modal) */}
      <DiagnosticResultModal
        open={showDiagnostic && !!diagnosticResult}
        result={diagnosticResult}
        onClose={() => {
          setShowDiagnostic(false);
          setDiagnosticResult(null);
        }}
        onJumpToMonth={(monthId) => {
          selectMonth(monthId);
          setShowDiagnostic(false);
          setDiagnosticResult(null);
        }}
      />

      {/* Pomodoro timer */}
      <PomodoroTimer
        open={showPomodoro}
        onClose={() => setShowPomodoro(false)}
        onSessionComplete={(s) => {
          addSession(s);
          toast.success("¡Sesión completada! 🍅", {
            description: `${Math.round(s.durationSec / 60)} min de estudio enfocado.`,
          });
        }}
      />

      {/* Flashcards */}
      <FlashcardsApp
        open={showFlashcards}
        onClose={() => setShowFlashcards(false)}
        flashState={flashState}
        onReview={reviewCard}
      />

      {/* Welcome modal (first visit) */}
      <WelcomeModal
        open={showWelcome}
        onClose={() => setShowWelcome(false)}
        onStartDiagnostic={() => setShowDiagnostic(true)}
        onGoToday={goToday}
      />

      {/* Keyboard shortcuts help */}
      <ShortcutsModal
        open={showShortcuts}
        onClose={() => setShowShortcuts(false)}
      />

      {/* Listening & dictation practice */}
      <ListeningApp
        open={showListening}
        onClose={() => setShowListening(false)}
      />

      {/* Writing practice */}
      <WritingApp
        open={showWriting}
        onClose={() => setShowWriting(false)}
      />
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold transition sm:text-sm",
        active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {icon}
      {label}
      {active && (
        <motion.span
          layoutId="tab-indicator"
          className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600"
        />
      )}
    </button>
  );
}

function DiagnosticResultModal({
  open,
  result,
  onClose,
  onJumpToMonth,
}: {
  open: boolean;
  result: DiagnosticResult | null;
  onClose: () => void;
  onJumpToMonth: (monthId: string) => void;
}) {
  return (
    <AnimatePresence>
      {open && result && (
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
            className="relative z-10 w-full max-w-lg"
          >
            <div className="overflow-hidden rounded-3xl border-0 bg-card p-6 shadow-2xl">
              <DiagnosticResultPanel
                result={result}
                onJumpToMonth={onJumpToMonth}
                onClose={onClose}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
