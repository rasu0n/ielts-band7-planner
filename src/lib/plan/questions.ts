import type { Question } from "./types";

// Banco de preguntas para tests semanales (10) y mensuales (25).
// Etiquetadas por monthIndex y skill para muestrear coherente con el currículo.

let counter = 0;
function q(
  monthIndex: number,
  skill: Question["skill"],
  topic: string,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string
): Question {
  counter += 1;
  return {
    id: `q${counter}`,
    monthIndex,
    skill,
    topic,
    prompt,
    options,
    answer,
    explanation,
  };
}

const BANK: Question[] = [];

// ===================== MES 1 · Julio · A2 Present tenses =====================
BANK.push(
  q(0, "Grammar", "Present Simple", "She ____ to work by subway every morning.", ["go", "goes", "going", "is going"], 1, "Present Simple: 3ª persona singular añade -s/-es."),
  q(0, "Grammar", "Present Continuous", "Look! It ____ outside — take your umbrella.", ["snow", "snows", "is snowing", "snowed"], 2, "Present Continuous para algo que ocurre ahora mismo."),
  q(0, "Grammar", "Present vs Continuous", "I usually ____ coffee, but today I ____ tea.", ["drink / drink", "drink / am drinking", "am drinking / drink", "drinking / drinking"], 1, "Rutina (Simple) vs acción temporal hoy (Continuous)."),
  q(0, "Grammar", "There is/are", "There ____ a lot of people at the airport right now.", ["is", "are", "be", "was"], 1, "'People' es plural → there are."),
  q(0, "Grammar", "Questions", "Choose the correct question: '____ do you live?'", ["What", "Where", "Which", "Who"], 1, "'Where' pregunta por lugar."),
  q(0, "Vocabulary", "Greetings", "Someone says 'How's it going?'. The best reply is:", ["I'm 25.", "Pretty good, thanks!", "Bye!", "See you later."], 1, "Respuesta informal natural a 'how's it going?'."),
  q(0, "Vocabulary", "Airport", "At immigration, the officer asks for your ____. ", ["looney", "passport", "toque", "timbit"], 1, "El pasaporte es el documento de migración."),
  q(0, "Vocabulary", "Money", "A Canadian one-dollar coin is called a ____. ", ["toonie", "loonie", "buck", "quarter"], 1, "Loonie = moneda de $1 (tiene un loon)."),
  q(0, "Vocabulary", "Weather", "It's minus ten degrees. You should wear a ____.", ["t-shirt", "swimsuit", "winter coat", "sandals"], 2, "A -10°C se necesita abrigo de invierno."),
  q(0, "Vocabulary", "Numbers", "How do you say '2,500'?", ["two thousand five hundred", "twenty-five hundred only", "two five zero zero", "twenty-five thousands"], 0, "Forma estándar: two thousand five hundred."),
  q(0, "Reading", "Form completion", "A form asks 'Date of birth'. You write:", ["your age", "today's date", "your birth date (DD/MM/YYYY)", "your passport number"], 2, "Date of birth = fecha de nacimiento."),
  q(0, "Listening", "Section 1", "The announcer says 'Gate 24'. You heard:", ["Gate twenty-four", "Gate forty-two", "Gate two four zero", "Gate fourteen"], 0, "24 = twenty-four."),
  q(0, "Grammar", "be/have", "She ____ a valid visa and a work permit.", ["have", "has", "is", "are"], 1, "3ª persona singular: has."),
  q(0, "Grammar", "some/any", "Is there ____ free Wi-Fi at the airport?", ["some", "any", "a", "much"], 1, "En preguntas usamos 'any' con incontables.")
);

