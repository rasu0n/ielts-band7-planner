"use client";

import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSpeech } from "@/lib/plan/use-speech";
import { VOCAB_BANK } from "@/lib/plan/vocab";

const IDIOMS: { front: string; back: string; example: string }[] = [
  { front: "break the ice", back: "romper el hielo", example: "He told a joke to break the ice." },
  { front: "piece of cake", back: "muy fácil", example: "The test was a piece of cake." },
  { front: "hit the books", back: "estudiar intensamente", example: "I need to hit the books for the exam." },
  { front: "under the weather", back: "enfermo/indispuesto", example: "I'm feeling under the weather today." },
  { front: "cost an arm and a leg", back: "muy caro", example: "That car costs an arm and a leg." },
  { front: "once in a blue moon", back: "muy raramente", example: "We see them once in a blue moon." },
  { front: "on the same page", back: "de acuerdo", example: "Let's make sure we're on the same page." },
  { front: "burn the midnight oil", back: "trabajar hasta tarde", example: "She burned the midnight oil studying." },
  { front: "cut corners", back: "ahorrar esfuerzo/time", example: "Don't cut corners on your IELTS prep." },
  { front: "give it a shot", back: "intentarlo", example: "Give the mock test a shot." },
];

export function WordOfDay() {
  const { supported, speaking, speak, stop } = useSpeech();
  const [dayOfYear, setDayOfYear] = useState(0);

  useEffect(() => {
    const today = new Date();
    const d = Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
    );
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDayOfYear(d);
  }, []);

  // Rotate: vocab cards most days, idioms occasionally
  const item = useMemo(() => {
    if (dayOfYear % 3 === 0) {
      return IDIOMS[dayOfYear % IDIOMS.length];
    }
    const card = VOCAB_BANK[dayOfYear % VOCAB_BANK.length];
    return { front: card.front, back: card.back, example: card.example };
  }, [dayOfYear]);

  const toggleSpeak = () => {
    if (speaking) stop();
    else speak(item.front, { rate: 0.85 });
  };

  return (
    <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-teal-600 via-cyan-600 to-sky-700 p-5 text-white shadow-lg">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-10 left-1/4 h-28 w-28 rounded-full bg-emerald-300 blur-3xl" />
      </div>
      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/80">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            Palabra del día
          </div>
          {supported && (
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSpeak}
              className="h-8 gap-1.5 px-2 text-white hover:bg-white/20"
            >
              {speaking ? (
                <>
                  <VolumeX className="h-4 w-4" />
                  <span className="text-[10px]">Detener</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" />
                  <span className="text-[10px]">Escuchar</span>
                </>
              )}
            </Button>
          )}
        </div>

        <motion.div
          key={item.front}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-2"
        >
          <h3 className="text-2xl font-black leading-tight sm:text-3xl">
            {item.front}
          </h3>
          <p className="mt-1 text-sm font-medium text-white/85">{item.back}</p>
          <p className="mt-2 border-l-2 border-white/30 pl-2.5 text-xs italic text-white/70">
            "{item.example}"
          </p>
        </motion.div>

        {speaking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-3 flex items-center gap-1"
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={i}
                className="h-1 w-1 rounded-full bg-white"
                animate={{ scaleY: [1, 3, 1] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
            <span className="ml-1.5 text-[10px] text-white/70">Reproduciendo…</span>
          </motion.div>
        )}
      </div>
    </Card>
  );
}
