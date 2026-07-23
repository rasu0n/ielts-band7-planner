import type {
  DayPlan,
  MonthPlan,
  PlanData,
  Question,
  Task,
  TaskType,
  TrimesterPlan,
  WeekPlan,
} from "./types";
import { buildQuestionBank, sampleWeekly, sampleMonthly } from "./questions";

// ---------- Utilidades de fecha ----------
const START = new Date(2026, 6, 22); // 22 jul 2026 (miércoles)

const WEEKDAYS_ES = [
  "Mié",
  "Jue",
  "Vie",
  "Sáb",
  "Dom",
  "Lun",
  "Mar",
];
const WEEKDAYS_LONG = [
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
  "Lunes",
  "Martes",
];

const MONTHS_ES_SHORT = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

function toISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

function fmtRange(start: Date, end: Date): string {
  const s = `${start.getDate()} ${MONTHS_ES_SHORT[start.getMonth()]}`;
  const e = `${end.getDate()} ${MONTHS_ES_SHORT[end.getMonth()]}`;
  return `${s} – ${e}`;
}

// ---------- Feriados de Chile (2026-2027) ----------
const CHILE_HOLIDAYS: Record<string, string> = {
  "2026-08-15": "Asunción de la Virgen",
  "2026-09-18": "Fiestas Patrias 🇨🇱",
  "2026-09-19": "Glorias del Ejército",
  "2026-10-12": "Encuentro de Dos Mundos",
  "2026-11-02": "Día de Todos los Santos (feriado)",
  "2026-12-08": "Inmaculada Concepción",
  "2026-12-25": "Navidad 🎄",
  "2027-01-01": "Año Nuevo 🎆",
  "2027-04-02": "Viernes Santo",
  "2027-05-21": "Glorias Navales",
  "2027-06-29": "San Pedro y San Pablo",
  "2027-07-16": "Virgen del Carmen",
};

// ---------- Definición de cada mes ----------
interface MonthDef {
  name: string;
  title: string;
  levelStart: string;
  levelEnd: string;
  cefr: string;
  objective: string;
  grammar: string[];
  vocabulary: string[];
  canadianTopic: string;
  ieltsFocus: string;
  eslUnit: string;
  weekThemes: string[];
  weekObjectives: string[][];
}