// ===================== MES 2 · Agosto · Past tenses =====================
BANK.push(
  q(1, "Grammar", "Past Simple", "Last weekend we ____ a nice apartment downtown.", ["find", "found", "finded", "finding"], 1, "Pasado irregular de find = found."),
  q(1, "Grammar", "Past Simple irreg", "Yesterday I ____ to the bank to open an account.", ["go", "went", "gone", "goed"], 1, "Pasado de go = went."),
  q(1, "Grammar", "Past Continuous", "While I ____ the lease, the landlord called.", ["signed", "was signing", "signing", "sign"], 1, "Acción en progreso en el pasado = Past Continuous."),
  q(1, "Grammar", "Past vs Continuous", "When the phone ____, I ____ dinner.", ["rang / was cooking", "was ringing / cooked", "rang / cooked", "was ringing / was cooking"], 0, "Acción que interrumpe (Simple) + acción en curso (Continuous)."),
  q(1, "Grammar", "used to", "I ____ share an apartment, but now I live alone.", ["use to", "used to", "used", "am used to"], 1, "'used to' + infinitivo para hábitos pasados."),
  q(1, "Vocabulary", "Housing", "The place where you live and pay monthly is a/an ____.", ["landlord", "tenant", "rental apartment", "mortgage"], 2, "Rental apartment = departamento en arriendo."),
  q(1, "Vocabulary", "Banking", "To put money into your account, you make a ____.", ["withdrawal", "deposit", "transfer out", "loan"], 1, "Deposit = depositar dinero."),
  q(1, "Vocabulary", "Utilities", "Electricity, water and internet are called ____. ", ["furniture", "utilities", "appliances", "rent"], 1, "Utilities = servicios básicos."),
  q(1, "Vocabulary", "Neighborhood", "A person who rents from you is your ____. ", ["landlord", "tenant", "neighbour", "roommate"], 1, "Tenant = inquilino."),
  q(1, "Vocabulary", "Furniture", "You sleep on a ____ and keep clothes in a ____.", ["wardrobe / bed", "bed / wardrobe", "sofa / stove", "desk / fridge"], 1, "Bed = cama, wardrobe = clóset."),
  q(1, "Reading", "Matching", "An ad says 'utilities included'. This means:", ["no utilities", "electricity/water included in rent", "pets allowed", "furnished"], 1, "Included = incluidos en el arriendo."),
  q(1, "Listening", "Section 2", "Directions: 'Go straight and turn left at the bank.' You go:", ["right at the bank", "straight then left", "back", "stop now"], 1, "Straight + left at the bank."),
  q(1, "Grammar", "ago", "I moved here three weeks ____.", ["since", "for", "ago", "before"], 2, "'ago' va tras el periodo para el pasado."),
  q(1, "Grammar", "when/while", "____ I was waiting, my phone rang.", ["When", "While", "During", "Since"], 1, "'While' + acción en curso.")
);

// ===================== MES 3 · Septiembre · Present Perfect =====================
BANK.push(
  q(2, "Grammar", "Present Perfect", "I ____ in Toronto for six months.", ["live", "lived", "have lived", "living"], 2, "Present Perfect + for = desde hace."),
  q(2, "Grammar", "PP vs Past Simple", "I ____ sushi for the first time last night.", ["have eaten", "ate", "eat", "eating"], 1, "Tiempo definido 'last night' → Past Simple."),
  q(2, "Grammar", "ever/never", "____ you ____ poutine before?", ["Did / eat", "Have / eaten", "Do / eat", "Are / eating"], 1, "Experiencia de vida → Present Perfect + ever."),
  q(2, "Grammar", "for/since", "She has worked here ____ 2022.", ["for", "since", "from", "ago"], 1, "'Since' + punto en el tiempo."),
  q(2, "Grammar", "already/yet", "Have you finished your report ____?", ["already", "yet", "since", "for"], 1, "Preguntas usan 'yet'."),
  q(2, "Vocabulary", "Jobs", "A person who treats patients is a ____. ", ["teacher", "nurse", "carpenter", "cashier"], 1, "Nurse = enfermero/a."),
  q(2, "Vocabulary", "Workplace", "A document showing your salary is a ____. ", ["pay stub", "receipt", "invoice", "menu"], 0, "Pay stub = nómina/liquidación."),
  q(2, "Vocabulary", "Shopping", "At the checkout you pay with a ____ card.", ["credit", "credit-card", "crediting", "credits"], 0, "Credit card (compuesto)."),
  q(2, "Vocabulary", "Food", "A Canadian coffee-and-donut shop is ____. ", ["Loblaws", "Tim Hortons", "Shoppers", "Canadian Tire"], 1, "Tim Hortons = cafetería canadiense icónica."),
  q(2, "Vocabulary", "Tipping", "A typical tip in a Canadian restaurant is about ____.", ["5%", "15-20%", "0%", "50%"], 1, "15-20% es la norma en Canadá."),
  q(2, "Writing", "Informal letter", "Best opening for an informal email to a friend:", ["Dear Sir/Madam,", "Hi Sam! How are you?", "To whom it may concern:", "Yours faithfully,"], 1, "Informal = saludo casual."),
  q(2, "Reading", "Section 1", "'Full-time position, weekends off.' Means you work:", ["weekends only", "weekdays, weekends free", "nights only", "part-time"], 1, "Weekends off = libres los fines de semana."),
  q(2, "Grammar", "PP Continuous intro", "He ____ all morning — he's exhausted.", ["has been studying", "studied", "studies", "study"], 0, "PP Continuous enfatiza duración hasta ahora."),
  q(2, "Vocabulary", "Workplace", "People you work with are your ____. ", ["colleagues", "costumers", "strangers", "relatives"], 0, "Colleagues = colegas.")
);

