import type { CourseAssistant } from "../../domain/ai-guide.js";
import type { UiLang } from "./i18n.js";

export interface ChooseQuestion {
  id: string;
  question: string;
  options: Array<{
    label: string;
    hint: string;
    pick: CourseAssistant;
  }>;
}

export interface CatalogStrings {
  coursesEyebrow: string;
  coursesH2: string;
  coursesLead: string;
  lessonsCount: string;
  openCourse: string;
  doneOf: string;
  toolsEyebrow: string;
  toolsH2: string;
  toolsLead: string;
  chooseCardTitle: string;
  chooseCardSub: string;
  chooseCardCta: string;
  phrasesCardTitle: string;
  phrasesCardSub: string;
  phrasesCardCta: string;
  myLessonsEyebrow: string;
  myLessonsH2: string;
  myLessonsLead: string;
  disclaimer: string;
  course: {
    backToCatalog: string;
    bestForLabel: string;
    progressDone: string;
    startFirst: string;
    continueLesson: string;
    allDoneCta: string;
    lessonPrefix: string;
    statusDone: string;
    statusNext: string;
    stepsLabel: string;
    minLabel: string;
    helpfulTools: string;
  };
  lesson: {
    backToCourse: string;
    backToCatalog: string;
    iconNote: string;
    nextLesson: string;
    markDoneSaved: string;
  };
  choose: {
    pageTitle: string;
    eyebrow: string;
    h1: string;
    lead: string;
    questionOf: string;
    back: string;
    resultEyebrow: string;
    resultTitle: string;
    startFirstLesson: string;
    openFullCourse: string;
    startOver: string;
    reasons: Record<CourseAssistant, string>;
    questions: ChooseQuestion[];
  };
  phrases: {
    pageTitle: string;
    eyebrow: string;
    h1: string;
    lead: string;
    allFilter: string;
    whenLabel: string;
    copy: string;
    copied: string;
    tryInCourse: string;
  };
}