const MONTH_DEFS: MonthDef[] = [
  {
    name: "Julio",
    title: "Llegada a Canadá",
    levelStart: "A2",
    levelEnd: "A2+",
    cefr: "A2 → A2+",
    objective:
      "Consolidar A2 y entrar a B1. Sobrevivir conversaciones básicas, llenar formularios y presentarse al llegar a Canadá.",
    grammar: [
      "Present Simple vs Continuous",
      "Verbos be/have/do · preguntas con wh-",
      "There is/are · some/any",
      "Adjetivos posesivos y demostrativos",
    ],
    vocabulary: [
      "Saludos y presentaciones",
      "Números, hora y fecha",
      "Aeropuerto, migración, aduana",
      "Clima y ropa básica",
    ],
    canadianTopic:
      "Llegada al aeropuerto (YYZ/YVR), CBSA, trámite del SIN, primeros días, dinero (loonie/toonie).",
    ieltsFocus: "Reading Section 1 (básico) · Listening Section 1 (form completion)",
    eslUnit: "ESL B10 · Units 1–2: New Beginnings",
    weekThemes: [
      "Primeros pasos: presentarse y el clima",
      "Aeropuerto y migración",
      "Trámite del SIN y dinero canadiense",
      "Repaso + Test mensual A2→A2+",
    ],
    weekObjectives: [
      ["Presentarse fluidamente", "Preguntar y decir la hora", "Vocabulario del clima"],
      ["Vocabulario del aeropuerto", "Entender anuncios en migración", "Llenar tarjeta de llegada"],
      ["Pedir el SIN", "Manejar dinero y propinas", "Hacer preguntas en ventanilla"],
      ["Consolidar presente", "Mini-test semanal", "Autoevaluación de nivel"],
    ],
  },
  {
    name: "Agosto",
    title: "Hogar y Comunidad",
    levelStart: "A2+",
    levelEnd: "B1",
    cefr: "A2+ → B1",
    objective:
      "Alcanzar B1 sólido. Narrar experiencias pasadas, buscar vivienda y manejarse con la banca.",
    grammar: [
      "Past Simple (regular/irregular)",
      "Past Continuous vs Past Simple",
      "Used to / would",
      "Conectores de tiempo (when, while, ago)",
    ],
    vocabulary: [
      "Vivienda: alquilar, amoblar, servicios",
      "Banca: cuenta, tarjeta, transferencia",
      "Vecindario y servicios locales",
      "Muebles y electrodomésticos",
    ],
    canadianTopic:
      "Buscar apartamento (rentfaster.ca), utilidades, bancos (TD/RBC), OHIP/tarjeta de salud.",
    ieltsFocus: "Listening Section 2 (mapas/direcciones) · Reading matching headings",
    eslUnit: "ESL B10 · Units 3–4: Home & Community",
    weekThemes: [
      "Vida en el pasado: rutinas y recuerdos",
      "Buscar departamento y amoblarlo",
      "Banca y utilidades",
      "Repaso + Test mensual B1",
    ],
    weekObjectives: [
      ["Narrar con Past Simple", "Hablar de rutinas pasadas", "Vocabulario de vivienda"],
      ["Leer avisos de arriendo", "Describir una casa", "Llamar al arrendador"],
      ["Abrir cuenta bancaria", "Activar electricidad/internet", "Pedir direcciones"],
      ["Past vs Past Continuous", "Test semanal", "Test mensual B1"],
    ],
  },
  {
    name: "Septiembre",
    title: "Trabajo y Rutina",
    levelStart: "B1",
    levelEnd: "B1",
    cefr: "B1 (consolidación)",
    objective:
      "Consolidar B1. Hablar de experiencias con Present Perfect, manejar rutinas laborales y compras.",
    grammar: [
      "Present Perfect vs Past Simple",
      "For / since / already / yet / ever / never",
      "Present Perfect Continuous (intro)",
      "Adverbios de frecuencia y grado",
    ],
    vocabulary: [
      "Trabajo y profesiones",
      "Rutina laboral y horarios",
      "Compras y supermercado",
      "Comida y restaurantes",
    ],
    canadianTopic:
      "Cultura laboral canadiense, Tim Hortons, Loblaws/Superstore, propinas, nómina (pay stub).",
    ieltsFocus: "Reading Section 1 (completo) · Writing Task 1 (carta informal, intro)",
    eslUnit: "ESL B10 · Units 5–6: Work & Routine",
    weekThemes: [
      "Experiencias: Present Perfect",
      "Rutina laboral canadiense",
      "Compras y comida local",
      "Repaso trimestral + Test mensual",
    ],
    weekObjectives: [
      ["Present Perfect vs Past Simple", "Hablar de experiencias", "For/since"],
      ["Vocabulario del trabajo", "Leer un pay stub", "Pedir café en Tim Hortons"],
      ["Supermercado y precios", "Hacer pedidos en restaurante", "Propinas"],
      ["Repaso de T1", "Test mensual", "Cierre de Trimestre 1"],
    ],
  },
  {
    name: "Octubre",
    title: "Educación y Salud",
    levelStart: "B1",
    levelEnd: "B1+",
    cefr: "B1 → B1+",
    objective:
      "Subir a B1+. Comparar opciones, hablar de educación y salud, manejar emergencias.",
    grammar: [
      "Comparativos y superlativos",
      "Cuantificadores (much/many/few/little)",
      "Too / enough · as...as",
      "Should/had better para consejos",
    ],
    vocabulary: [
      "Educación: niveles, asignaturas",
      "Cuerpo y síntomas",
      "Salud: citas, recetas, emergencias",
      "Emociones y estados de ánimo",
    ],
    canadianTopic:
      "Sistema escolar (elementary/secondary/post-secondary), walk-in clinics, OHIP, 911.",
    ieltsFocus: "Listening Section 3 (discusión) · Reading Section 2",
    eslUnit: "ESL B10 · Units 7–8",
    weekThemes: [
      "Comparando opciones",
      "Sistema educativo canadiense",
      "Salud y emergencias",
      "Repaso + Test mensual B1+",
    ],
    weekObjectives: [
      ["Comparativos y superlativos", "Too/enough", "Vocabulario escolar"],
      ["Comparar colegios", "Inscribir a los hijos", "Reunión con profesor"],
      ["Llamar al 911", "Pedir cita médica", "Describir síntomas"],
      ["Repaso de modales", "Test mensual B1+", "Autoevaluación"],
    ],
  },
  {
    name: "Noviembre",
    title: "Invierno y Transporte",
    levelStart: "B1+",
    levelEnd: "B1+",
    cefr: "B1+ (consolidación)",
    objective:
      "Dominar modales y sobrevivir el invierno canadiense. Transporte público y conducción invernal.",
    grammar: [
      "Modales: can/could/must/should/might",
      "Have to / don't have to / mustn't",
      "Should/ought to/had better (consejo)",
      "Modales de probabilidad (may/might/must/can't)",
    ],
    vocabulary: [
      "Transporte público y direcciones",
      "Conducción y señales",
      "Invierno: nieve, hielo, abrigo",
      "Ropa de invierno",
    ],
    canadianTopic:
      "TTC/STM (metro y bus), PRESTO card, conducción invernal, nieve, winter gear (toque, parka).",
    ieltsFocus: "Speaking Part 1 & 2 (intro) · Listening Section 4 (intro)",
    eslUnit: "ESL B10 · Units 9–10",
    weekThemes: [
      "Modales: permiso y obligación",
      "Transporte público",
      "Conducción e invierno",
      "Repaso + Test mensual",
    ],
    weekObjectives: [
      ["Can/could/must", "Have to vs mustn't", "Pedir permiso"],
      ["Usar TTC/STM", "Recargar PRESTO", "Pedir direcciones"],
      ["Señales de tránsito", "Conducir con nieve", "Ropa de invierno"],
      ["Modales de probabilidad", "Test mensual", "Cierre T2 (mitad)"],
    ],
  },
  {
    name: "Diciembre",
    title: "Condicionales y Futuro",
    levelStart: "B1+",
    levelEnd: "B1+ fuerte",
    cefr: "B1+ (avanzado)",
    objective:
      "Cerrar Trimestre 2 con B1+ fuerte. Hablar de planes futuros y condicionales reales.",
    grammar: [
      "Zero & First Conditional",
      "Formas de futuro: will / going to / present continuous",
      "may / might / will probably",
      "Time clauses (when, as soon as, until)",
    ],
    vocabulary: [
      "Viajes y transporte internacional",
      "Metas y planes",
      "Inmigración y documentos",
      "Pronóstico del tiempo",
    ],
    canadianTopic:
      "Licencia de conducir (G1/G2/G), rutas de residencia (PR), fiestas de fin de año en Canadá.",
    ieltsFocus: "Writing Task 1 (carta formal) · Speaking Part 2",
    eslUnit: "ESL B10 · Units 11–12",
    weekThemes: [
      "Zero y First Conditional",
      "Futuro: planes y predicciones",
      "Licencia de conducir y PR",
      "Repaso trimestral + Test mensual",
    ],
    weekObjectives: [
      ["Zero conditional", "First conditional", "If/when"],
      ["will vs going to", "Present continuous futuro", "Time clauses"],
      ["Trámite G1", "Rutas a la residencia", "Documentos PR"],
      ["Repaso T2", "Test mensual", "Cierre Trimestre 2"],
    ],
  },
  {
    name: "Enero",
    title: "Discurso Indirecto y Opiniones",
    levelStart: "B1+ fuerte",
    levelEnd: "B2 (entrada)",
    cefr: "B1+ → B2",
    objective:
      "Entrar a B2. Reportar lo que otros dicen y expresar opiniones con claridad.",
    grammar: [
      "Reported speech (statements)",
      "Reported questions & commands",
      "say vs tell · reporting verbs",
      "Voz pasiva intro (present/past)",
    ],
    vocabulary: [
      "Noticias y medios",
      "Opiniones y acuerdos",
      "Crimen y política (básico)",
      "Tecnología y redes",
    ],
    canadianTopic:
      "CBC News, current events, cómo expresar opiniones con cortesía canadiense.",
    ieltsFocus: "Reading Section 3 · Speaking Part 3 (intro)",
    eslUnit: "ESL B10 · Units 13–14",
    weekThemes: [
      "Reported speech: afirmaciones",
      "Preguntas y órdenes indirectas",
      "Noticias y opinión",
      "Repaso + Test mensual B2",
    ],
    weekObjectives: [
      ["Reportar afirmaciones", "Cambios de tiempo", "say/tell"],
      ["Preguntas indirectas", "Órdenes reportadas", "Reporting verbs"],
      ["Leer CBC News", "Dar opinión", "Estar de acuerdo/en contra"],
      ["Voz pasiva intro", "Test mensual B2", "Cierre de mes"],
    ],
  },
  {
    name: "Febrero",
    title: "Voz Pasiva y Procesos",
    levelStart: "B2",
    levelEnd: "B2",
    cefr: "B2 (consolidación)",
    objective:
      "Consolidar B2. Describir procesos con voz pasiva y argumentar en ensayos.",
    grammar: [
      "Passive voice (todos los tiempos)",
      "Have something done (causativa)",
      "Pasiva con dos objetos",
      "Conectores causales y consecutivos",
    ],
    vocabulary: [
      "Ciencia y tecnología",
      "Procesos y etapas",
      "Medio ambiente y reciclaje",
      "Industria y economía",
    ],
    canadianTopic:
      "Industrias canadienses, medio ambiente, reciclaje, acción climática.",
    ieltsFocus: "Writing Task 2 (intro: opinion essays) · Reading Section 3 completo",
    eslUnit: "ESL B10 · Units 15–16",
    weekThemes: [
      "Pasiva: presente y pasado",
      "Pasiva: futuros y modales",
      "Procesos e industria",
      "Repaso + Test mensual",
    ],
    weekObjectives: [
      ["Pasiva presente", "Pasiva pasada", "by + agente"],
      ["Pasiva con modales", "Have something done", "Dos objetos"],
      ["Describir un proceso", "Vocabulario de industria", "Reciclaje"],
      ["Conectores causales", "Test mensual", "Writing Task 2 intro"],
    ],
  },
  {
    name: "Marzo",
    title: "Condicionales Complejos y Lectura",
    levelStart: "B2",
    levelEnd: "B2 sólido",
    cefr: "B2 sólido",
    objective:
      "B2 sólido. Dominar 2nd/3rd conditionals y completar mocks de Reading y Listening.",
    grammar: [
      "Second Conditional",
      "Third Conditional",
      "Mixed conditionals · wish / if only",
      "I'd rather / it's time",
    ],
    vocabulary: [
      "Hipotéticos y arrepentimientos",
      "Ambiciones y sueños",
      "Abstracto y conceptos",
      "IELTS high-frequency",
    ],
    canadianTopic:
      "Ciudadanía, multiculturalismo, pueblos indígenas, bilingüismo.",
    ieltsFocus: "Reading full mock · Listening full mock",
    eslUnit: "ESL B10 · Units 17–18",
    weekThemes: [
      "Second Conditional",
      "Third Conditional",
      "Wish/if only + multiculturalismo",
      "Mocks + Test mensual (cierre T3)",
    ],
    weekObjectives: [
      ["Second conditional", "Hipotéticos presentes", "If I were..."],
      ["Third conditional", "Arrepentimientos", "Mixed conditionals"],
      ["wish/if only", "Ciudadanía canadiense", "Pueblos indígenas"],
      ["Mock Reading", "Mock Listening", "Test mensual T3"],
    ],
  },
  {
    name: "Abril",
    title: "Escritura Avanzada",
    levelStart: "B2 sólido",
    levelEnd: "B2+",
    cefr: "B2 → B2+",
    objective:
      "Subir a B2+. Escribir al nivel Band 7: oraciones complejas, cohesión y registros formales.",
    grammar: [
      "Oraciones complejas y relative clauses",
      "Cohesión: linkers y referencia",
      "Nominalización · inversiones",
      "Cleft sentences",
    ],
    vocabulary: [
      "Académico y formal",
      "Tópicos de ensayo IELTS",
      "Discourse markers",
      "Collocations avanzadas",
    ],
    canadianTopic:
      "Economía canadiense, empleos, comunicación laboral, emails profesionales.",
    ieltsFocus: "Writing Task 1 & 2 intensivo (criterios Band 7)",
    eslUnit: "ESL B10 · Units 19–20",
    weekThemes: [
      "Relative clauses y oraciones complejas",
      "Cohesión y linkers",
      "Writing Task 1 (cartas GT)",
      "Writing Task 2 + Test mensual",
    ],
    weekObjectives: [
      ["Defining/non-defining clauses", "Oraciones complejas", "Nominalización"],
      ["Linkers de contraste", "Referencia y sustitución", "Registro formal"],
      ["Task 1 GT: quejas/solicitudes", "Task 1 GT: explicaciones", "Coherence"],
      ["Task 2: opinion essays", "Task 2: discussion", "Test mensual"],
    ],
  },
  {
    name: "Mayo",
    title: "Expresión Oral y Audición",
    levelStart: "B2+",
    levelEnd: "Band 7 (entrada)",
    cefr: "B2+ → C1 entrada",
    objective:
      "Llegar a Band 7 en Speaking y Listening. Fluidez, marcadores e idioms canadienses.",
    grammar: [
      "Discourse markers y fluidez",
      "Estructuras avanzadas: cleft/inversion",
      "Modales perfectos (must have, should have)",
      "Énfasis y matiz",
    ],
    vocabulary: [
      "Idioms y phrasal verbs",
      "Collocations de alto nivel",
      "Slang canadiense (eh?, toque, double-double)",
      "IELTS Speaking topics",
    ],
    canadianTopic:
      "Vida social canadiense, diferencias regionales, slang, hockey, vida comunitaria.",
    ieltsFocus: "Speaking full mock · Listening full mock",
    eslUnit: "ESL B10 · Units 21–22",
    weekThemes: [
      "Speaking Part 1 & 2 intensivo",
      "Speaking Part 3 + idioms",
      "Listening Band 7",
      "Mocks + Test mensual",
    ],
    weekObjectives: [
      ["Part 1 fluidez", "Part 2 long turn", "Estrategias de tiempo"],
      ["Part 3 discusión", "Idioms y phrasals", "Slang canadiense"],
      ["Listening S3/S4", "Mapas y diagramas", "Predicción"],
      ["Mock Speaking", "Mock Listening", "Test mensual"],
    ],
  },
  {
    name: "Junio–Julio",
    title: "Simulacros y Sprint Final",
    levelStart: "Band 7 (entrada)",
    levelEnd: "Band 7 ✓",
    cefr: "C1 entrada · Band 7",
    objective:
      "ALCANZAR BAND 7. Simulacros completos semanales, estrategias de examen y gestión del tiempo.",
    grammar: [
      "Repaso integral y corrección de errores",
      "Edición y self-correction",
      "Variedad gramatical Band 7+",
      "Precisión vs complejidad",
    ],
    vocabulary: [
      "Repaso integral high-frequency",
      "Tópicos IELTS recurrentes",
      "Collocations y precisión léxica",
      "Paráfrasis y sinónimos",
    ],
    canadianTopic:
      "Ready for landing: servicios de asentamiento, últimos trámites, integración final.",
    ieltsFocus: "Full mock exams semanales · estrategias · time management",
    eslUnit: "ESL B10 · Units 23–24 + repaso general",
    weekThemes: [
      "Mock 1: Reading + Listening",
      "Mock 2: Writing + Speaking",
      "Mock 3: examen completo",
      "Mock final + Test de nivel Band 7",
    ],
    weekObjectives: [
      ["Mock Reading", "Mock Listening", "Análisis de errores"],
      ["Mock Writing T1+T2", "Mock Speaking", "Feedback"],
      ["Mock completo cronometrado", "Estrategias", "Gestión del tiempo"],
      ["Mock final Band 7", "Test de nivel final", "¡Meta alcanzada!"],
    ],
  },
];

