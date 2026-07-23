"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Keyboard, X } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ShortcutsModalProps {
  open: boolean;
  onClose: () => void;
}

const SHORTCUTS: {
  category: string;
  items: { keys: string[]; label: string }[];
}[] = [
  {
    category: "Navegación",
    items: [
      { keys: ["⌘", "K"], label: "Abrir búsqueda / command palette" },
      { keys: ["Esc"], label: "Cerrar diálogo o modal" },
      { keys: ["?"], label: "Mostrar esta ayuda de atajos" },
    ],
  },
  {
    category: "Estudio",
    items: [
      { keys: ["G", "T"], label: "Ir a estudiar hoy" },
      { keys: ["G", "O"], label: "Ir al resumen general" },
      { keys: ["G", "S"], label: "Ir a estadísticas" },
    ],
  },
  {
    category: "Herramientas",
    items: [
      { keys: ["P"], label: "Abrir temporizador Pomodoro" },
      { keys: ["F"], label: "Abrir flashcards de vocabulario" },
      { keys: ["D"], label: "Abrir test diagnóstico" },
      { keys: ["A"], label: "Ver mis logros" },
    ],
  },
];

export function ShortcutsModal({ open, onClose }: ShortcutsModalProps) {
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
            className="relative z-10 w-full max-w-md"
          >
            <div className="overflow-hidden rounded-3xl border-0 bg-card shadow-2xl">
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 px-5 py-4 text-white">
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-500/30 blur-2xl" />
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 rounded-full bg-white/15 p-1.5 text-white transition hover:bg-white/25"
                  aria-label="Cerrar"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/70">
                  <Keyboard className="h-3.5 w-3.5" />
                  Atajos de teclado
                </div>
                <h3 className="mt-1 text-lg font-bold">Navega más rápido</h3>
              </div>

              <ScrollArea className="max-h-[60vh] notion-scroll">
                <div className="space-y-4 p-5">
                  {SHORTCUTS.map((group) => (
                    <div key={group.category}>
                      <h4 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        {group.category}
                      </h4>
                      <div className="space-y-1.5">
                        {group.items.map((item) => (
                          <div
                            key={item.label}
                            className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 transition hover:bg-muted/50"
                          >
                            <span className="text-sm text-muted-foreground">
                              {item.label}
                            </span>
                            <span className="flex shrink-0 gap-1">
                              {item.keys.map((k, i) => (
                                <kbd
                                  key={i}
                                  className="inline-flex min-w-[24px] items-center justify-center rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-foreground shadow-sm"
                                >
                                  {k}
                                </kbd>
                              ))}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <p className="pt-2 text-center text-[11px] text-muted-foreground">
                    En macOS usa ⌘, en Windows/Linux usa Ctrl.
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
