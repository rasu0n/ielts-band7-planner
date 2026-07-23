"use client";

import { Globe } from "lucide-react";
import { useI18n } from "@/lib/plan/i18n";
import { cn } from "@/lib/utils";

export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useI18n();

  if (compact) {
    return (
      <div className="flex items-center gap-1 rounded-lg border bg-background p-0.5">
        <Globe className="ml-1 h-3.5 w-3.5 text-muted-foreground" />
        {(["es", "en"] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={cn(
              "rounded-md px-2 py-0.5 text-[11px] font-bold uppercase transition",
              lang === l
                ? "bg-violet-600 text-white"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {l}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 rounded-lg border bg-background p-1">
      <Globe className="ml-1 h-4 w-4 text-muted-foreground" />
      {(["es", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={cn(
            "rounded-md px-2.5 py-1 text-xs font-bold uppercase transition",
            lang === l
              ? "bg-violet-600 text-white"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {l === "es" ? "ES" : "EN"}
        </button>
      ))}
    </div>
  );
}