// ===================== MES 4 · Octubre · Comparatives/Health =====================
BANK.push(
  q(3, "Grammar", "Comparatives", "Toronto is ____ than Montreal in population.", ["big", "bigger", "biggest", "more big"], 1, "Comparativo de big = bigger."),
  q(3, "Grammar", "Superlatives", "It's the ____ winter I've ever experienced.", ["cold", "colder", "coldest", "most cold"], 2, "Superlativo = the coldest."),
  q(3, "Grammar", "as...as", "Math is ____ difficult ____ physics.", ["as / as", "so / as", "as / than", "more / than"], 0, "Igualdad: as + adj + as."),
  q(3, "Grammar", "too/enough", "The coffee is too ____ to drink.", ["hot", "heat", "hotly", "heating"], 0, "Después de 'too' va adjetivo."),
  q(3, "Grammar", "Quantifiers", "There aren't ____ options for vegetarians here.", ["much", "many", "a lot", "too much"], 1, "Contable plural → many."),
  q(3, "Grammar", "too/enough", "She's not old ____ to drive.", ["too", "enough", "very", "much"], 1, "enough + to + infinitivo."),
  q(3, "Vocabulary", "Education", "Children aged 5-12 attend ____ school.", ["elementary", "high", "university", "college"], 0, "Elementary school = escuela básica."),
  q(3, "Vocabulary", "Health", "If it's an emergency, call ____ in Canada.", ["911", "999", "112", "118"], 0, "911 es el número de emergencias en Canadá."),
  q(3, "Vocabulary", "Body", "You listen with your ____. ", ["eyes", "ears", "nose", "mouth"], 1, "Ears = oídos."),
  q(3, "Vocabulary", "Medical", "A doctor gives you a ____ for medicine.", ["recipe", "prescription", "receipt", "bill"], 1, "Prescription = receta médica."),
  q(3, "Vocabulary", "Emotions", "When you're very happy you feel ____. ", ["exhausted", "thrilled", "anxious", "bored"], 1, "Thrilled = emocionado/a."),
  q(3, "Listening", "Section 3", "Two students 'agree to disagree'. This means they:", ["fight", "accept their different opinions", "become friends", "stop talking forever"], 1, "Acceptan que piensan distinto."),
  q(3, "Grammar", "should", "You ____ see a doctor if the pain continues.", ["should", "mustn't", "can't", "won't"], 0, "should para consejo."),
  q(3, "Vocabulary", "Education", "After secondary school, many go to ____ or university.", ["kindergarten", "daycare", "college", "preschool"], 2, "College/university = educación superior.")
);