// ---------- Definición de trimestres ----------
const TRIMESTER_DEFS = [
  {
    name: "Trimestre 1",
    title: "Cimientos · A2 → B1",
    levelRange: "A2 → B1",
    goal: "Consolidar A2 y llegar a B1 sólido: sobrevivencia, vivienda, trabajo y rutina en Canadá.",
    accent: "emerald",
  },
  {
    name: "Trimestre 2",
    title: "Expansión · B1 → B1+",
    levelRange: "B1 → B1+ fuerte",
    goal: "Subir a B1+ fuerte: educación, salud, invierno, transporte y condicionales reales.",
    accent: "amber",
  },
  {
    name: "Trimestre 3",
    title: "Complejidad · B1+ → B2",
    levelRange: "B1+ → B2 sólido",
    goal: "Alcanzar B2 sólido: discurso indirecto, voz pasiva, condicionales complejos y mocks de R/L.",
    accent: "rose",
  },
  {
    name: "Trimestre 4",
    title: "Maestría · B2 → Band 7",
    levelRange: "B2 → Band 7",
    goal: "ALCANZAR BAND 7: escritura, expresión oral, audición y simulacros completos.",
    accent: "violet",
  },
];

// ---------- Generación de tareas diarias ----------
function task(
  id: string,
  type: TaskType,
  skill: Task["skill"],
  title: string,
  description: string,
  duration: number,
  resource?: string
): Task {
  return { id, type, skill, title, description, duration, resource };
}

