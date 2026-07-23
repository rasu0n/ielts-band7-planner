"use client";

import { motion } from "framer-motion";
import { BookMarked, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Rule {
  id: string;
  title: string;
  rule: string;
  example: string;
  monthIndex: number; // 0-11
  category: string;
}

const RULES: Rule[] = [
  // Month 0
  { id: "g1", title: "Present Simple", rule: "Para rutinas y hechos. 3ª persona añade -s/-es.", example: "She works in Toronto.", monthIndex: 0, category: "Presente" },
  { id: "g2", title: "Present Continuous", rule: "Para acciones en progreso ahora. be + verbo-ing.", example: "I'm studying English right now.", monthIndex: 0, category: "Presente" },
  { id: "g3", title: "There is/are", rule: "There is (singular) / There are (plural) para existencial.", example: "There are many parks in Vancouver.", monthIndex: 0, category: "Estructura" },
  { id: "g4", title: "some/any", rule: "some en afirmativas; any en preguntas y negativas.", example: "Is there any milk? There is some.", monthIndex: 0, category: "Cuantificadores" },
  // Month 1
  { id: "g5", title: "Past Simple", rule: "Para acciones terminadas en el pasado. Verbos regulares +ed.", example: "I arrived in Canada last month.", monthIndex: 1, category: "Pasado" },
  { id: "g6", title: "Past Continuous", rule: "Acción en progreso en el pasado. was/were + ing.", example: "I was living in Santiago when I decided.", monthIndex: 1, category: "Pasado" },
  { id: "g7", title: "used to", rule: "Hábitos o estados del pasado que ya no existen.", example: "I used to live in Chile.", monthIndex: 1, category: "Pasado" },
  // Month 2
  { id: "g8", title: "Present Perfect", rule: "Experiencias de vida. have/has + past participle.", example: "I have visited Banff twice.", monthIndex: 2, category: "Perfecto" },
  { id: "g9", title: "for/since", rule: "for + duración; since + punto de inicio.", example: "I've lived here for 2 years / since 2024.", monthIndex: 2, category: "Perfecto" },
  { id: "g10", title: "ever/never", rule: "En preguntas y negaciones con Present Perfect.", example: "Have you ever been to Niagara?", monthIndex: 2, category: "Perfecto" },
  // Month 3
  { id: "g11", title: "Comparatives", rule: "adj + er / more + adj + than.", example: "Toronto is bigger than Ottawa.", monthIndex: 3, category: "Comparación" },
  { id: "g12", title: "Superlatives", rule: "the + adj + est / the most + adj.", example: "It's the coldest winter I've seen.", monthIndex: 3, category: "Comparación" },
  { id: "g13", title: "as...as", rule: "Para comparar igualdad. as + adj + as.", example: "Math is as difficult as physics.", monthIndex: 3, category: "Comparación" },
  // Month 4
  { id: "g14", title: "Modals: can/could", rule: "Habilidad y permiso. could = pasado o más educado.", example: "Could I borrow your pen?", monthIndex: 4, category: "Modales" },
  { id: "g15", title: "must/have to", rule: "must = obligación interna; have to = externa.", example: "I must wear a seatbelt (it's the law).", monthIndex: 4, category: "Modales" },
  { id: "g16", title: "mustn't/don't have to", rule: "mustn't = prohibición; don't have to = no necesario.", example: "You mustn't smoke here. You don't have to pay.", monthIndex: 4, category: "Modales" },
  // Month 5
  { id: "g17", title: "Zero Conditional", rule: "Hechos generales: if + presente, presente.", example: "If you heat ice, it melts.", monthIndex: 5, category: "Condicionales" },
  { id: "g18", title: "First Conditional", rule: "Posibilidad real: if + presente, will + base.", example: "If I get my G2, I will drive to work.", monthIndex: 5, category: "Condicionales" },
  { id: "g19", title: "Future: will vs going to", rule: "will = predicción; going to = plan/intención.", example: "It will snow. I'm going to visit them.", monthIndex: 5, category: "Futuro" },
  // Month 6
  { id: "g20", title: "Reported Speech", rule: "Retrocede un tiempo: present → past, will → would.", example: "She said she was tired.", monthIndex: 6, category: "Reported" },
  { id: "g21", title: "say vs tell", rule: "tell + persona; say (sin persona).", example: "She told me. She said she was leaving.", monthIndex: 6, category: "Reported" },
  // Month 7
  { id: "g22", title: "Passive Voice", rule: "be + past participle. Foco en la acción, no el agente.", example: "English is spoken here. The bridge was built in 1990.", monthIndex: 7, category: "Pasiva" },
  { id: "g23", title: "have something done", rule: "Causativa: alguien hace algo por ti.", example: "I had my car repaired.", monthIndex: 7, category: "Pasiva" },
  // Month 8
  { id: "g24", title: "Second Conditional", rule: "Hipotético presente: if + pasado, would + base.", example: "If I were rich, I would travel.", monthIndex: 8, category: "Condicionales" },
  { id: "g25", title: "Third Conditional", rule: "Arrepentimiento pasado: if + past perfect, would have + p.p.", example: "If I had studied, I would have passed.", monthIndex: 8, category: "Condicionales" },
  { id: "g26", title: "wish/if only", rule: "Deseo presente: wish + pasado.", example: "I wish I could speak French.", monthIndex: 8, category: "Condicionales" },
  // Month 9
  { id: "g27", title: "Relative Clauses", rule: "who (personas), which (cosas), whose (posesivo), where (lugar).", example: "The woman who lives next door is a nurse.", monthIndex: 9, category: "Oraciones" },
  { id: "g28", title: "Defining vs Non-defining", rule: "Non-defining va entre comas; no se puede omitir 'that'.", example: "Toronto, which is the largest city, is diverse.", monthIndex: 9, category: "Oraciones" },
  // Month 10
  { id: "g29", title: "Modal Perfects", rule: "should have (crítica), must have (deducción), could have (posibilidad).", example: "You should have studied more.", monthIndex: 10, category: "Modales" },
  { id: "g30", title: "Discourse Markers", rule: "Conectores para fluidez: however, moreover, on top of that.", example: "It was late; however, we continued.", monthIndex: 10, category: "Discurso" },
  // Month 11
  { id: "g31", title: "Inversion", rule: "Tras negativos al inicio: Never have I seen…", example: "Never have I seen such beauty.", monthIndex: 11, category: "Avanzado" },
  { id: "g32", title: "Cleft Sentences", rule: "Énfasis: It was X that… / What I need is…", example: "It was my motivation that got me here.", monthIndex: 11, category: "Avanzado" },
];

const CATEGORIES = Array.from(new Set(RULES.map((r) => r.category)));

export function GrammarCheatSheet() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return RULES.filter((r) => {
      const matchesQuery =
        !query ||
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.rule.toLowerCase().includes(query.toLowerCase()) ||
        r.example.toLowerCase().includes(query.toLowerCase());
      const matchesCat = !activeCat || r.category === activeCat;
      return matchesQuery && matchesCat;
    });
  }, [query, activeCat]);

  return (
    <Card className="p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <BookMarked className="h-4 w-4 text-indigo-500" />
            Cheat sheet de gramática
          </h3>
          <p className="text-xs text-muted-foreground">
            {filtered.length} reglas · busca por título, regla o ejemplo
          </p>
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar regla…"
            className="w-40 rounded-lg border bg-background py-1.5 pl-8 pr-2 text-xs outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 sm:w-56"
          />
        </div>
      </div>

      {/* Category chips */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        <button
          onClick={() => setActiveCat(null)}
          className={cn(
            "rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition",
            !activeCat
              ? "bg-indigo-600 text-white"
              : "bg-muted text-muted-foreground hover:bg-muted/70"
          )}
        >
          Todas
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCat(c)}
            className={cn(
              "rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition",
              activeCat === c
                ? "bg-indigo-600 text-white"
                : "bg-muted text-muted-foreground hover:bg-muted/70"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Rules grid */}
      <div className="grid gap-2 sm:grid-cols-2">
        {filtered.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.02, 0.3) }}
            className="rounded-xl border bg-card p-3 card-hover"
          >
            <div className="mb-1 flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold">{r.title}</h4>
              <div className="flex shrink-0 gap-1">
                <span className="rounded-full bg-indigo-100 px-1.5 py-0.5 text-[9px] font-semibold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
                  {r.category}
                </span>
                <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground">
                  M{r.monthIndex + 1}
                </span>
              </div>
            </div>
            <p className="text-[11px] leading-relaxed text-muted-foreground">{r.rule}</p>
            <p className="mt-1 border-l-2 border-indigo-300 pl-2 text-[11px] italic text-foreground/80 dark:border-indigo-700">
              "{r.example}"
            </p>
          </motion.div>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="py-8 text-center text-sm text-muted-foreground">
          No se encontraron reglas para "{query}"
        </div>
      )}
    </Card>
  );
}
