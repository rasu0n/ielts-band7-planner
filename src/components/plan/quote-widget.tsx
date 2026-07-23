"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const QUOTES: { text: string; author: string }[] = [
  {
    text: "The journey of a thousand miles begins with a single step.",
    author: "Lao Tzu",
  },
  {
    text: "Canada is the homeland of equality, justice, tolerance.",
    author: "Justin Trudeau",
  },
  {
    text: "The expert in anything was once a beginner.",
    author: "Helen Hayes",
  },
  {
    text: "Success is the sum of small efforts repeated day in and day out.",
    author: "Robert Collier",
  },
  {
    text: "A different language is a different vision of life.",
    author: "Federico Fellini",
  },
  {
    text: "The beautiful thing about learning is that no one can take it away from you.",
    author: "B.B. King",
  },
  {
    text: "You don't have to be great to start, but you have to start to be great.",
    author: "Zig Ziglar",
  },
  {
    text: "Canada has never been a melting pot; it's a mosaic.",
    author: "Pierre Elliott Trudeau",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Practice does not make perfect. Only perfect practice makes perfect.",
    author: "Vince Lombardi",
  },
  {
    text: "Language is the road map of a culture.",
    author: "Rita Mae Brown",
  },
  {
    text: "The future depends on what you do today.",
    author: "Mahatma Gandhi",
  },
  {
    text: "Keep your face always toward the sunshine—and shadows will fall behind you.",
    author: "Walt Whitman",
  },
  {
    text: "To have another language is to possess a second soul.",
    author: "Charlemagne",
  },
  {
    text: "The harder you work for something, the greater you'll feel when you achieve it.",
    author: "Anonymous",
  },
];

interface QuoteWidgetProps {
  className?: string;
  onContinue?: () => void;
}

export function QuoteWidget({ className, onContinue }: QuoteWidgetProps) {
  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState(true);

  // Pick a deterministic quote for "today" on mount
  useEffect(() => {
    const today = new Date();
    const dayOfYear = Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
    );
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIdx(dayOfYear % QUOTES.length);
  }, []);

  const next = () => {
    setFade(false);
    setTimeout(() => {
      setIdx((i) => (i + 1) % QUOTES.length);
      setFade(true);
    }, 200);
  };

  const q = QUOTES[idx];

  return (
    <Card
      className={cn(
        "relative overflow-hidden border-0 bg-gradient-to-br from-slate-900 via-violet-950 to-fuchsia-950 p-5 text-white shadow-lg",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500 blur-3xl" />
        <div className="absolute -bottom-12 left-1/3 h-28 w-28 rounded-full bg-fuchsia-500 blur-3xl" />
      </div>
      <div className="relative flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 backdrop-blur">
          <Quote className="h-4 w-4 text-violet-300" />
        </span>
        <div className="min-w-0 flex-1">
          <AnimatePresence mode="wait">
            {fade && (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm font-medium leading-snug sm:text-base">
                  "{q.text}"
                </p>
                <p className="mt-1.5 text-xs text-white/60">— {q.author}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {onContinue ? (
          <button
            onClick={onContinue}
            className="mt-0.5 shrink-0 rounded-full bg-white/10 p-1.5 text-white/70 transition hover:bg-white/20 hover:text-white"
            aria-label="Siguiente frase"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            onClick={next}
            className="mt-0.5 shrink-0 rounded-full bg-white/10 p-1.5 text-white/70 transition hover:bg-white/20 hover:text-white"
            aria-label="Siguiente frase"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </Card>
  );
}
