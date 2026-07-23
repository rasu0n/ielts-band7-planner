"use client";

import { motion } from "framer-motion";
import {
  Award,
  Download,
  Home,
  Moon,
  Plane,
  RotateCcw,
  Sun,
  Target,
  Trophy,
  Upload,
} from "lucide-react";

import { useTheme } from "next-themes";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { computeAchievements } from "@/lib/plan/achievements";
import {
  TRIMESTER_ACCENTS,
  getAllMonths,
} from "@/lib/plan/plan-index";
import type { ProgressBundle, ProgressState } from "@/lib/plan/types";
import { LanguageSelector } from "./language-selector";
import { StreakWidget } from "./streak-widget";

interface SidebarProps {
  progress: ProgressState;
  selectedMonthId: string | null;
  view: "overview" | "month";
  onSelectOverview: () => void;
  onSelectMonth: (monthId: string) => void;
  onOpenAchievements: () => void;
  onExport: () => ProgressBundle;
  onImport: (b: ProgressBundle) => boolean;
  onReset: () => void;
}

export function Sidebar({
  progress,
  selectedMonthId,
  view,
  onSelectOverview,
  onSelectMonth,
  onOpenAchievements,
  onExport,
  onImport,
  onReset,
}: SidebarProps) {
  const months = getAllMonths();
  const { theme, setTheme } = useTheme();
  const fileRef = useRef<HTMLInputElement>(null);

  const allTasks = months.flatMap((m) =>
    m.weeks.flatMap((w) => w.days.flatMap((d) => d.tasks.filter((t) => t.type !== "rest")))
  );
  const doneTasks = allTasks.filter((t) => progress.tasks[t.id]).length;
  const overallPct = allTasks.length ? Math.round((doneTasks / allTasks.length) * 100) : 0;

  const achievements = computeAchievements(progress);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const handleExport = () => {
    const bundle = onExport();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const date = new Date().toISOString().slice(0, 10);
    a.download = `ielts-band7-progreso-${date}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = () => fileRef.current?.click();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const bundle = JSON.parse(text) as ProgressBundle;
      onImport(bundle);
    } catch {
      /* ignore */
    }
    e.target.value = "";
  };

  return (
    <div className="flex h-full flex-col bg-muted/30">
      {/* Brand */}
      <div className="flex items-center gap-2.5 border-b px-4 py-4">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg">
          <Plane className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-bold leading-tight">
            IELTS Band 7
          </div>
          <div className="truncate text-[11px] text-muted-foreground">
            Ruta 12 meses · A2 → B7
          </div>
        </div>
      </div>

      {/* Mini progress card */}
      <div className="border-b px-3 py-3">
        <div className="rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-3 text-white shadow-lg shadow-violet-500/20">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-white/80">
            <span>Progreso general</span>
            <span>{overallPct}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/20">
            <motion.div
              className="h-full rounded-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${overallPct}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-white/80">
            <span>{doneTasks}/{allTasks.length} tareas</span>
            <button
              onClick={onOpenAchievements}
              className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 font-semibold transition hover:bg-white/25"
            >
              <Trophy className="h-3 w-3" />
              {unlockedCount}
            </button>
          </div>
        </div>
        <div className="mt-2">
          <StreakWidget progress={progress} />
        </div>
      </div>

      <ScrollArea className="flex-1 notion-scroll">
        <div className="space-y-1 p-3">
          {/* Overview */}
          <NavButton
            active={view === "overview"}
            onClick={onSelectOverview}
            icon={<Home className="h-4 w-4" />}
            label="Resumen general"
          />
          <NavButton
            active={false}
            onClick={onOpenAchievements}
            icon={<Award className="h-4 w-4" />}
            label={`Logros · ${unlockedCount}/${achievements.length}`}
          />

          <div className="px-2 pb-1 pt-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70">
            Plan de estudio
          </div>

          {/* Trimesters & months */}
          {[
            { trimesterId: "t1", months: months.slice(0, 3) },
            { trimesterId: "t2", months: months.slice(3, 6) },
            { trimesterId: "t3", months: months.slice(6, 9) },
            { trimesterId: "t4", months: months.slice(9, 12) },
          ].map((group) => {
            const tri = ["t1", "t2", "t3", "t4"].indexOf(group.trimesterId);
            const accent = TRIMESTER_ACCENTS[
              ["emerald", "amber", "rose", "violet"][tri]
            ];
            return (
              <div key={group.trimesterId} className="space-y-0.5">
                <div className="flex items-center gap-1.5 px-2 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                  <span className={cn("h-2 w-2 rounded-full", accent.dot)} />
                  Trimestre {tri + 1}
                </div>
                {group.months.map((m) => {
                  const tasks = m.weeks.flatMap((w) =>
                    w.days.flatMap((d) => d.tasks.filter((t) => t.type !== "rest"))
                  );
                  const done = tasks.filter((t) => progress.tasks[t.id]).length;
                  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
                  const active = view === "month" && selectedMonthId === m.id;
                  const monthlyDone = !!progress.monthlyTests[m.monthTest.id];
                  return (
                    <button
                      key={m.id}
                      onClick={() => onSelectMonth(m.id)}
                      className={cn(
                        "group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm transition",
                        active
                          ? "bg-foreground/5 font-semibold"
                          : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold text-white",
                          active ? accent.bg : "bg-muted-foreground/30"
                        )}
                      >
                        {m.number}
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        {m.name.split(" ")[0]} · {m.title}
                      </span>
                      {monthlyDone && (
                        <Target className="h-3 w-3 shrink-0 text-emerald-500" />
                      )}
                      <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground/70">
                        {pct}%
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="space-y-1 border-t p-3">
        <div className="grid grid-cols-2 gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="justify-start"
            onClick={handleExport}
          >
            <Download className="mr-1.5 h-4 w-4" />
            Exportar
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="justify-start"
            onClick={handleImport}
          >
            <Upload className="mr-1.5 h-4 w-4" />
            Importar
          </Button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFile}
          className="hidden"
        />
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <Sun className="mr-2 h-4 w-4 dark:hidden" />
          <Moon className="mr-2 hidden h-4 w-4 dark:block" />
          {theme === "dark" ? "Modo claro" : "Modo oscuro"}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-muted-foreground hover:text-destructive"
          onClick={onReset}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Reiniciar progreso
        </Button>
        <a
          href="/ielts-band7-deploy.zip"
          download="ielts-band7-deploy.zip"
          className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-2 text-xs font-bold text-white shadow-lg shadow-violet-500/20 transition hover:from-violet-700 hover:to-fuchsia-700"
        >
          <Download className="h-4 w-4" />
          Descargar .zip para Vercel
        </a>
        <div className="flex justify-center pt-1">
          <LanguageSelector />
        </div>
      </div>
    </div>
  );
}

function NavButton({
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
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition",
        active
          ? "bg-foreground/5 font-semibold"
          : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
      )}
    >
      {icon}
      <span className="truncate">{label}</span>
    </motion.button>
  );
}