// Plantillas de tareas rotativas por mes (varían según gramática/vocabulario/ielts)
function buildDayTasks(
  monthIdx: number,
  weekIdx: number,
  dayIdxInWeek: number,
  globalDayIdx: number,
  def: MonthDef,
  dayId: string
): Task[] {
  const t = (n: number, type: TaskType, skill: Task["skill"], title: string, desc: string, dur: number, res?: string) =>
    task(`${dayId}-t${n}`, type, skill, title, desc, dur, res);

  const grammar = def.grammar;
  const vocab = def.vocabulary;
  const culture = def.canadianTopic;
  const ielts = def.ieltsFocus;
  const g1 = grammar[weekIdx % grammar.length];
  const g2 = grammar[(weekIdx + 1) % grammar.length];
  const v1 = vocab[weekIdx % vocab.length];
  const v2 = vocab[(weekIdx + 1) % vocab.length];

  // Sábado (dayIdxInWeek === 3) -> DÍA DE DESCANSO (suprimido)
  if (dayIdxInWeek === 3) {
    return [
      t(1, "rest", null, "Día de descanso 🛋️", "Sábado libre. Descansa, recarga energías o haz exposición pasiva opcional (música/película en inglés). ¡El descanso es parte del aprendizaje!", 0, "Pausa"),
    ];
  }

  // Domingo (dayIdxInWeek === 4) -> intensidad bajada: solo repaso ligero
  if (dayIdxInWeek === 4) {
    return [
      t(1, "review", "Grammar", `Repaso ligero · ${g1}`, `Repasa brevemente la estructura de la semana con flashcards (10 min). Sin presión — solo refrescar.`, 15, "Anki / cuaderno"),
      t(2, "culture", "Culture", `Cultura canadiense · ${def.weekThemes[weekIdx]}`, `Mira un video corto (5-10 min) sobre: ${culture}. Anota 2-3 palabras nuevas.`, 15, "YouTube / CBC"),
    ];
  }

  // Lunes (0) - arranque fuerte: gramática + vocabulario
  if (dayIdxInWeek === 0) {
    return [
      t(1, "grammar", "Grammar", `Gramática · ${g1}`, `Estudia la teoría de "${g1}". Haz 2 ejercicios escritos y 1 oral repitiendo ejemplos en voz alta.`, 45, "Grammar in Use"),
      t(2, "vocabulary", "Vocabulary", `Vocabulario · ${v1}`, `Aprende 10 palabras nuevas de "${v1}". Crea tarjetas con definición + ejemplo + pronunciación.`, 30, "Quizlet / Anki"),
      t(3, "reading", "Reading", "Lectura corta", `Lee un texto breve (150-250 palabras) sobre: ${culture}. Subraya verbos en ${g1}.`, 25),
      t(4, "speaking", "Speaking", "Shadowing 10 min", `Escucha 1 min de audio nativo y repite en voz alta imitando ritmo y entonación. Grábate.`, 15, "BBC Learning English"),
    ];
  }

  // Martes (1) - listening + grammar aplicada
  if (dayIdxInWeek === 1) {
    return [
      t(1, "listening", "Listening", `IELTS Listening · ${ielts}`, `Haz 1 sección de Listening enfocada en: ${ielts}. Anota respuestas y revisa con transcripción.`, 30, "IELTS past papers"),
      t(2, "grammar", "Grammar", `Práctica · ${g1}`, `Aplica "${g1}" en 8 oraciones propias sobre tu vida real y tu futuro en Canadá.`, 30),
      t(3, "vocabulary", "Vocabulary", `Vocabulario en contexto · ${v2}`, `Lee 2 ejemplos reales de "${v2}" y escribe un mini-diálogo usándolos.`, 25),
      t(4, "culture", "Culture", "Mini inmersión", `Mira 10 min de un programa canadiense (Schitt's Creek, Kim's Convenience). Anota 3 expresiones.`, 20),
    ];
  }

  // Miércoles (2) - reading + writing
  if (dayIdxInWeek === 2) {
    return [
      t(1, "reading", "Reading", `IELTS Reading · ${ielts}`, `Haz 1 pasaje de Reading. Cronometra 20 min. Analiza por qué fallaste cada respuesta.`, 35, "Cambridge IELTS"),
      t(2, "writing", "Writing", `Escritura · ${ielts}`, `Escribe un párrafo (80-100 palabras) aplicando ${g2}. Revisa cohesión y ortografía.`, 30),
      t(3, "grammar", "Grammar", `Drill · ${g2}`, `10 transformaciones de oración aplicando "${g2}".`, 20),
      t(4, "vocabulary", "Vocabulary", "Repaso espaciado", `Revisa palabras de los últimos 3 días con el sistema de repetición espaciada.`, 15, "Anki"),
    ];
  }

  // Jueves (3) - speaking + cultura
  if (dayIdxInWeek === 3) {
    return [
      t(1, "speaking", "Speaking", `Speaking · ${ielts}`, `Responde 5 preguntas tipo IELTS Speaking (${ielts}). Graba, transcribe y mejora 2 errores.`, 30),
      t(2, "culture", "Culture", `Vida en Canadá · ${def.weekThemes[weekIdx]}`, `Investiga: ${culture}. Prepara un mini-monólogo de 2 min explicándolo en inglés.`, 25),
      t(3, "grammar", "Grammar", `Error correction · ${g1}`, `Toma 6 oraciones con errores comunes sobre "${g1}" y corrígelas. Explica la regla.`, 25),
      t(4, "listening", "Listening", "Dictado", `Dictado de 1 min de audio nativo. Compara con la transcripción original.`, 20, "TED-Ed"),
    ];
  }

  // Lunes (5) - tarea intensiva IELTS + weekly test
  if (dayIdxInWeek === 5) {
    return [
      t(1, "ielts", "Mock", `Mini-mock · ${ielts}`, `20 min cronometrados de práctica IELTS (${ielts}). Simula condiciones de examen.`, 30),
      t(2, "writing", "Writing", "Escritura libre", `Escribe 150 palabras sobre: "${def.weekThemes[weekIdx]}". Aplica 3 estructuras nuevas de la semana.`, 30),
      t(3, "vocabulary", "Vocabulary", "Mapa mental", `Crea un mapa mental con todo el vocabulario de la semana (${v1}, ${v2}).`, 20),
    ];
  }

  // Martes (6) - test semanal
  if (dayIdxInWeek === 6) {
    return [
      t(1, "test", null, "Test semanal", `Realiza el test semanal de 10 preguntas. Objetivo: ≥ 7/10 para avanzar.`, 20, "Tab Tests"),
      t(2, "review", "Grammar", "Autoevaluación", `Responde: ¿Qué dominé? ¿Qué me costó? Define 1 foco para la próxima semana.`, 15),
    ];
  }

  // fallback (no debería llegar)
  return [t(1, "review", "Grammar", "Repaso", "Repaso general del día.", 30)];
}

