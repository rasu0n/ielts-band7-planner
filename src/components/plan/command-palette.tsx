"use client";

import {
  CalendarDays,
  Compass,
  Home,
  Plane,
  Search,
  Target,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { getAllMonths, getAllWeeks, getPlan } from "@/lib/plan/plan-index";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onGoOverview: () => void;
  onSelectMonth: (monthId: string) => void;
  onSelectWeek: (monthId: string, weekId: string) => void;
  onGoToday: () => void;
  onOpenAchievements: () => void;
  onOpenDiagnostic: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onGoOverview,
  onSelectMonth,
  onSelectWeek,
  onGoToday,
  onOpenAchievements,
  onOpenDiagnostic,
}: CommandPaletteProps) {
  const months = getAllMonths();
  const weeks = getAllWeeks();
  const plan = getPlan();

  // Global keyboard shortcut ⌘K / Ctrl+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onOpenChange]);

  const run = (fn: () => void) => {
    fn();
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Buscar mes, semana, test, o acción…" />
      <CommandList className="notion-scroll">
        <CommandEmpty>No se encontraron resultados.</CommandEmpty>

        <CommandGroup heading="Acciones rápidas">
          <CommandItem onSelect={() => run(onGoOverview)}>
            <Home className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Ir al resumen general</span>
          </CommandItem>
          <CommandItem onSelect={() => run(onGoToday)}>
            <Compass className="mr-2 h-4 w-4 text-violet-500" />
            <span>Ir a estudiar hoy</span>
          </CommandItem>
          <CommandItem onSelect={() => run(onOpenAchievements)}>
            <Trophy className="mr-2 h-4 w-4 text-amber-500" />
            <span>Ver mis logros</span>
          </CommandItem>
          <CommandItem onSelect={() => run(onOpenDiagnostic)}>
            <Target className="mr-2 h-4 w-4 text-sky-500" />
            <span>Hacer test diagnóstico de nivel</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Meses">
          {months.map((m) => {
            const tri = plan.trimesters.find((t) => t.id === m.trimesterId);
            return (
              <CommandItem
                key={m.id}
                value={`mes ${m.number} ${m.name} ${m.title} ${tri?.name ?? ""}`}
                onSelect={() => run(() => onSelectMonth(m.id))}
              >
                <CalendarDays className="mr-2 h-4 w-4 text-muted-foreground" />
                <span className="font-medium">
                  Mes {m.number} · {m.name}
                </span>
                <span className="ml-2 text-muted-foreground">{m.title}</span>
              </CommandItem>
            );
          })}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Semanas y tests">
          {weeks.slice(0, 24).map((w) => {
            const m = months.find((mm) => mm.id === w.monthId);
            return (
              <CommandItem
                key={w.id}
                value={`semana ${w.number} ${w.theme} ${m?.name ?? ""} test`}
                onSelect={() => run(() => onSelectWeek(w.monthId, w.id))}
              >
                <Search className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>
                  Semana {w.number} · {w.theme}
                </span>
                <span className="ml-auto text-xs text-muted-foreground">{w.dateRange}</span>
              </CommandItem>
            );
          })}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
