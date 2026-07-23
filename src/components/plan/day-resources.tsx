"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  ExternalLink,
  FileText,
  Headphones,
  PenLine,
  Play,
  Wrench,
} from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { resourcesByTaskType, type IeltsResource } from "@/lib/plan/resources";
import type { DayPlan, Task } from "@/lib/plan/types";

interface DayResourcesProps {
  day: DayPlan;
}

const TYPE_ICON: Record<IeltsResource["type"], typeof Play> = {
  video: Play,
  audio: Headphones,
  article: FileText,
  tool: Wrench,
  practice: BookOpen,
  course: PenLine,
};

const TYPE_LABEL: Record<IeltsResource["type"], { es: string; en: string }> = {
  video: { es: "Video", en: "Video" },
  audio: { es: "Audio", en: "Audio" },
  article: { es: "Artículo", en: "Article" },
  tool: { es: "Herramienta", en: "Tool" },
  practice: { es: "Práctica", en: "Practice" },
  course: { es: "Curso", en: "Course" },
};

export function DayResources({ day }: DayResourcesProps) {
  const [open, setOpen] = useState(false);

  // Collect unique resources for all task types in this day
  const resources = useMemo(() => {
    const types = new Set(day.tasks.map((t) => t.type));
    const seen = new Set<string>();
    const out: IeltsResource[] = [];
    for (const type of types) {
      for (const r of resourcesByTaskType(type)) {
        if (!seen.has(r.id)) {
          seen.add(r.id);
          out.push(r);
        }
      }
    }
    return out.slice(0, 8); // max 8 resources
  }, [day.tasks]);

  if (resources.length === 0) return null;

  return (
    <div className="mt-2">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-1.5 rounded-lg border border-dashed border-indigo-300 bg-indigo-50/40 px-2.5 py-1.5 text-[11px] font-medium text-indigo-700 transition hover:border-indigo-400 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/20 dark:text-indigo-300"
      >
        <BookOpen className="h-3 w-3" />
        {open ? "Ocultar recursos" : "Ver recursos para esta clase"} ({resources.length})
        <ChevronDown
          className={cn("ml-auto h-3 w-3 transition-transform", open && "rotate-180")}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-2 space-y-1.5">
              {resources.map((r) => {
                const Icon = TYPE_ICON[r.type];
                return (
                  <a
                    key={r.id}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-2 rounded-lg border bg-card p-2 text-left transition hover:border-indigo-400 hover:shadow-sm"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-100 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-300">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-xs font-semibold">{r.title}</span>
                        <ExternalLink className="h-2.5 w-2.5 shrink-0 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
                      </div>
                      <p className="line-clamp-2 text-[10px] leading-snug text-muted-foreground">
                        {r.description}
                      </p>
                      <span className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground">
                        {TYPE_LABEL[r.type].es} · {r.skill}
                        {r.free ? " · Gratis" : " · Pagado"}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