// ---------- Generar plan completo ----------
export function generatePlan(): PlanData {
  const questions = buildQuestionBank();
  const qByMonth: Record<number, Question[]> = {};
  for (const q of questions) {
    (qByMonth[q.monthIndex] ||= []).push(q);
  }

  const trimesters: TrimesterPlan[] = [];
  let dayCursor = new Date(START);
  let globalDayIdx = 0;

  for (let tri = 0; tri < 4; tri++) {
    const tdef = TRIMESTER_DEFS[tri];
    const months: MonthPlan[] = [];
    for (let m = 0; m < 3; m++) {
      const monthIdx = tri * 3 + m;
      const def = MONTH_DEFS[monthIdx];
      const monthId = `m${monthIdx + 1}`;
      const monthHolidays: { date: string; name: string }[] = [];

      const weeks: WeekPlan[] = [];
      for (let w = 0; w < 4; w++) {
        const weekId = `${monthId}-w${w + 1}`;
        const weekStart = new Date(dayCursor);
        const days: DayPlan[] = [];
        for (let d = 0; d < 7; d++) {
          const iso = toISO(dayCursor);
          const holidayName = CHILE_HOLIDAYS[iso];
          const weekdayShort = WEEKDAYS_ES[globalDayIdx % 7];
          const isSunday = dayCursor.getDay() === 0;
          const isHoliday = !!holidayName;
          // En semana 4, día 6 (domingo) => test mensual
          const isMonthTestDay = w === 3 && d === 6 && !isHoliday;

          const dayId = `${weekId}-d${d + 1}`;
          let tasks: Task[] = [];

          if (isHoliday) {
            if (!monthHolidays.find((h) => h.date === iso)) {
              monthHolidays.push({ date: iso, name: holidayName });
            }
            tasks = [
              task(`${dayId}-t1`, "rest", null, `Feriado en Chile · ${holidayName}`, "Pausa regenerativa. Si tienes energía: 15 min de exposición pasiva (música/podcast en inglés). ¡Descansa!", 0, "Pausa"),
            ];
          } else if (isMonthTestDay) {
            tasks = [
              task(`${dayId}-t1`, "test", null, "Test mensual", `Realiza la prueba mensual de 25 preguntas. Objetivo: alcanzar el nivel ${def.levelEnd}.`, 45, "Tab Tests"),
              task(`${dayId}-t2`, "review", "Grammar", "Cierre de mes", `Revisa resultados, actualiza tu nivel CEFR y planifica ajustes para el próximo mes.`, 20),
            ];
          } else {
            tasks = buildDayTasks(monthIdx, w, d, globalDayIdx, def, dayId);
          }

          days.push({
            id: dayId,
            index: globalDayIdx,
            date: iso,
            weekday: weekdayShort,
            isHoliday,
            holidayName: holidayName || undefined,
            isRest: isHoliday,
            tasks,
          });

          dayCursor = addDays(dayCursor, 1);
          globalDayIdx++;
        }

        const weekEnd = addDays(weekStart, 6);
        // weekly test: 10 questions sampled from this month's bank
        const weeklyQs = sampleWeekly(qByMonth[monthIdx] || [], 10, `${weekId}`);
        const weeklyTest = {
          id: `${weekId}-test`,
          weekId,
          title: `Test Semanal ${monthIdx * 4 + w + 1}`,
          description: `Control semanal de ${def.name}: ${def.weekThemes[w]}. 10 preguntas sobre gramática, vocabulario e IELTS de la semana.`,
          questionIds: weeklyQs,
        };

        weeks.push({
          id: weekId,
          index: monthIdx * 4 + w,
          number: monthIdx * 4 + w + 1,
          monthId,
          label: `Semana ${w + 1}`,
          theme: def.weekThemes[w],
          dateRange: fmtRange(weekStart, weekEnd),
          days,
          weeklyTest,
          objectives: def.weekObjectives[w] || [],
        });
      }

      // monthly test: 25 questions
      const monthlyQs = sampleMonthly(qByMonth[monthIdx] || [], 25, monthId);
      const monthTest = {
        id: `${monthId}-mtest`,
        monthId,
        title: `Prueba Mensual · ${def.name}`,
        description: `Evaluación de nivel de fin de mes. Objetivo: ${def.levelEnd} (${def.cefr}). 25 preguntas + sección IELTS.`,
        questionIds: monthlyQs,
      };

      months.push({
        id: monthId,
        index: monthIdx,
        number: monthIdx + 1,
        trimesterId: `t${tri + 1}`,
        name: def.name,
        title: def.title,
        levelStart: def.levelStart,
        levelEnd: def.levelEnd,
        cefr: def.cefr,
        objective: def.objective,
        grammar: def.grammar,
        vocabulary: def.vocabulary,
        canadianTopic: def.canadianTopic,
        ieltsFocus: def.ieltsFocus,
        eslUnit: def.eslUnit,
        weeks,
        monthTest,
        holidays: monthHolidays,
      });
    }

    trimesters.push({
      id: `t${tri + 1}`,
      index: tri,
      number: tri + 1,
      name: tdef.name,
      title: tdef.title,
      levelRange: tdef.levelRange,
      goal: tdef.goal,
      accent: tdef.accent,
      months,
    });
  }

  const endDate = addDays(START, globalDayIdx - 1);
  return {
    startDate: toISO(START),
    endDate: toISO(endDate),
    trimesters,
    questions,
  };
}

export const WEEKDAY_LONG = WEEKDAYS_LONG;
