"use client";

import { motion } from "framer-motion";
import { NotebookPen, Save, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface DayNotesProps {
  dayId: string;
  date: string;
  value: string;
  onChange: (dayId: string, text: string) => void;
}

export function DayNotes({ dayId, date, value, onChange }: DayNotesProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  const [y, m, d] = date.split("-").map(Number);
  const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

  const save = () => {
    onChange(dayId, draft);
    setEditing(false);
  };

  const cancel = () => {
    setDraft(value);
    setEditing(false);
  };

  if (!editing) {
    if (!value) {
      return (
        <button
          onClick={() => setEditing(true)}
          className="flex w-full items-center gap-1.5 rounded-lg border border-dashed border-muted-foreground/30 px-2.5 py-1.5 text-[11px] text-muted-foreground/80 transition hover:border-violet-400 hover:text-violet-600"
        >
          <NotebookPen className="h-3 w-3" />
          Añadir nota personal
        </button>
      );
    }
    return (
      <button
        onClick={() => setEditing(true)}
        className={cn(
          "group w-full rounded-lg border border-violet-200 bg-violet-50/50 p-2.5 text-left text-xs transition dark:border-violet-900 dark:bg-violet-950/20",
          "hover:border-violet-400"
        )}
      >
        <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400">
          <NotebookPen className="h-3 w-3" />
          Mi nota · {d} {MONTHS[m - 1]}
        </div>
        <p className="whitespace-pre-wrap break-words text-foreground/90">{value}</p>
      </button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className="overflow-hidden rounded-lg border border-violet-300 bg-violet-50/50 p-2 dark:border-violet-800 dark:bg-violet-950/30"
    >
      <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400">
        <NotebookPen className="h-3 w-3" />
        Nota · {d} {MONTHS[m - 1]}
      </div>
      <textarea
        autoFocus
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Escribe vocabulario nuevo, dudas, reflexiones…"
        rows={3}
        className="w-full resize-none rounded-md border border-violet-200 bg-background px-2 py-1.5 text-xs outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-violet-800"
      />
      <div className="mt-1.5 flex justify-end gap-1">
        <button
          onClick={cancel}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-muted-foreground transition hover:bg-muted"
        >
          <X className="h-3 w-3" />
          Cancelar
        </button>
        <button
          onClick={save}
          className="inline-flex items-center gap-1 rounded-md bg-violet-600 px-2 py-1 text-[11px] font-semibold text-white transition hover:bg-violet-700"
        >
          <Save className="h-3 w-3" />
          Guardar
        </button>
      </div>
    </motion.div>
  );
}