// ===================== MES 5 · Noviembre · Modals/Transport =====================
BANK.push(
  q(4, "Grammar", "Modals", "You ____ wear a seatbelt — it's the law.", ["can", "must", "might", "could"], 1, "must = obligación."),
  q(4, "Grammar", "have to", "You ____ pay for the bus — it's free today.", ["have to", "don't have to", "must", "should"], 1, "don't have to = no es necesario."),
  q(4, "Grammar", "mustn't", "You ____ smoke inside the bus.", ["mustn't", "don't have to", "should", "can"], 0, "mustn't = prohibición."),
  q(4, "Grammar", "should", "You ____ take the 501 streetcar to get downtown.", ["should", "mustn't", "can't", "won't"], 0, "should = recomendación."),
  q(4, "Grammar", "Probability", "The roads ____ be icy — drive carefully.", ["mustn't", "might", "don't have to", "shouldn't"], 1, "might = posibilidad."),
  q(4, "Grammar", "can/could", "____ I borrow your PRESTO card?", ["Must", "Could", "Should", "Will"], 1, "Could para pedir permiso educadamente."),
  q(4, "Vocabulary", "Transport", "A card to pay for public transit in Ontario is ____. ", ["PRESTO", "VISA", "OHIP", "SIN"], 0, "PRESTO card."),
  q(4, "Vocabulary", "Driving", "A red traffic light means you must ____. ", ["go", "stop", "slow and go", "turn"], 1, "Red = stop."),
  q(4, "Vocabulary", "Winter", "A warm winter hat in Canada is called a ____. ", ["toque", "tuque only", "beanie only", "cap"], 0, "Toque = gorro de invierno (canadiense)."),
  q(4, "Vocabulary", "Clothing", "A heavy winter jacket is a ____. ", ["parka", "tank top", "shorts", "flip-flops"], 0, "Parka."),
  q(4, "Vocabulary", "Directions", "The opposite of 'turn right' is ____. ", ["turn left", "go straight", "stop", "reverse"], 0, "Turn left."),
  q(4, "Speaking", "Part 1", "Tell me about your hometown. Best response style:", ["Yes.", "One word: big.", "2-3 sentences with a detail and a reason.", "I don't know."], 2, "Expande con detalle y razón."),
  q(4, "Grammar", "had better", "You ____ leave now or you'll miss the bus.", ["has better", "had better", "have better", "would better"], 1, "had better + base form = consejo fuerte."),
  q(4, "Vocabulary", "Transport", "The subway in Toronto is called the ____. ", ["metro", "tube", "subway", "underground"], 2, "En Canadá: subway.")
);

// ===================== MES 6 · Diciembre · Conditionals/Future =====================
BANK.push(
  q(5, "Grammar", "Zero conditional", "If you heat ice, it ____. ", ["melts", "melted", "will melt", "is melting"], 0, "Zero conditional: presente + presente (hecho)."),
  q(5, "Grammar", "First conditional", "If I get my G2, I ____ to work.", ["drive", "will drive", "drove", "would drive"], 1, "First conditional: if + presente, will + base."),
  q(5, "Grammar", "Future will", "I think it ____ snow tomorrow.", ["will", "is going to", "going", "shall"], 0, "Predicción sin evidencia → will."),
  q(5, "Grammar", "going to", "Look at those clouds! It ____ rain.", ["will", "is going to", "rains", "rain"], 1, "Evidencia presente → going to."),
  q(5, "Grammar", "present cont. future", "We ____ our relatives next weekend.", ["are visiting", "visit", "visited", "will visit"], 0, "Plan organizado → present continuous."),
  q(5, "Grammar", "Time clauses", "I'll call you as soon as I ____ home.", ["will arrive", "arrive", "arrived", "arriving"], 1, "Tras time clause usamos presente, no will."),
  q(5, "Grammar", "may/might", "Take an umbrella — it ____ rain later.", ["must", "might", "doesn't have to", "shouldn't"], 1, "might = posibilidad futura."),
  q(5, "Vocabulary", "Travel", "A document allowing you to board a plane is a ____.", ["boarding pass", "baggage", "visa stamp", "ticket stub only"], 0, "Boarding pass = tarjeta de embarque."),
  q(5, "Vocabulary", "Immigration", "PR stands for ____ in Canada.", ["Public Radio", "Permanent Resident", "Prime Minister", "Private Room"], 1, "Permanent Resident."),
  q(5, "Vocabulary", "Driving", "A learner's driving permit in Ontario is a ____.", ["G1", "G full", "M1", "Z class"], 0, "G1 = permiso de aprendiz."),
  q(5, "Vocabulary", "Goals", "Another word for 'aim' or 'objective' is ____. ", ["goal", "problem", "doubt", "failure"], 0, "Goal."),
  q(5, "Writing", "Formal letter", "Best formal closing:", ["Cheers!", "Yours sincerely,", "Bye bye,", "See ya,"], 1, "Yours sincerely = cierre formal."),
  q(5, "Grammar", "First conditional", "If you ____ early, you won't be late.", ["leave", "will leave", "left", "leaving"], 0, "If + presente."),
  q(5, "Vocabulary", "Weather forecast", "'Heavy snow' means:", ["a little snow", "a lot of snow", "no snow", "rain"], 1, "Heavy = abundante.")
);