export const CATALOG_STRINGS: Record<UiLang, CatalogStrings> = {
  bg: {
    coursesEyebrow: "Курсове по асистент",
    coursesH2: "Избери AI помощник и научи основите",
    coursesLead: "Четири спокойни курса с подробни стъпки — къде да натиснеш, кога и какво да кажеш.",
    lessonsCount: "{n} урока · {m} мин",
    openCourse: "Отвори курса",
    doneOf: "{d} от {t} готови",
    toolsEyebrow: "Полезни помощници",
    toolsH2: "Бърза помощ за всеки ден",
    toolsLead: "Без регистрации и без сложни термини.",
    chooseCardTitle: "Кой AI да ползвам?",
    chooseCardSub: "Отговори на 4 кратки въпроса и виж от кой помощник е най-лесно да започнеш.",
    chooseCardCta: "Помогни ми да избера",
    phrasesCardTitle: "Готови фрази за копиране",
    phrasesCardSub: "Проверени изречения за лекарства, сметки, писма, проверка за измама и „обясни по-просто“.",
    phrasesCardCta: "Отвори фразите",
    myLessonsEyebrow: "От теб и близките ти",
    myLessonsH2: "Моите уроци",
    myLessonsLead: "Лични уроци, създадени и споделени през StepSnap.",
    disclaimer:
      "StepSnap е независим учебен проект и не е свързан с OpenAI, Google, Anthropic или xAI. Имената се използват само за обучение.",
    course: {
      backToCatalog: "Всички курсове",
      bestForLabel: "Най-подходящ за",
      progressDone: "{d} от {t} урока завършени",
      startFirst: "Започни с урок 1",
      continueLesson: "Продължи с урок {n}",
      allDoneCta: "Преговори от урок 1",
      lessonPrefix: "Урок {n}",
      statusDone: "Завършен",
      statusNext: "Следващ",
      stepsLabel: "стъпки",
      minLabel: "мин",
      helpfulTools: "Полезно към курса",
    },
    lesson: {
      backToCourse: "Назад към курса {name}",
      backToCatalog: "Всички курсове",
      iconNote: "Иконите може да са на леко различно място според телефона и версията на приложението.",
      nextLesson: "Следващ урок",
      markDoneSaved: "Урокът е отбелязан като завършен на това устройство.",
    },
    choose: {
      pageTitle: "Кой AI да ползвам? · StepSnap",
      eyebrow: "Спокоен избор за 30 секунди",
      h1: "Кой AI помощник е най-удобен за теб?",
      lead: "Отговори на 4 прости въпроса. Ще ти предложим един помощник и първия му урок.",
      questionOf: "Въпрос {n} от {t}",
      back: "Назад",
      resultEyebrow: "Спокойна препоръка",
      resultTitle: "Започни с {name}",
      startFirstLesson: "Отвори първия урок",
      openFullCourse: "Виж целия курс",
      startOver: "Започни отначало",
      reasons: {
        chatgpt: "ChatGPT е най-естествен за разговор с глас, снимки и първи спокойни стъпки.",
        gemini: "Gemini работи много удобно на Android телефон, разбира глас и чете снимки на етикети и сметки.",
        claude: "Claude обяснява най-подредено дълги документи и пише много учтиви писма и молби.",
        grok: "Grok дава кратки, директни отговори и помага бързо при проверка на новини и съмнителни SMS-и.",
      },
      questions: [
        {
          id: "goal",
          question: "Какво искаш да правиш най-често с AI?",
          options: [
            { label: "Да говоря с глас и да питам всякакви неща", hint: "Без писане на малката клавиатура", pick: "chatgpt" },
            { label: "Да снимам лекарства, етикети или сметки", hint: "Бързо обяснение от снимка", pick: "gemini" },
            { label: "Да пиша учтиви писма и да разбирам документи", hint: "Молби, имейли и дълги текстове", pick: "claude" },
            { label: "Да проверявам новини и съмнителни SMS-и", hint: "Кратки и директни отговори", pick: "grok" },
          ],
        },
        {
          id: "input",
          question: "Как ти е най-удобно да задаваш въпроса?",
          options: [
            { label: "Като говоря спокойно на микрофона", hint: "Естествен разговор", pick: "chatgpt" },
            { label: "Като покажа снимка от телефона си", hint: "Камера и галерия", pick: "gemini" },
            { label: "Като прикача писмо или напиша подробно", hint: "Подредено четене", pick: "claude" },
            { label: "С кратък, бърз въпрос", hint: "Направо по темата", pick: "grok" },
          ],
        },
        {
          id: "style",
          question: "Какъв отговор ти допада най-много?",
          options: [
            { label: "Топъл, човешки и разговорен", hint: "Като близък човек", pick: "chatgpt" },
            { label: "Практичен и свързан с телефона ми", hint: "Удобен на Android", pick: "gemini" },
            { label: "Спокоен, учтив и добре подреден", hint: "Ясни точки без шум", pick: "claude" },
            { label: "Много кратък и право в целта", hint: "Без дълги уводи", pick: "grok" },
          ],
        },
        {
          id: "device",
          question: "На какво устройство ще го ползваш най-често?",
          options: [
            { label: "Android телефон (Samsung, Xiaomi и др.)", hint: "Вградена поддръжка от Google", pick: "gemini" },
            { label: "iPhone или iPad", hint: "Лесен гласов режим", pick: "chatgpt" },
            { label: "Компютър или лаптоп за писма и документи", hint: "Удобно за дълги текстове", pick: "claude" },
            { label: "Няма значение — важно е да е бързо", hint: "Кратки ежедневни проверки", pick: "grok" },
          ],
        },
      ],
    },
    phrases: {
      pageTitle: "Готови фрази за AI · StepSnap",
      eyebrow: "Копирай с 1 натискане",
      h1: "Готови фрази за всеки ден",
      lead: "Не се чуди как да попиташ. Копирай готова фраза и я постави в ChatGPT, Gemini, Claude или Grok.",
      allFilter: "Всички",
      whenLabel: "Кога да я ползваш:",
      copy: "Копирай",
      copied: "Копирано",
      tryInCourse: "Виж курсовете",
    },
  },
  en: {
    coursesEyebrow: "Courses by assistant",
    coursesH2: "Pick an AI helper and learn the essentials",
    coursesLead: "Four calm courses with clear steps — where to tap, when, and what to say.",
    lessonsCount: "{n} lessons · {m} min",
    openCourse: "Open course",
    doneOf: "{d} of {t} done",
    toolsEyebrow: "Everyday tools",
    toolsH2: "Quick help when you need it",
    toolsLead: "No account required and no technical jargon.",
    chooseCardTitle: "Which AI should I use?",
    chooseCardSub: "Answer 4 short questions to see which assistant is the easiest place to start.",
    chooseCardCta: "Help me choose",
    phrasesCardTitle: "Ready phrases to copy",
    phrasesCardSub: "Tested phrases for medicine leaflets, bills, letters, scam checks, and “explain more simply”.",
    phrasesCardCta: "Open phrase library",
    myLessonsEyebrow: "From you & your family",
    myLessonsH2: "My lessons",
    myLessonsLead: "Personal lessons created and shared with StepSnap.",
    disclaimer:
      "StepSnap is an independent learning guide and is not affiliated with OpenAI, Google, Anthropic, or xAI. Names are used only for educational guidance.",
    course: {
      backToCatalog: "All courses",
      bestForLabel: "Best for",
      progressDone: "{d} of {t} lessons completed",
      startFirst: "Start lesson 1",
      continueLesson: "Continue with lesson {n}",
      allDoneCta: "Review from lesson 1",
      lessonPrefix: "Lesson {n}",
      statusDone: "Done",
      statusNext: "Up next",
      stepsLabel: "steps",
      minLabel: "min",
      helpfulTools: "Helpful alongside this course",
    },
    lesson: {
      backToCourse: "Back to {name} course",
      backToCatalog: "All courses",
      iconNote: "Icons can sit in a slightly different spot depending on your phone and app version.",
      nextLesson: "Next lesson",
      markDoneSaved: "Marked as done on this device.",
    },
    choose: {
      pageTitle: "Which AI should I use? · StepSnap",
      eyebrow: "Calm 30-second guide",
      h1: "Which AI helper fits you best?",
      lead: "Answer 4 plain questions. We will suggest one assistant and its first lesson.",
      questionOf: "Question {n} of {t}",
      back: "Back",
      resultEyebrow: "Our calm pick",
      resultTitle: "Start with {name}",
      startFirstLesson: "Open first lesson",
      openFullCourse: "View full course",
      startOver: "Start over",
      reasons: {
        chatgpt: "ChatGPT feels the most natural for voice questions, photos, and calm first steps.",
        gemini: "Gemini works smoothly on Android phones, handles voice well, and reads labels and bills clearly.",
        claude: "Claude explains long documents clearly and drafts polite, natural letters and emails.",
        grok: "Grok gives short, direct answers and is handy for quick checks on news and suspicious texts.",
      },
      questions: [
        {
          id: "goal",
          question: "What do you want to do most often with AI?",
          options: [
            { label: "Talk by voice and ask everyday questions", hint: "No typing on a small keyboard", pick: "chatgpt" },
            { label: "Snap photos of medicine, labels, or bills", hint: "Quick plain explanation from a photo", pick: "gemini" },
            { label: "Write polite letters and understand documents", hint: "Requests, emails, and long letters", pick: "claude" },
            { label: "Check headlines and suspicious SMS messages", hint: "Short, direct answers", pick: "grok" },
          ],
        },
        {
          id: "input",
          question: "How do you prefer to ask?",
          options: [
            { label: "Speaking calmly into the microphone", hint: "Natural conversation", pick: "chatgpt" },
            { label: "Showing a photo from my phone", hint: "Camera and gallery", pick: "gemini" },
            { label: "Attaching a letter or typing calmly", hint: "Structured reading", pick: "claude" },
            { label: "A quick, short question", hint: "Straight to the point", pick: "grok" },
          ],
        },
        {
          id: "style",
          question: "Which reply style feels best to you?",
          options: [
            { label: "Warm, human, and conversational", hint: "Like a patient friend", pick: "chatgpt" },
            { label: "Practical and built for my phone", hint: "Great on Android", pick: "gemini" },
            { label: "Calm, polite, and well-structured", hint: "Clear points without clutter", pick: "claude" },
            { label: "Very brief and straight to the point", hint: "No long introductions", pick: "grok" },
          ],
        },
        {
          id: "device",
          question: "Which device will you use most often?",
          options: [
            { label: "Android phone (Samsung, Pixel, Xiaomi…)", hint: "Smooth Google integration", pick: "gemini" },
            { label: "iPhone or iPad", hint: "Easy voice mode", pick: "chatgpt" },
            { label: "Computer or laptop for letters & documents", hint: "Comfortable for reading", pick: "claude" },
            { label: "Any device — I just want it fast", hint: "Quick everyday checks", pick: "grok" },
          ],
        },
      ],
    },
    phrases: {
      pageTitle: "Ready AI phrases · StepSnap",
      eyebrow: "Copy in 1 tap",
      h1: "Ready phrases for everyday life",
      lead: "No need to wonder how to phrase it. Copy a line and paste it into ChatGPT, Gemini, Claude, or Grok.",
      allFilter: "All",
      whenLabel: "When to use:",
      copy: "Copy",
      copied: "Copied",
      tryInCourse: "Browse courses",
    },
  },
  es: {
    coursesEyebrow: "Cursos por asistente",
    coursesH2: "Elige un asistente de IA y aprende lo esencial",
    coursesLead: "Cuatro cursos tranquilos con pasos claros: dónde tocar, cuándo y qué decir.",
    lessonsCount: "{n} lecciones · {m} min",
    openCourse: "Abrir curso",
    doneOf: "{d} de {t} listas",
    toolsEyebrow: "Herramientas útiles",
    toolsH2: "Ayuda rápida para cada día",
    toolsLead: "Sin cuenta y sin tecnicismos.",
    chooseCardTitle: "¿Qué IA debo usar?",
    chooseCardSub: "Responde 4 preguntas breves y descubre por qué asistente conviene empezar.",
    chooseCardCta: "Ayúdame a elegir",
    phrasesCardTitle: "Frases listas para copiar",
    phrasesCardSub: "Frases probadas para medicamentos, facturas, cartas, estafas y “explícalo más sencillo”.",
    phrasesCardCta: "Abrir frases",
    myLessonsEyebrow: "Tuyas y de tu familia",
    myLessonsH2: "Mis lecciones",
    myLessonsLead: "Lecciones personales creadas y compartidas con StepSnap.",
    disclaimer:
      "StepSnap es una guía educativa independiente y no está afiliada a OpenAI, Google, Anthropic ni xAI. Los nombres se usan solo con fines de aprendizaje.",
    course: {
      backToCatalog: "Todos los cursos",
      bestForLabel: "Ideal para",
      progressDone: "{d} de {t} lecciones completadas",
      startFirst: "Empezar lección 1",
      continueLesson: "Seguir con la lección {n}",
      allDoneCta: "Repasar desde la lección 1",
      lessonPrefix: "Lección {n}",
      statusDone: "Completada",
      statusNext: "Siguiente",
      stepsLabel: "pasos",
      minLabel: "min",
      helpfulTools: "Útil para este curso",
    },
    lesson: {
      backToCourse: "Volver al curso de {name}",
      backToCatalog: "Todos los cursos",
      iconNote: "Los iconos pueden estar en un lugar ligeramente distinto según el teléfono y la versión.",
      nextLesson: "Siguiente lección",
      markDoneSaved: "Marcada como completada en este dispositivo.",
    },
    choose: {
      pageTitle: "¿Qué IA debo usar? · StepSnap",
      eyebrow: "Guía tranquila de 30 segundos",
      h1: "¿Qué asistente de IA encaja mejor contigo?",
      lead: "Responde 4 preguntas sencillas. Te recomendaremos un asistente y su primera lección.",
      questionOf: "Pregunta {n} de {t}",
      back: "Atrás",
      resultEyebrow: "Nuestra recomendación",
      resultTitle: "Empieza con {name}",
      startFirstLesson: "Abrir primera lección",
      openFullCourse: "Ver curso completo",
      startOver: "Empezar de nuevo",
      reasons: {
        chatgpt: "ChatGPT es el más natural para hablar por voz, usar fotos y dar los primeros pasos con calma.",
        gemini: "Gemini funciona muy cómodo en Android, entiende bien la voz y explica etiquetas y facturas.",
        claude: "Claude explica con orden documentos largos y redacta cartas y solicitudes muy educadas.",
        grok: "Grok da respuestas breves y directas, ideal para revisar noticias y SMS sospechosos.",
      },
      questions: [
        {
          id: "goal",
          question: "¿Qué quieres hacer más a menudo con la IA?",
          options: [
            { label: "Hablar por voz y preguntar cosas diarias", hint: "Sin escribir en el teclado pequeño", pick: "chatgpt" },
            { label: "Hacer fotos a medicamentos, etiquetas o facturas", hint: "Explicación clara desde una foto", pick: "gemini" },
            { label: "Escribir cartas educadas y entender documentos", hint: "Solicitudes, correos y cartas largas", pick: "claude" },
            { label: "Comprobar noticias y SMS sospechosos", hint: "Respuestas cortas y directas", pick: "grok" },
          ],
        },
        {
          id: "input",
          question: "¿Cómo prefieres hacer tu pregunta?",
          options: [
            { label: "Hablando con calma al micrófono", hint: "Conversación natural", pick: "chatgpt" },
            { label: "Mostrando una foto desde el móvil", hint: "Cámara y galería", pick: "gemini" },
            { label: "Adjuntando una carta o escribiendo tranquilo", hint: "Lectura ordenada", pick: "claude" },
            { label: "Con una pregunta corta y rápida", hint: "Directo al grano", pick: "grok" },
          ],
        },
        {
          id: "style",
          question: "¿Qué estilo de respuesta prefieres?",
          options: [
            { label: "Cercano, humano y conversacional", hint: "Como un familiar paciente", pick: "chatgpt" },
            { label: "Práctico y conectado a mi móvil", hint: "Muy cómodo en Android", pick: "gemini" },
            { label: "Tranquilo, educado y bien ordenado", hint: "Puntos claros sin ruido", pick: "claude" },
            { label: "Muy breve y directo al punto", hint: "Sin rodeos", pick: "grok" },
          ],
        },
        {
          id: "device",
          question: "¿Qué dispositivo usarás más?",
          options: [
            { label: "Móvil Android (Samsung, Xiaomi…)", hint: "Muy cómodo con Google", pick: "gemini" },
            { label: "iPhone o iPad", hint: "Modo de voz muy sencillo", pick: "chatgpt" },
            { label: "Ordenador para cartas y documentos", hint: "Cómodo para leer", pick: "claude" },
            { label: "Cualquiera — solo quiero rapidez", hint: "Consultas diarias rápidas", pick: "grok" },
          ],
        },
      ],
    },
    phrases: {
      pageTitle: "Frases listas para IA · StepSnap",
      eyebrow: "Copia en 1 toque",
      h1: "Frases listas para el día a día",
      lead: "No pienses cómo redactarlo. Copia una frase y pégala en ChatGPT, Gemini, Claude o Grok.",
      allFilter: "Todas",
      whenLabel: "Cuándo usarla:",
      copy: "Copiar",
      copied: "Copiado",
      tryInCourse: "Ver cursos",
    },
  },
  it: {
    coursesEyebrow: "Corsi per assistente",
    coursesH2: "Scegli un assistente AI e impara le basi",
    coursesLead: "Quattro corsi calmi con passi chiari: dove toccare, quando e cosa dire.",
    lessonsCount: "{n} lezioni · {m} min",
    openCourse: "Apri corso",
    doneOf: "{d} di {t} completate",
    toolsEyebrow: "Strumenti utili",
    toolsH2: "Aiuto rapido per ogni giorno",
    toolsLead: "Senza account e senza termini tecnici.",
    chooseCardTitle: "Quale AI usare?",
    chooseCardSub: "Rispondi a 4 domande brevi per capire da quale assistente conviene iniziare.",
    chooseCardCta: "Aiutami a scegliere",
    phrasesCardTitle: "Frasi pronte da copiare",
    phrasesCardSub: "Frasi pronte per farmaci, bollette, lettere, truffe e “spiega più semplice”.",
    phrasesCardCta: "Apri le frasi",
    myLessonsEyebrow: "Tue e della tua famiglia",
    myLessonsH2: "Le mie lezioni",
    myLessonsLead: "Lezioni personali create e condivise con StepSnap.",
    disclaimer:
      "StepSnap è una guida educativa indipendente e non è affiliata a OpenAI, Google, Anthropic o xAI. I nomi sono usati solo a scopo didattico.",
    course: {
      backToCatalog: "Tutti i corsi",
      bestForLabel: "Ideale per",
      progressDone: "{d} di {t} lezioni completate",
      startFirst: "Inizia lezione 1",
      continueLesson: "Continua con la lezione {n}",
      allDoneCta: "Ripassa dalla lezione 1",
      lessonPrefix: "Lezione {n}",
      statusDone: "Completata",
      statusNext: "Prossima",
      stepsLabel: "passi",
      minLabel: "min",
      helpfulTools: "Utile per questo corso",
    },
    lesson: {
      backToCourse: "Torna al corso {name}",
      backToCatalog: "Tutti i corsi",
      iconNote: "Le icone possono trovarsi in un punto leggermente diverso a seconda del telefono e della versione.",
      nextLesson: "Prossima lezione",
      markDoneSaved: "Segnata come completata su questo dispositivo.",
    },
    choose: {
      pageTitle: "Quale AI usare? · StepSnap",
      eyebrow: "Scelta calma in 30 secondi",
      h1: "Quale assistente AI è più adatto a te?",
      lead: "Rispondi a 4 semplici domande. Ti consiglieremo un assistente e la sua prima lezione.",
      questionOf: "Domanda {n} di {t}",
      back: "Indietro",
      resultEyebrow: "Il nostro consiglio",
      resultTitle: "Inizia con {name}",
      startFirstLesson: "Apri la prima lezione",
      openFullCourse: "Vedi tutto il corso",
      startOver: "Ricomincia",
      reasons: {
        chatgpt: "ChatGPT è il più naturale per parlare a voce, usare foto e muovere i primi passi con calma.",
        gemini: "Gemini è comodissimo su Android, capisce bene la voce e legge etichette e bollette.",
        claude: "Claude spiega con ordine documenti lunghi e scrive lettere ed email molto cortesi.",
        grok: "Grok risponde breve e diretto, utile per controlli rapidi di notizie e SMS sospetti.",
      },
      questions: [
        {
          id: "goal",
          question: "Cosa vuoi fare più spesso con l’AI?",
          options: [
            { label: "Parlare a voce e fare domande quotidiane", hint: "Senza scrivere sulla tastiera piccola", pick: "chatgpt" },
            { label: "Fotografare farmaci, etichette o bollette", hint: "Spiegazione chiara da una foto", pick: "gemini" },
            { label: "Scrivere lettere cortesi e capire documenti", hint: "Richieste, email e lettere lunghe", pick: "claude" },
            { label: "Controllare notizie e SMS sospetti", hint: "Risposte brevi e dirette", pick: "grok" },
          ],
        },
        {
          id: "input",
          question: "Come preferisci fare le domande?",
          options: [
            { label: "Parlando con calma al microfono", hint: "Conversazione naturale", pick: "chatgpt" },
            { label: "Mostrando una foto dal telefono", hint: "Fotocamera e galleria", pick: "gemini" },
            { label: "Allegando una lettera o scrivendo con calma", hint: "Lettura ordinata", pick: "claude" },
            { label: "Con una domanda breve e veloce", hint: "Subito al punto", pick: "grok" },
          ],
        },
        {
          id: "style",
          question: "Che stile di risposta preferisci?",
          options: [
            { label: "Caloroso, umano e chiaro", hint: "Come un familiare paziente", pick: "chatgpt" },
            { label: "Pratico e pensato per il telefono", hint: "Ottimo su Android", pick: "gemini" },
            { label: "Calmo, cortese e ben ordinato", hint: "Punti chiari senza confusione", pick: "claude" },
            { label: "Molto breve e dritto al punto", hint: "Senza lunghi giri", pick: "grok" },
          ],
        },
        {
          id: "device",
          question: "Quale dispositivo userai di più?",
          options: [
            { label: "Telefono Android (Samsung, Xiaomi…)", hint: "Comodo con Google", pick: "gemini" },
            { label: "iPhone o iPad", hint: "Modalità voce semplice", pick: "chatgpt" },
            { label: "Computer per lettere e documenti", hint: "Comodo per leggere", pick: "claude" },
            { label: "Indifferente — basta che sia veloce", hint: "Controlli rapidi", pick: "grok" },
          ],
        },
      ],
    },
    phrases: {
      pageTitle: "Frasi pronte per l’AI · StepSnap",
      eyebrow: "Copia in 1 tocco",
      h1: "Frasi pronte per ogni giorno",
      lead: "Non pensare a come formularlo. Copia una frase e incollala in ChatGPT, Gemini, Claude o Grok.",
      allFilter: "Tutte",
      whenLabel: "Quando usarla:",
      copy: "Copia",
      copied: "Copiato",
      tryInCourse: "Vedi i corsi",
    },
  },
  fr: {
    coursesEyebrow: "Cours par assistant",
    coursesH2: "Choisissez un assistant IA et apprenez l’essentiel",
    coursesLead: "Quatre cours calmes avec des étapes claires : où toucher, quand et quoi dire.",
    lessonsCount: "{n} leçons · {m} min",
    openCourse: "Ouvrir le cours",
    doneOf: "{d} sur {t} terminées",
    toolsEyebrow: "Outils utiles",
    toolsH2: "Aide rapide au quotidien",
    toolsLead: "Sans compte et sans jargon technique.",
    chooseCardTitle: "Quelle IA utiliser ?",
    chooseCardSub: "Répondez à 4 questions simples pour savoir par quel assistant commencer.",
    chooseCardCta: "M’aider à choisir",
    phrasesCardTitle: "Phrases prêtes à copier",
    phrasesCardSub: "Phrases testées pour médicaments, factures, lettres, arnaques et « expliquer plus simplement ».",
    phrasesCardCta: "Ouvrir les phrases",
    myLessonsEyebrow: "Les vôtres et ceux de vos proches",
    myLessonsH2: "Mes leçons",
    myLessonsLead: "Leçons personnelles créées et partagées avec StepSnap.",
    disclaimer:
      "StepSnap est un guide pédagogique indépendant et n’est pas affilié à OpenAI, Google, Anthropic ou xAI. Les noms sont utilisés uniquement pour l’apprentissage.",
    course: {
      backToCatalog: "Tous les cours",
      bestForLabel: "Idéal pour",
      progressDone: "{d} sur {t} leçons terminées",
      startFirst: "Commencer la leçon 1",
      continueLesson: "Continuer avec la leçon {n}",
      allDoneCta: "Revoir depuis la leçon 1",
      lessonPrefix: "Leçon {n}",
      statusDone: "Terminée",
      statusNext: "À suivre",
      stepsLabel: "étapes",
      minLabel: "min",
      helpfulTools: "Utile avec ce cours",
    },
    lesson: {
      backToCourse: "Retour au cours {name}",
      backToCatalog: "Tous les cours",
      iconNote: "Les icônes peuvent se trouver légèrement ailleurs selon votre téléphone et la version de l’application.",
      nextLesson: "Leçon suivante",
      markDoneSaved: "Marquée comme terminée sur cet appareil.",
    },
    choose: {
      pageTitle: "Quelle IA utiliser ? · StepSnap",
      eyebrow: "Choix calme en 30 secondes",
      h1: "Quel assistant IA vous convient le mieux ?",
      lead: "Répondez à 4 questions simples. Nous vous proposerons un assistant et sa première leçon.",
      questionOf: "Question {n} sur {t}",
      back: "Retour",
      resultEyebrow: "Notre conseil",
      resultTitle: "Commencez avec {name}",
      startFirstLesson: "Ouvrir la première leçon",
      openFullCourse: "Voir tout le cours",
      startOver: "Recommencer",
      reasons: {
        chatgpt: "ChatGPT est le plus naturel pour parler à la voix, utiliser des photos et débuter sereinement.",
        gemini: "Gemini est très pratique sur Android, comprend bien la voix et lit étiquettes et factures.",
        claude: "Claude explique clairement les longs documents et rédige des lettres polies et naturelles.",
        grok: "Grok donne des réponses courtes et directes, idéal pour vérifier actualités et SMS suspects.",
      },
      questions: [
        {
          id: "goal",
          question: "Que voulez-vous faire le plus souvent avec l’IA ?",
          options: [
            { label: "Parler à la voix et poser des questions quotidiennes", hint: "Sans taper sur un petit clavier", pick: "chatgpt" },
            { label: "Photographier médicaments, étiquettes ou factures", hint: "Explication simple à partir d’une photo", pick: "gemini" },
            { label: "Écrire des lettres polies et comprendre des documents", hint: "Demandes, e-mails et longs courriers", pick: "claude" },
            { label: "Vérifier des actualités et des SMS suspects", hint: "Réponses brèves et directes", pick: "grok" },
          ],
        },
        {
          id: "input",
          question: "Comment préférez-vous poser vos questions ?",
          options: [
            { label: "En parlant calmement au micro", hint: "Conversation naturelle", pick: "chatgpt" },
            { label: "En montrant une photo de mon téléphone", hint: "Appareil photo et galerie", pick: "gemini" },
            { label: "En joignant une lettre ou en écrivant calmement", hint: "Lecture structurée", pick: "claude" },
            { label: "Avec une question courte et rapide", hint: "Droit au but", pick: "grok" },
          ],
        },
        {
          id: "style",
          question: "Quel style de réponse préférez-vous ?",
          options: [
            { label: "Chaleureux, humain et clair", hint: "Comme un proche patient", pick: "chatgpt" },
            { label: "Pratique et adapté à mon téléphone", hint: "Très fluide sur Android", pick: "gemini" },
            { label: "Calme, poli et bien structuré", hint: "Points clairs sans surcharge", pick: "claude" },
            { label: "Très bref et direct", hint: "Sans longs détours", pick: "grok" },
          ],
        },
        {
          id: "device",
          question: "Quel appareil utiliserez-vous le plus ?",
          options: [
            { label: "Téléphone Android (Samsung, Xiaomi…)", hint: "Très pratique avec Google", pick: "gemini" },
            { label: "iPhone ou iPad", hint: "Mode vocal simple", pick: "chatgpt" },
            { label: "Ordinateur pour lettres et documents", hint: "Confortable pour lire", pick: "claude" },
            { label: "Peu importe — je veux aller vite", hint: "Vérifications rapides", pick: "grok" },
          ],
        },
      ],
    },
    phrases: {
      pageTitle: "Phrases prêtes pour l’IA · StepSnap",
      eyebrow: "Copier en 1 geste",
      h1: "Phrases prêtes pour le quotidien",
      lead: "Ne cherchez plus comment le dire. Copiez une phrase et collez-la dans ChatGPT, Gemini, Claude ou Grok.",
      allFilter: "Toutes",
      whenLabel: "Quand l’utiliser :",
      copy: "Copier",
      copied: "Copié",
      tryInCourse: "Voir les cours",
    },
  },
};
