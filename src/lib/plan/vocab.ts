// Vocabulary bank for flashcards — derived from the curriculum's monthly themes.
// Each card has a front (EN) and back (ES), tagged by month and category.

export interface VocabCard {
  id: string;
  front: string;
  back: string;
  example: string;
  monthIndex: number; // 0-11
  category: string;
}

export const VOCAB_BANK: VocabCard[] = [
  // ===== Month 0: Julio · Arrival =====
  { id: "v0-1", front: "passport", back: "pasaporte", example: "Show me your passport, please.", monthIndex: 0, category: "Airport" },
  { id: "v0-2", front: "boarding pass", back: "tarjeta de embarque", example: "Have your boarding pass ready.", monthIndex: 0, category: "Airport" },
  { id: "v0-3", front: "customs", back: "aduana", example: "Nothing to declare at customs.", monthIndex: 0, category: "Airport" },
  { id: "v0-4", front: "loonie", back: "moneda de $1 canadiense", example: "A coffee costs a loonie.", monthIndex: 0, category: "Money" },
  { id: "v0-5", front: "toonie", back: "moneda de $2 canadiense", example: "I need a toonie for the cart.", monthIndex: 0, category: "Money" },
  { id: "v0-6", front: "SIN", back: "Social Insurance Number", example: "Apply for your SIN first.", monthIndex: 0, category: "Trámites" },
  { id: "v0-7", front: "chilly", back: "fresco/frío", example: "It's chilly outside — wear a jacket.", monthIndex: 0, category: "Weather" },
  { id: "v0-8", front: "arrival", back: "llegada", example: "Welcome on your arrival to Canada.", monthIndex: 0, category: "Airport" },

  // ===== Month 1: Agosto · Housing =====
  { id: "v1-1", front: "landlord", back: "arrendador", example: "Call the landlord about the leak.", monthIndex: 1, category: "Housing" },
  { id: "v1-2", front: "tenant", back: "inquilino", example: "I'm the tenant of apartment 4B.", monthIndex: 1, category: "Housing" },
  { id: "v1-3", front: "lease", back: "contrato de arriendo", example: "Sign a one-year lease.", monthIndex: 1, category: "Housing" },
  { id: "v1-4", front: "utilities", back: "servicios básicos", example: "Utilities are not included.", monthIndex: 1, category: "Housing" },
  { id: "v1-5", front: "deposit", back: "depósito/garantía", example: "Pay first and last as deposit.", monthIndex: 1, category: "Housing" },
  { id: "v1-6", front: "furnished", back: "amoblado", example: "Is the apartment furnished?", monthIndex: 1, category: "Housing" },
  { id: "v1-7", front: "withdrawal", back: "retiro (banco)", example: "Make a withdrawal from the ATM.", monthIndex: 1, category: "Banking" },
  { id: "v1-8", front: "wardrobe", back: "clóset/armario", example: "Hang your coat in the wardrobe.", monthIndex: 1, category: "Furniture" },

  // ===== Month 2: Septiembre · Work =====
  { id: "v2-1", front: "pay stub", back: "liquidación de sueldo", example: "Check your pay stub for deductions.", monthIndex: 2, category: "Work" },
  { id: "v2-2", front: "colleague", back: "colega", example: "My colleague helped me today.", monthIndex: 2, category: "Work" },
  { id: "v2-3", front: "shift", back: "turno (laboral)", example: "I work the night shift.", monthIndex: 2, category: "Work" },
  { id: "v2-4", front: "tip", back: "propina", example: "Leave a 15% tip.", monthIndex: 2, category: "Food" },
  { id: "v2-5", front: "full-time", back: "jornada completa", example: "It's a full-time position.", monthIndex: 2, category: "Work" },
  { id: "v2-6", front: "checkout", back: "caja (de tienda)", example: "Pay at the checkout.", monthIndex: 2, category: "Shopping" },
  { id: "v2-7", front: "groceries", back: "comestibles", example: "I buy groceries on weekends.", monthIndex: 2, category: "Food" },
  { id: "v2-8", front: "receipt", back: "recibo", example: "Keep the receipt for returns.", monthIndex: 2, category: "Shopping" },

  // ===== Month 3: Octubre · Education/Health =====
  { id: "v3-1", front: "elementary school", back: "escuela básica", example: "Kids start elementary school at age 6.", monthIndex: 3, category: "Education" },
  { id: "v3-2", front: "prescription", back: "receta médica", example: "The doctor gave me a prescription.", monthIndex: 3, category: "Health" },
  { id: "v3-3", front: "appointment", back: "cita (médica)", example: "Book an appointment with your GP.", monthIndex: 3, category: "Health" },
  { id: "v3-4", front: "emergency", back: "emergencia", example: "Call 911 in an emergency.", monthIndex: 3, category: "Health" },
  { id: "v3-5", front: "symptom", back: "síntoma", example: "Describe your symptoms to the nurse.", monthIndex: 3, category: "Health" },
  { id: "v3-6", front: "college", back: "instituto/college", example: "She goes to a community college.", monthIndex: 3, category: "Education" },
  { id: "v3-7", front: "thrilled", back: "emocionado/a", example: "I'm thrilled about the trip!", monthIndex: 3, category: "Emotions" },
  { id: "v3-8", front: "anxious", back: "ansioso/a", example: "Don't be anxious about the exam.", monthIndex: 3, category: "Emotions" },

  // ===== Month 4: Noviembre · Transport/Winter =====
  { id: "v4-1", front: "PRESTO card", back: "tarjeta de transporte (ON)", example: "Tap your PRESTO card to board.", monthIndex: 4, category: "Transport" },
  { id: "v4-2", front: "toque", back: "gorro de invierno (canadiense)", example: "Put on your toque — it's freezing!", monthIndex: 4, category: "Winter" },
  { id: "v4-3", front: "parka", back: "abrigo de invierno", example: "A good parka is essential here.", monthIndex: 4, category: "Winter" },
  { id: "v4-4", front: "icy", back: "helado/resbaladizo", example: "The roads are icy today.", monthIndex: 4, category: "Winter" },
  { id: "v4-5", front: "subway", back: "metro (Canadá)", example: "Take the subway downtown.", monthIndex: 4, category: "Transport" },
  { id: "v4-6", front: "streetcar", back: "tranvía", example: "The 501 streetcar goes east.", monthIndex: 4, category: "Transport" },
  { id: "v4-7", front: "intersection", back: "intersección", example: "Meet me at the intersection.", monthIndex: 4, category: "Transport" },
  { id: "v4-8", front: "pedestrian", back: "peatón", example: "Yield to pedestrians at the crosswalk.", monthIndex: 4, category: "Transport" },

  // ===== Month 5: Diciembre · Future/PR =====
  { id: "v5-1", front: "boarding pass", back: "tarjeta de embarque", example: "Print your boarding pass online.", monthIndex: 5, category: "Travel" },
  { id: "v5-2", front: "Permanent Resident", back: "Residente Permanente (PR)", example: "She became a Permanent Resident last year.", monthIndex: 5, category: "Immigration" },
  { id: "v5-3", front: "G1 license", back: "permiso de aprendiz (ON)", example: "Pass the written test for your G1 license.", monthIndex: 5, category: "Driving" },
  { id: "v5-4", front: "goal", back: "meta/objetivo", example: "My goal is to reach Band 7.", monthIndex: 5, category: "Goals" },
  { id: "v5-5", front: "heavy snow", back: "nieve abundante", example: "Expect heavy snow tonight.", monthIndex: 5, category: "Weather" },
  { id: "v5-6", front: "forecast", back: "pronóstico", example: "The forecast says rain tomorrow.", monthIndex: 5, category: "Weather" },
  { id: "v5-7", front: "destination", back: "destino", example: "What's your final destination?", monthIndex: 5, category: "Travel" },
  { id: "v5-8", front: "apply for", back: "postular a/solicitar", example: "Apply for your PR card.", monthIndex: 5, category: "Immigration" },

  // ===== Month 6: Enero · Reported speech =====
  { id: "v6-1", front: "headline", back: "titular", example: "Read the headline first.", monthIndex: 6, category: "Media" },
  { id: "v6-2", front: "citizen", back: "ciudadano/a", example: "He's a Canadian citizen.", monthIndex: 6, category: "Society" },
  { id: "v6-3", front: "broadcast", back: "transmisión", example: "The news broadcast starts at 6.", monthIndex: 6, category: "Media" },
  { id: "v6-4", front: "skeptical", back: "escéptico/a", example: "I'm skeptical about that claim.", monthIndex: 6, category: "Opinions" },
  { id: "v6-5", front: "reportedly", back: "según se informa", example: "Reportedly, prices will rise.", monthIndex: 6, category: "Media" },
  { id: "v6-6", front: "claim", back: "afirmación/declaración", example: "I disagree with that claim.", monthIndex: 6, category: "Opinions" },
  { id: "v6-7", front: "thief", back: "ladrón", example: "The thief was caught on camera.", monthIndex: 6, category: "Crime" },
  { id: "v6-8", front: "witness", back: "testigo", example: "The witness saw everything.", monthIndex: 6, category: "Crime" },

  // ===== Month 7: Febrero · Passive/Processes =====
  { id: "v7-1", front: "experiment", back: "experimento", example: "The experiment was a success.", monthIndex: 7, category: "Science" },
  { id: "v7-2", front: "waste", back: "desechos", example: "Reduce your household waste.", monthIndex: 7, category: "Environment" },
  { id: "v7-3", front: "sequence", back: "secuencia", example: "Follow the sequence of steps.", monthIndex: 7, category: "Process" },
  { id: "v7-4", front: "deforestation", back: "deforestación", example: "Deforestation harms the climate.", monthIndex: 7, category: "Environment" },
  { id: "v7-5", front: "reduce", back: "reducir", example: "Reduce, reuse, recycle.", monthIndex: 7, category: "Environment" },
  { id: "v7-6", front: "manufacture", back: "fabricar", example: "These cars are manufactured in Ontario.", monthIndex: 7, category: "Industry" },
  { id: "v7-7", front: "consequently", back: "en consecuencia", example: "It rained; consequently, the match was cancelled.", monthIndex: 7, category: "Connectors" },
  { id: "v7-8", front: "despite", back: "a pesar de", example: "Despite the cold, we went out.", monthIndex: 7, category: "Connectors" },

  // ===== Month 8: Marzo · Conditionals =====
  { id: "v8-1", front: "multicultural", back: "multicultural", example: "Canada is a multicultural society.", monthIndex: 8, category: "Society" },
  { id: "v8-2", front: "indigenous", back: "indígena/originario", example: "Indigenous peoples have lived here for millennia.", monthIndex: 8, category: "Society" },
  { id: "v8-3", front: "bilingualism", back: "bilingüismo", example: "Bilingualism is part of Canadian identity.", monthIndex: 8, category: "Society" },
  { id: "v8-4", front: "postponed", back: "aplazado/a", example: "The meeting was postponed to Friday.", monthIndex: 8, category: "General" },
  { id: "v8-5", front: "nonetheless", back: "sin embargo", example: "It was late; nonetheless, we continued.", monthIndex: 8, category: "Connectors" },
  { id: "v8-6", front: "hypothetical", back: "hipotético/a", example: "That's a hypothetical scenario.", monthIndex: 8, category: "General" },
  { id: "v8-7", front: "regret", back: "arrepentirse", example: "I regret not studying more.", monthIndex: 8, category: "Emotions" },
  { id: "v8-8", front: "fluently", back: "fluidamente", example: "She speaks French fluently.", monthIndex: 8, category: "General" },

  // ===== Month 9: Abril · Writing mastery =====
  { id: "v9-1", front: "obtain", back: "obtener (formal)", example: "You can obtain a form at the office.", monthIndex: 9, category: "Formal" },
  { id: "v9-2", front: "therefore", back: "por lo tanto", example: "It was late; therefore, I left.", monthIndex: 9, category: "Connectors" },
  { id: "v9-3", front: "make a decision", back: "tomar una decisión", example: "We need to make a decision today.", monthIndex: 9, category: "Collocation" },
  { id: "v9-4", front: "significant", back: "significativo/important", example: "There's a significant difference.", monthIndex: 9, category: "Formal" },
  { id: "v9-5", front: "nevertheless", back: "no obstante", example: "It was hard; nevertheless, she tried.", monthIndex: 9, category: "Connectors" },
  { id: "v9-6", front: "emphasize", back: "enfatizar", example: "I want to emphasize this point.", monthIndex: 9, category: "Formal" },
  { id: "v9-7", front: "coherent", back: "coherente", example: "Your essay is coherent and clear.", monthIndex: 9, category: "Writing" },
  { id: "v9-8", front: "concise", back: "conciso/a", example: "Keep your answer concise.", monthIndex: 9, category: "Writing" },

  // ===== Month 10: Mayo · Speaking/Listening =====
  { id: "v10-1", front: "break the ice", back: "romper el hielo", example: "He told a joke to break the ice.", monthIndex: 10, category: "Idiom" },
  { id: "v10-2", front: "give up", back: "rendirse", example: "Don't give up on your dreams.", monthIndex: 10, category: "Phrasal" },
  { id: "v10-3", front: "look forward to", back: "esperar con ansias", example: "I look forward to seeing you.", monthIndex: 10, category: "Phrasal" },
  { id: "v10-4", front: "double-double", back: "café con 2 crema y 2 azúcar", example: "I'll grab a double-double at Tim's.", monthIndex: 10, category: "Slang" },
  { id: "v10-5", front: "piece of cake", back: "muy fácil", example: "The test was a piece of cake.", monthIndex: 10, category: "Idiom" },
  { id: "v10-6", front: "on top of that", back: "además", example: "On top of that, it was raining.", monthIndex: 10, category: "Discourse" },
  { id: "v10-7", front: "make a mistake", back: "cometer un error", example: "Everyone makes mistakes.", monthIndex: 10, category: "Collocation" },
  { id: "v10-8", front: "should have", back: "debiera haber (crítica pasada)", example: "You should have studied more.", monthIndex: 10, category: "Grammar" },

  // ===== Month 11: Junio-Julio · Sprint =====
  { id: "v11-1", front: "skimming", back: "lectura rápida (gist)", example: "Skimming helps with Section 3.", monthIndex: 11, category: "IELTS" },
  { id: "v11-2", front: "scanning", back: "búsqueda de info específica", example: "Use scanning for names and dates.", monthIndex: 11, category: "IELTS" },
  { id: "v11-3", front: "Not Given", back: "No se indica (TFNG)", example: "Choose 'Not Given' when there's no info.", monthIndex: 11, category: "IELTS" },
  { id: "v11-4", front: "loan", back: "préstamo", example: "I took out a bank loan.", monthIndex: 11, category: "Finance" },
  { id: "v11-5", front: "time management", back: "gestión del tiempo", example: "Time management is key in IELTS.", monthIndex: 11, category: "IELTS" },
  { id: "v11-6", front: "delighted", back: "encantado/a", example: "I'm delighted to meet you.", monthIndex: 11, category: "Formal" },
  { id: "v11-7", front: "large", back: "grande (formal)", example: "A large number of students attended.", monthIndex: 11, category: "Paraphrase" },
  { id: "v11-8", front: "achieve", back: "alcanzar/lograr", example: "Achieve your goal of Band 7.", monthIndex: 11, category: "Goals" },
];

export function cardsForMonths(monthIndexes: number[]): VocabCard[] {
  return VOCAB_BANK.filter((c) => monthIndexes.includes(c.monthIndex));
}

// Build a deck: prioritize cards in lower Leitner boxes (due for review)
export function buildDeck(
  flashState: import("./types").FlashcardState,
  maxCards: number = 20
): VocabCard[] {
  // Cards never seen → box 0 (highest priority)
  // Cards in box 1 → high priority
  // Higher boxes → lower priority
  const withPriority = VOCAB_BANK.map((c) => {
    const st = flashState[c.id];
    const box = st?.box ?? 0;
    return { card: c, box };
  });
  withPriority.sort((a, b) => a.box - b.box);
  return withPriority.slice(0, maxCards).map((x) => x.card);
}