// ===================== MES 7 · Enero · Reported speech =====================
BANK.push(
  q(6, "Grammar", "Reported speech", "He said he ____ tired.", ["is", "was", "were", "be"], 1, "Present → pasado en reported speech."),
  q(6, "Grammar", "Reported speech", "She said, 'I will call you.' → She said she ____ call me.", ["will", "would", "had", "was"], 1, "will → would."),
  q(6, "Grammar", "Reported speech", "'I am studying.' → He said he ____ studying.", ["is", "was", "has", "were"], 1, "am → was."),
  q(6, "Grammar", "Reported questions", "He asked where I ____. ", ["live", "lived", "am living", "do live"], 1, "Pregunta indirecta: orden de sujeto + pasado."),
  q(6, "Grammar", "say/tell", "She ____ me she was leaving.", ["said", "told", "told to", "say"], 1, "tell + persona."),
  q(6, "Grammar", "Reported commands", "'Close the door.' → He told me ____ the door.", ["close", "to close", "closing", "closed"], 1, "Reported command: to + base."),
  q(6, "Grammar", "reporting verbs", "She ____ me to wait a moment.", ["asked", "asked for", "asking", "asks"], 0, "ask + obj + to + base."),
  q(6, "Vocabulary", "News", "A short news summary is a ____. ", ["headline", "ad", "memo", "invoice"], 0, "Headline = titular."),
  q(6, "Vocabulary", "Opinions", "To agree strongly: 'I ____ agree more.'", ["couldn't", "could", "didn't", "won't"], 0, "I couldn't agree more = acuerdo total."),
  q(6, "Vocabulary", "Media", "CBC is Canada's ____ broadcaster.", ["public", "private only", "sports only", "music only"], 0, "CBC = cadena pública."),
  q(6, "Vocabulary", "Crime", "A person who steals is a ____. ", ["victim", "thief", "judge", "witness"], 1, "Thief = ladrón."),
  q(6, "Speaking", "Part 3", "Giving an opinion, a good opener is:", ["Yes or no?", "In my view, ...", "Maybe yes.", "I don't care."], 1, "In my view introduce opinión."),
  q(6, "Grammar", "Passive intro", "The bridge ____ in 1990.", ["built", "was built", "is building", "builds"], 1, "Pasiva pasada."),
  q(6, "Reading", "Section 3", "'The author is skeptical' means the author ____. ", ["believes fully", "doubts", "is angry", "is happy"], 1, "Skeptical = escéptico.")
);

// ===================== MES 8 · Febrero · Passive voice =====================
BANK.push(
  q(7, "Grammar", "Passive present", "English ____ in many countries.", ["speaks", "is spoken", "speaking", "spoke"], 1, "Pasiva presente: is + past participle."),
  q(7, "Grammar", "Passive past", "The letter ____ yesterday.", ["was sent", "is sent", "sent", "sends"], 0, "Pasiva pasada: was + p.p."),
  q(7, "Grammar", "Passive modal", "This must ____ immediately.", ["do", "be done", "done", "doing"], 1, "modal + be + p.p."),
  q(7, "Grammar", "Passive future", "The report will ____ tomorrow.", ["send", "be sent", "sent", "sending"], 1, "will + be + p.p."),
  q(7, "Grammar", "Causative", "I ____ my car repaired last week.", ["had", "have", "make", "did"], 0, "have something done (pasado had)."),
  q(7, "Grammar", "Two objects", "She was ____ a promotion.", ["given", "gave", "giving", "give"], 0, "Pasiva con dos objetos."),
  q(7, "Grammar", "by + agent", "The novel was ____ by Atwood.", ["wrote", "written", "writing", "writes"], 1, "Past participle de write = written."),
  q(7, "Vocabulary", "Science", "A scientific test is an ____. ", ["experiment", "experience", "expert", "example"], 0, "Experiment."),
  q(7, "Vocabulary", "Environment", "Reusing materials reduces ____. ", ["waste", "waist", "waving", "wanting"], 0, "Waste = desechos."),
  q(7, "Vocabulary", "Processes", "The order of steps in a process is a ____. ", ["sequence", "secret", "section", "season"], 0, "Sequence."),
  q(7, "Vocabulary", "Industry", "Cutting down forests is ____. ", ["deforestation", "reforestation", "planting", "watering"], 0, "Deforestation."),
  q(7, "Writing", "Task 2 opinion", "A good thesis statement in an opinion essay:", ["I will write about X.", "I completely agree that X because A and B.", "Maybe X.", "X is X."], 1, "Tesis clara con razones."),
  q(7, "Grammar", "Connectors", "____ the rain, the match continued.", ["Despite", "Although", "Because", "Since"], 0, "Despite + sustantivo."),
  q(7, "Vocabulary", "Environment", "To make less waste is to ____. ", ["reduce", "produce", "consume", "discard"], 0, "Reduce.")
);

