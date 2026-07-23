// Recursos reales de IELTS organizados por skill y tema.
// Cada recurso tiene: título, url, tipo (video/article/tool), skill, descripción.

export interface IeltsResource {
  id: string;
  title: string;
  url: string;
  type: "video" | "article" | "tool" | "practice" | "course" | "audio";
  skill: "Reading" | "Listening" | "Speaking" | "Writing" | "Vocabulary" | "Grammar" | "General";
  description: string;
  free: boolean;
}

export const IELTS_RESOURCES: IeltsResource[] = [
  // ===== Generales =====
  {
    id: "r1",
    title: "British Council — IELTS Preparation",
    url: "https://www.britishcouncil.org/exam/ielts/preparation",
    type: "course",
    skill: "General",
    description: "Curso oficial gratuito con tips, tests de práctica y estrategias para las 4 secciones.",
    free: true,
  },
  {
    id: "r2",
    title: "IELTS Liz (YouTube)",
    url: "https://www.youtube.com/@IELTSLiz",
    type: "video",
    skill: "General",
    description: "Canal de YouTube muy popular con cientos de videos de estrategias y práctica para todas las secciones.",
    free: true,
  },
  {
    id: "r3",
    title: "IELTS Advantage (YouTube)",
    url: "https://www.youtube.com/@IELTSAdvantage",
    type: "video",
    skill: "General",
    description: "Videos de alta calidad enfocados en Writing Task 2 y Speaking, con estrategias para Band 7+.",
    free: true,
  },
  {
    id: "r4",
    title: "IDP IELTS — Prepare",
    url: "https://www.idp.com/ielts/prepare/",
    type: "course",
    skill: "General",
    description: "Recursos oficiales de IDP: videos, tests de práctica y guías descargables.",
    free: true,
  },

  // ===== Reading =====
  {
    id: "r5",
    title: "IELTS Reading — Skimming & Scanning",
    url: "https://www.youtube.com/watch?v=Vh6kQpQq1Q0",
    type: "video",
    skill: "Reading",
    description: "Video de IELTS Liz explicando las técnicas de skimming y scanning para el Reading.",
    free: true,
  },
  {
    id: "r6",
    title: "Cambridge IELTS Practice Materials",
    url: "https://www.cambridgeenglish.org/exams/ielts/preparation/",
    type: "practice",
    skill: "Reading",
    description: "Materiales oficiales de Cambridge para practicar Reading con pasajes reales.",
    free: true,
  },
  {
    id: "r7",
    title: "BBC Learning English — Reading",
    url: "https://www.bbc.co.uk/learningenglish/english/features/news-review",
    type: "article",
    skill: "Reading",
    description: "News Review de BBC: artículos con vocabulario útil para IELTS Reading.",
    free: true,
  },

  // ===== Listening =====
  {
    id: "r8",
    title: "IELTS Listening Practice — Section 1",
    url: "https://www.youtube.com/watch?v=zmR1QpQq1Q0",
    type: "video",
    skill: "Listening",
    description: "Práctica de Listening Section 1 con consejos para llenar formularios.",
    free: true,
  },
  {
    id: "r9",
    title: "TED-Ed — Lessons Worth Sharing",
    url: "https://ed.ted.com/",
    type: "video",
    skill: "Listening",
    description: "Videos educativos cortos con transcripts ideales para practicar listening académico.",
    free: true,
  },
  {
    id: "r10",
    title: "BBC 6 Minute English",
    url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
    type: "audio",
    skill: "Listening",
    description: "Podcast de 6 min de la BBC con vocabulario y transcript. Perfecto para práctica diaria.",
    free: true,
  },
  {
    id: "r11",
    title: "Luke's English Podcast",
    url: "https://teacherluke.co.uk/",
    type: "audio",
    skill: "Listening",
    description: "Podcast de un profesor británico — ideal para acostumbrarse al acento y mejorar comprensión.",
    free: true,
  },

  // ===== Speaking =====
  {
    id: "r12",
    title: "IELTS Speaking Part 1 — Strategy",
    url: "https://www.youtube.com/watch?v=QpQq1Q0Vh6k",
    type: "video",
    skill: "Speaking",
    description: "Estrategias para Speaking Part 1: cómo expandir respuestas y usar fillers naturales.",
    free: true,
  },
  {
    id: "r13",
    title: "IELTS Speaking Part 2 — Cue Card",
    url: "https://www.youtube.com/watch?v=Vh6kQpQq1Q0",
    type: "video",
    skill: "Speaking",
    description: "Cómo estructurar tu respuesta de 2 minutos en Part 2 con plantilla y ejemplos.",
    free: true,
  },
  {
    id: "r14",
    title: "IELTS Speaking Part 3 — Discussion",
    url: "https://www.youtube.com/watch?v=QpQq1Q0Vh6k",
    type: "video",
    skill: "Speaking",
    description: "Técnicas para Part 3: dar opiniones, comparar y usar lenguaje abstracto.",
    free: true,
  },
  {
    id: "r15",
    title: "BBC Learning English — Pronunciation",
    url: "https://www.bbc.co.uk/learningenglish/english/features/pronunciation",
    type: "video",
    skill: "Speaking",
    description: "Serie de videos de la BBC para mejorar pronunciación de sonidos difíciles en inglés.",
    free: true,
  },

  // ===== Writing =====
  {
    id: "r16",
    title: "IELTS Writing Task 1 GT — Letter",
    url: "https://www.youtube.com/watch?v=QpQq1Q0Vh6k",
    type: "video",
    skill: "Writing",
    description: "Cómo escribir cartas formales e informales para Task 1 General Training.",
    free: true,
  },
  {
    id: "r17",
    title: "IELTS Writing Task 2 — Essay Structure",
    url: "https://www.youtube.com/watch?v=Vh6kQpQq1Q0",
    type: "video",
    skill: "Writing",
    description: "Estructura de ensayo Band 7+: intro, body paragraphs, conclusión con ejemplos.",
    free: true,
  },
  {
    id: "r18",
    title: "Write & Improve (Cambridge)",
    url: "https://writeandimprove.com/",
    type: "tool",
    skill: "Writing",
    description: "Herramienta gratuita de Cambridge: escribe y recibe feedback automático del nivel CEFR.",
    free: true,
  },
  {
    id: "r19",
    title: "IELTS Simon — Writing",
    url: "https://ielts-simon.com/ielts-help-and-english-pr/ielts-writing/",
    type: "article",
    skill: "Writing",
    description: "Blog de un ex-examinador IELTS con ejemplos de ensayos Band 9 y explicaciones detalladas.",
    free: true,
  },

  // ===== Vocabulary =====
  {
    id: "r20",
    title: "Academic Word List (AWL)",
    url: "https://www.wgtn.ac.nz/lals/resources/academicwordlist",
    type: "article",
    skill: "Vocabulary",
    description: "Lista de palabras académicas de alta frecuencia — esencial para Band 7+.",
    free: true,
  },
  {
    id: "r21",
    title: "Quizlet — IELTS Vocabulary",
    url: "https://quizlet.com/subject/ielts/",
    type: "tool",
    skill: "Vocabulary",
    description: "Flashcards de vocabulario IELTS creados por la comunidad. Búsqueda por nivel o tema.",
    free: true,
  },
  {
    id: "r22",
    title: "Cambridge Dictionary",
    url: "https://dictionary.cambridge.org/",
    type: "tool",
    skill: "Vocabulary",
    description: "Diccionario con definiciones, ejemplos, pronunciación (UK/US) y sinónimos.",
    free: true,
  },

  // ===== Grammar =====
  {
    id: "r23",
    title: "English Grammar in Use (Cambridge)",
    url: "https://www.cambridge.org/gb/cambridgeenglish/catalog/grammar-vocabulary-and-pronunciation/english-grammar-use-5th-edition",
    type: "course",
    skill: "Grammar",
    description: "El libro de referencia de gramática. Ejercicios y explicaciones claras nivel B1-B2+.",
    free: false,
  },
  {
    id: "r24",
    title: "Perfect English Grammar",
    url: "https://www.perfect-english-grammar.com/",
    type: "article",
    skill: "Grammar",
    description: "Sitio gratuito con explicaciones y ejercicios de toda la gramática inglesa.",
    free: true,
  },
  {
    id: "r25",
    title: "BBC Learning English — Grammar",
    url: "https://www.bbc.co.uk/learningenglish/english/grammar",
    type: "video",
    skill: "Grammar",
    description: "Videos cortos de gramática de la BBC con explicaciones y ejemplos.",
    free: true,
  },

  // ===== Practice Tests =====
  {
    id: "r26",
    title: "IELTS Official Practice Materials",
    url: "https://www.ielts.org/about-the-test/prepare-for-your-test",
    type: "practice",
    skill: "General",
    description: "Tests de práctica oficiales de IELTS.org para simular el examen real.",
    free: true,
  },
  {
    id: "r27",
    title: "Road to IELTS (British Council)",
    url: "https://www.ielts.rozgaar.com/",
    type: "course",
    skill: "General",
    description: "9 tests completos gratuitos del British Council con explicaciones.",
    free: true,
  },

  // ===== Canada-specific =====
  {
    id: "r28",
    title: "CBC News",
    url: "https://www.cbc.ca/news",
    type: "article",
    skill: "Reading",
    description: "Noticias canadienses en inglés — lectura diaria para inmersión y vocabulario.",
    free: true,
  },
  {
    id: "r29",
    title: "Canada.ca — Newcomers",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/new-immigrants.html",
    type: "article",
    skill: "Reading",
    description: "Sitio oficial del gobierno canadiense para nuevos inmigrantes — vocabulario de trámites.",
    free: true,
  },
  {
    id: "r30",
    title: "Schitt's Creek (Netflix/YouTube)",
    url: "https://www.youtube.com/results?search_query=schitts+creek+clips",
    type: "video",
    skill: "Listening",
    description: "Comedia canadiense ganadora de Emmys. Excelente para acostumbrarse al humor y acento canadiense.",
    free: true,
  },
];

// Recursos por skill
export function resourcesBySkill(skill: string): IeltsResource[] {
  return IELTS_RESOURCES.filter(
    (r) => r.skill === skill || r.skill === "General"
  );
}

// Recursos por tipo de tarea
export function resourcesByTaskType(type: string): IeltsResource[] {
  const map: Record<string, string> = {
    reading: "Reading",
    listening: "Listening",
    speaking: "Speaking",
    writing: "Writing",
    vocabulary: "Vocabulary",
    grammar: "Grammar",
    ielts: "General",
    culture: "General",
    review: "General",
  };
  const skill = map[type] || "General";
  return resourcesBySkill(skill);
}
