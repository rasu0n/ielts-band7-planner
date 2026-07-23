"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Ear,
  Lightbulb,
  MessageSquare,
  PenLine,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Tip {
  section: "Reading" | "Listening" | "Speaking" | "Writing";
  title: string;
  text: string;
}

const TIPS: Tip[] = [
  { section: "Reading", title: "Skim first, then scan", text: "Spend 2-3 minutes skimming the passage for gist (title, headings, first/last sentences). Then scan for specific answers — don't read every word." },
  { section: "Reading", title: "Watch for paraphrasing", text: "Answers rarely use the same words as the question. Look for synonyms and paraphrases of key terms in the text." },
  { section: "Reading", title: "True/False/Not Given", text: "Choose 'Not Given' only when the text doesn't provide enough info — not when you think the statement is wrong." },
  { section: "Reading", title: "Manage your time", text: "You have 60 min for 3 passages. Spend ~20 min each. Don't get stuck on one question — move on and come back." },
  { section: "Listening", title: "Read questions first", text: "Always read the questions before the audio starts. Predict what kind of answer you need (number, name, date)." },
  { section: "Listening", title: "Watch for distractors", text: "Speakers often correct themselves or change their mind. Listen for 'actually', 'sorry', 'I mean' — the final answer is what counts." },
  { section: "Listening", title: "Spelling matters", text: "Even if you hear the answer, you must spell it correctly. Pay attention to names and numbers in Section 1." },
  { section: "Listening", title: "Don't leave blanks", text: "There's no penalty for wrong answers. If you miss something, guess — you have a 25% chance on multiple choice." },
  { section: "Speaking", title: "Expand your answers", text: "In Part 1, don't answer with just 'yes/no'. Add a reason or example: 'Yes, because...' or 'Actually, I...'" },
  { section: "Speaking", title: "Use fillers wisely", text: "Natural fillers like 'Well...', 'Let me think...', 'That's an interesting question' buy you thinking time and sound fluent." },
  { section: "Speaking", title: "Part 2: use the minute", text: "Use the 1-minute prep time to jot down key points, not full sentences. Then speak naturally for the full 2 minutes." },
  { section: "Speaking", title: "Part 3: give opinions", text: "In Part 3, the examiner wants to see abstract thinking. Use 'In my view...', 'I'd argue that...', 'On the other hand...'" },
  { section: "Writing", title: "Task 1 GT: mind the tone", text: "Identify the recipient: informal to friends (Hi...), formal to companies (Dear Sir/Madam,). Tone affects your score." },
  { section: "Writing", title: "Task 2: plan first", text: "Spend 5 min planning: intro (paraphrase + thesis), 2 body paragraphs (1 idea each + example), conclusion. Then 30 min writing, 5 min checking." },
  { section: "Writing", title: "Use complex structures", text: "Band 7+ requires complex sentences: conditionals, relatives, passives. Don't write only simple sentences." },
  { section: "Writing", title: "Check your work", text: "Leave 5 min to check for: subject-verb agreement, articles (a/an/the), spelling, and word count (150 for T1, 250 for T2)." },
];

const SECTION_META: Record<Tip["section"], { icon: typeof BookOpen; color: string }> = {
  Reading: { icon: BookOpen, color: "from-sky-500 to-blue-600" },
  Listening: { icon: Ear, color: "from-cyan-500 to-teal-600" },
  Speaking: { icon: MessageSquare, color: "from-orange-500 to-amber-600" },
  Writing: { icon: PenLine, color: "from-fuchsia-500 to-pink-600" },
};

export function TipsCarousel() {
  const [idx, setIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback((dir: number) => {
    setDirection(dir);
    setIdx((i) => (i + dir + TIPS.length) % TIPS.length);
  }, []);

  // Auto-advance every 8s
  useEffect(() => {
    const t = setInterval(() => {
      setDirection(1);
      setIdx((i) => (i + 1) % TIPS.length);
    }, 8000);
    return () => clearInterval(t);
  }, []);

  const tip = TIPS[idx];
  const meta = SECTION_META[tip.section];
  const Icon = meta.icon;

  return (
    <Card className="relative overflow-hidden p-0">
      <div className="flex items-center justify-between border-b bg-muted/30 px-4 py-2.5">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <Lightbulb className="h-4 w-4 text-amber-500" />
          Tips para IELTS
        </h3>
        <div className="flex items-center gap-1.5">
          {TIPS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > idx ? 1 : -1);
                setIdx(i);
              }}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === idx ? "w-5 bg-violet-600" : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
              aria-label={`Tip ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="relative min-h-[140px] overflow-hidden p-5">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={idx}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex gap-3"
          >
            <span
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm",
                meta.color
              )}
            >
              <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "rounded-full bg-gradient-to-r px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white",
                    meta.color
                  )}
                >
                  {tip.section}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  Tip {idx + 1} de {TIPS.length}
                </span>
              </div>
              <h4 className="mt-1.5 text-sm font-bold">{tip.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {tip.text}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t px-4 py-2">
        <button
          onClick={() => go(-1)}
          className="rounded-md p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
          aria-label="Anterior"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-[10px] text-muted-foreground">Auto-avanza cada 8s</span>
        <button
          onClick={() => go(1)}
          className="rounded-md p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
          aria-label="Siguiente"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </Card>
  );
}