// ===================== MES 9 · Marzo · Complex conditionals =====================
BANK.push(
  q(8, "Grammar", "Second conditional", "If I ____ rich, I would travel the world.", ["am", "were", "will be", "was being"], 1, "Second conditional: if + pasado, would."),
  q(8, "Grammar", "Second conditional", "If she had more time, she ____ French.", ["learns", "would learn", "learned", "will learn"], 1, "would + base."),
  q(8, "Grammar", "Third conditional", "If I ____ harder, I would have passed.", ["studied", "had studied", "study", "would study"], 1, "Third: if + past perfect, would have + p.p."),
  q(8, "Grammar", "Third conditional", "She would have come if she ____ invited.", ["was", "had been", "were", "is"], 1, "had been (pasado perfecto pasiva)."),
  q(8, "Grammar", "wish", "I wish I ____ speak French fluently.", ["can", "could", "will", "would"], 1, "wish + could para deseo presente."),
  q(8, "Grammar", "if only", "If only I ____ more money!", ["have", "had", "will have", "having"], 1, "if only + pasado = deseo presente."),
  q(8, "Grammar", "Mixed", "If I had studied medicine, I ____ a doctor now.", ["would be", "would have been", "am", "will be"], 0, "Mixed: condición pasada, resultado presente."),
  q(8, "Vocabulary", "Citizenship", "A person who legally belongs to a country is a ____. ", ["citizen", "tourist", "visitor", "stranger"], 0, "Citizen."),
  q(8, "Vocabulary", "Multiculturalism", "Many cultures living together = ____ society.", ["monocultural", "multicultural", "rural", "isolated"], 1, "Multicultural."),
  q(8, "Vocabulary", "Indigenous", "The original peoples of Canada are ____ peoples.", ["indigenous", "immigrant", "foreign", "new"], 0, "Indigenous."),
  q(8, "Vocabulary", "Bilingualism", "Canada has two official languages: English and ____. ", ["Spanish", "French", "German", "Portuguese"], 1, "Francés."),
  q(8, "Reading", "Full mock", "'Nonetheless' is closest in meaning to:", ["Therefore", "However", "Moreover", "Namely"], 1, "Nonetheless = sin embargo."),
  q(8, "Grammar", "I'd rather", "I'd rather you ____ smoke here.", ["don't", "didn't", "won't", "not"], 1, "I'd rather + sujeto + pasado."),
  q(8, "Listening", "Full mock", "Speaker says 'It's postponed'. This means it is:", ["cancelled forever", "moved to a later time", "approved", "finished"], 1, "Postponed = aplazado.")
);

// ===================== MES 10 · Abril · Writing mastery =====================
BANK.push(
  q(9, "Grammar", "Relative clauses", "The woman ____ lives next door is a nurse.", ["who", "which", "whose", "where"], 0, "who para personas."),
  q(9, "Grammar", "Relative clauses", "Toronto, ____ is the largest city, is diverse.", ["that", "which", "who", "whose"], 1, "Non-defining con coma → which."),
  q(9, "Grammar", "whose", "That's the student ____ project won.", ["who", "whose", "which", "that"], 1, "whose = posesivo."),
  q(9, "Grammar", "where", "This is the café ____ we met.", ["which", "where", "that", "who"], 1, "where para lugar."),
  q(9, "Grammar", "Nominalization", "More formal: 'They decided quickly.' →", ["Their decision was quick.", "They quick decided.", "Quickly they decide.", "Decide they quick."], 0, "Nominalización: decisión como sustantivo."),
  q(9, "Grammar", "Cleft", "Emphatic: '____ my motivation that got me here.'", ["It was", "There was", "That was", "This is"], 0, "It-cleft para énfasis."),
  q(9, "Vocabulary", "Formal", "Formal for 'get':", ["obtain", "grab", "snatch", "pick up"], 0, "Obtain es más formal."),
  q(9, "Vocabulary", "Discourse", "'However' marks:", ["addition", "contrast", "cause", "example"], 1, "Contrast."),
  q(9, "Vocabulary", "Collocations", "Correct collocation:", ["make a decision", "do a decision", "take a decision only UK", "have a decision"], 0, "make a decision (NA)."),
  q(9, "Vocabulary", "Linkers", "To introduce a result:", ["Therefore", "Although", "Despite", "Whereas"], 0, "Therefore = por lo tanto."),
  q(9, "Writing", "Task 1 GT", "A complaint letter should be:", ["rude", "polite but firm", "overly emotional", "very short one line"], 1, "Tono firme y cortés."),
  q(9, "Writing", "Task 2", "A Band 7 essay needs:", ["only simple sentences", "a range of complex structures", "no paragraphs", "informal slang"], 1, "Variedad de estructuras complejas."),
  q(9, "Grammar", "Inversion", "Never ____ such beauty.", ["I have seen", "have I seen", "I saw", "did I saw"], 1, "Inversión tras 'Never' negativo."),
  q(9, "Vocabulary", "Cohesion", "Best referent: 'Canadians love hockey. ____ are proud of it.'", ["They", "It", "Them", "Their"], 0, "They = Canadians.")
);

// ===================== MES 11 · Mayo · Speaking/Listening =====================
BANK.push(
  q(10, "Grammar", "Modal perfect", "You ____ been more careful — you broke it!", ["should have", "should", "must", "can"], 0, "should have + p.p = críticas al pasado."),
  q(10, "Grammar", "Modal perfect", "She's not here. She ____ missed the bus.", ["must have", "should have", "can have", "would"], 0, "must have = deducción pasada."),
  q(10, "Grammar", "Modal perfect", "I ____ studied law, but I chose engineering.", ["could have", "could", "can have", "must have"], 0, "could have = posibilidad no realizada."),
  q(10, "Vocabulary", "Idioms", "'Break the ice' means:", ["break something cold", "start a conversation", "stop talking", "get angry"], 1, "Romper el hielo."),
  q(10, "Vocabulary", "Phrasal", "'Give up' means:", ["continue", "quit", "give away", "increase"], 1, "rendirse."),
  q(10, "Vocabulary", "Phrasal", "'Look forward to' is followed by:", ["base form", "-ing form", "to + base", "bare infinitive"], 1, "look forward to + -ing."),
  q(10, "Vocabulary", "Slang", "'Double-double' in Canada usually means:", ["two coffees", "a coffee with two creams and two sugars", "a hockey term", "two dollars"], 1, "Café Tim Hortons con 2 crema 2 azúcar."),
  q(10, "Vocabulary", "Slang", "Canadians often end sentences with ____ for emphasis.", ["eh?", "innit", "y'all", "mate"], 0, "eh? típico canadiense."),
  q(10, "Vocabulary", "Collocations", "Correct:", ["do a mistake", "make a mistake", "have a mistake", "take a mistake"], 1, "make a mistake."),
  q(10, "Speaking", "Fluency", "Best Part 2 strategy:", ["Memorize a script", "Use 1 min to plan key points, then speak 2 min", "Say nothing", "Read from notes"], 1, "Planear puntos clave y hablar."),
  q(10, "Listening", "Section 4", "Lectures usually require you to identify:", ["names only", "main ideas and supporting detail", "prices", "phone numbers"], 1, "Ideas principales y detalles."),
  q(10, "Speaking", "Discourse", "To add a point:", ["Whatever.", "On top of that, ...", "So what?", "Not really."], 1, "On top of that = además."),
  q(10, "Grammar", "Cleft", "'What I need is rest.' This is a:", ["question", "cleft sentence for emphasis", "passive", "conditional"], 1, "What-cleft."),
  q(10, "Vocabulary", "Idioms", "'Piece of cake' means:", ["a dessert", "very easy", "a problem", "expensive"], 1, "Muy fácil.")
);

// ===================== MES 12 · Junio-Julio · Band 7 review =====================
BANK.push(
  q(11, "Grammar", "Review", "Choose the correct sentence:", ["He don't like coffee.", "He doesn't like coffee.", "He not like coffee.", "He isn't like coffee."], 1, "3ª persona: doesn't."),
  q(11, "Grammar", "Review", "Correct:", ["I have 20 years.", "I am 20 years old.", "I am 20 years.", "I have 20 years old."], 1, "I am 20 years old."),
  q(11, "Grammar", "Review", "Correct:", ["She can to drive.", "She can drives.", "She can drive.", "She cans drive."], 2, "modal + base."),
  q(11, "Grammar", "Review", "Correct passive:", ["The cake was bake by her.", "The cake was baked by her.", "The cake is bake by her.", "The cake baked was by her."], 1, "was + p.p."),
  q(11, "Vocabulary", "Paraphrase", "Paraphrase 'big':", ["tiny", "small", "large", "narrow"], 2, "large."),
  q(11, "Vocabulary", "Paraphrase", "Paraphrase 'happy':", ["delighted", "sad", "angry", "tired"], 0, "delighted."),
  q(11, "Vocabulary", "Precision", "'Money you borrow from a bank' = a ____. ", ["gift", "loan", "fine", "tip"], 1, "loan."),
  q(11, "Reading", "Strategy", "In True/False/Not Given, 'Not Given' means:", ["the statement is false", "the text doesn't give enough info", "you disagree", "it's an opinion"], 1, "No hay información suficiente."),
  q(11, "Listening", "Strategy", "Before listening you should:", ["read the questions and predict", "close your eyes", "talk to your neighbour", "write random notes"], 0, "Predecir con las preguntas."),
  q(11, "Writing", "Strategy", "Task 2 time management (40 min):", ["30 min writing, 10 min planning+checking", "40 min writing only", "5 min plan, 35 min write", "all checking"], 0, "Planificar + escribir + revisar."),
  q(11, "Speaking", "Strategy", "If you don't understand a question:", ["stay silent", "ask politely to repeat/clarify", "say 'I don't know'", "leave"], 1, "Pedir aclaración educadamente."),
  q(11, "Grammar", "Review", "Correct conditional: 'If it rains, we ____ inside.'", ["stay", "will stay", "stayed", "would stay"], 1, "First conditional."),
  q(11, "Vocabulary", "IELTS", "'Significant' is closest to:", ["small", "important", "cheap", "easy"], 1, "Important."),
  q(11, "Reading", "Strategy", "Skimming means:", ["reading every word", "reading quickly for gist", "not reading", "reading aloud"], 1, "Lectura rápida por idea general."),
  q(11, "Writing", "Band 7", "Band 7 vocabulary requires:", ["basic words only", "less common vocabulary with some awareness of style", "no spelling accuracy", "repetition"], 1, "Léxico menos común + conciencia de estilo."),
  q(11, "Grammar", "Review", "Correct:", ["The informations are useful.", "The information is useful.", "The information are useful.", "Informations is useful."], 1, "Information es incontable.")
);

export function buildQuestionBank(): Question[] {
  return BANK;
}

// Muestreo determinista por seed para tests estables
function seededShuffle<T>(arr: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const rng = () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function sampleWeekly(pool: Question[], n: number, seed: string): string[] {
  if (pool.length === 0) return [];
  const shuffled = seededShuffle(pool, `w-${seed}`);
  return shuffled.slice(0, Math.min(n, shuffled.length)).map((q) => q.id);
}

export function sampleMonthly(pool: Question[], n: number, seed: string): string[] {
  if (pool.length === 0) return [];
  // Mezcla y repite si hace falta para llegar a n (rara vez, banco ~14 por mes)
  const shuffled = seededShuffle(pool, `m-${seed}`);
  const out: string[] = [];
  let i = 0;
  while (out.length < n && shuffled.length > 0) {
    out.push(shuffled[i % shuffled.length].id);
    i++;
    if (i > n * 3) break;
  }
  return out.slice(0, n);
}
