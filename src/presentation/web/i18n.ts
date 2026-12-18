export const SUPPORTED_LANGS = ["bg", "en", "es", "it", "fr"] as const;
export type UiLang = (typeof SUPPORTED_LANGS)[number];

export const LANG_LABELS: Record<UiLang, { code: string; name: string; bcp47: string }> = {
  bg: { code: "BG", name: "Български", bcp47: "bg-BG" },
  en: { code: "EN", name: "English", bcp47: "en-US" },
  es: { code: "ES", name: "Español", bcp47: "es-ES" },
  it: { code: "IT", name: "Italiano", bcp47: "it-IT" },
  fr: { code: "FR", name: "Français", bcp47: "fr-FR" },
};

export function resolveUiLang(value: unknown, fallback: UiLang = "bg"): UiLang {
  if (typeof value !== "string") return fallback;
  const code = value.trim().toLowerCase().slice(0, 2);
  if ((SUPPORTED_LANGS as readonly string[]).includes(code)) return code as UiLang;
  return fallback;
}

export interface TutorialSlide {
  badge: string;
  title: string;
  body: string;
  visualKind: "welcome" | "tap" | "practice" | "share";
}

export interface UiStrings {
  skipToContent: string;
  howItWorks: string;
  themeToLight: string;
  themeToDark: string;
  languageLabel: string;
  navGuides: string;
  navProcesses: string;
  privacy: string;
  terms: string;
  contact: string;
  notFoundTitle: string;
  notFoundBody: string;
  backHome: string;
  tutorial: {
    dialogLabel: string;
    skip: string;
    back: string;
    next: string;
    done: string;
    stepOf: string;
    slides: TutorialSlide[];
  };
  landing: {
    pageTitle: string;
    pageDesc: string;
    eyebrow: string;
    h1: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    guidesEyebrow: string;
    guidesH2: string;
    guidesLead: string;
    openGuide: string;
    stepsLabel: string;
    minLabel: string;
    familyEyebrow: string;
    familyH2: string;
    familyBody: string;
    familyPoint1: string;
    familyPoint2: string;
    familyPoint3: string;
    sopEyebrow: string;
    sopH2: string;
    sopLead: string;
    openSop: string;
    footerNote: string;
  };
  guide: {
    badge: string;
    stepOf: string;
    progressLabel: string;
    whatAiCanDo: string;
    whereLabel: string;
    whenLabel: string;
    sayOrTypeLabel: string;
    copy: string;
    copied: string;
    listen: string;
    stopListening: string;
    practiceCta: string;
    share: string;
    shared: string;
    back: string;
    next: string;
    finish: string;
    doneTitle: string;
    doneBody: string;
    restart: string;
    sheetTitle: string;
    sheetSub: string;
    sheetPlaceholder: string;
    speak: string;
    listening: string;
    askAi: string;
    thinking: string;
    close: string;
    serverUnavailable: string;
    emptyPrompt: string;
    speechUnsupported: string;
    tapToHighlight: string;
  };
  sop: {
    badge: string;
    focusMode: string;
    listMode: string;
    stepOf: string;
    stepsCount: string;
    minLabel: string;
    doneCount: string;
    safetyTitle: string;
    toolsTitle: string;
    whereLabel: string;
    whenLabel: string;
    sayLabel: string;
    markDone: string;
    markedDone: string;
    back: string;
    next: string;
    finish: string;
    share: string;
    shared: string;
    doneBanner: string;
    chromeOnlyNote: string;
  };
}

export const UI_STRINGS: Record<UiLang, UiStrings> = {
  bg: {
    skipToContent: "Към съдържанието",
    howItWorks: "Как работи",
    themeToLight: "Превключи на светла тема",
    themeToDark: "Превключи на тъмна тема",
    languageLabel: "Език",
    navGuides: "Научи AI",
    navProcesses: "Процеси",
    privacy: "Поверителност",
    terms: "Условия",
    contact: "Контакт",
    notFoundTitle: "Страницата не е намерена",
    notFoundBody: "Този линк може да е стар или премахнат.",
    backHome: "Към началото",
    tutorial: {
      dialogLabel: "Как работи StepSnap",
      skip: "Пропусни",
      back: "Назад",
      next: "Напред",
      done: "Да започнем",
      stepOf: "Стъпка {n} от {t}",
      slides: [
        {
          badge: "1 · Какво е това",
          title: "Търпелив водач, който показва AI стъпка по стъпка",
          body: "Без сложни думи и без напрежение. Всеки урок обяснява спокойно как да използваш ChatGPT за реални неща от деня.",
          visualKind: "welcome",
        },
        {
          badge: "2 · Една стъпка на екран",
          title: "Виж къде да натиснеш и какво да кажеш",
          body: "На всяка стъпка има схема на телефона със светещ ментов кръг точно върху бутона, плюс готова фраза за четене или слушане.",
          visualKind: "tap",
        },
        {
          badge: "3 · Тренирай спокойно",
          title: "Пробвай сам вътре в урока, без да объркаш нищо",
          body: "Преди да отвориш истинското приложение, изпробвай въпроса си с глас или текст в сигурното поле за тренировка.",
          visualKind: "practice",
        },
        {
          badge: "4 · Покажи на близък",
          title: "Изпрати личен урок с един линк",
          body: "Направи урок за мама, тате или приятел с твое лично послание — отваря се веднага в браузъра, без регистрация.",
          visualKind: "share",
        },
      ],
    },
    landing: {
      pageTitle: "StepSnap · Научи AI стъпка по стъпка",
      pageDesc: "Спокойни, визуални уроци за ChatGPT и ясни процеси стъпка по стъпка за теб и близките ти.",
      eyebrow: "Спокоен AI водач",
      h1: "Покажи на близък как да ползва AI — за 2 минути.",
      lead: "Една ясна стъпка на екран, схема къде точно да натиснеш, гласов четец и сигурна тренировка вътре в урока. Без регистрация.",
      primaryCta: "Започни първия урок",
      secondaryCta: "Как работи",
      guidesEyebrow: "Научи AI",
      guidesH2: "Готови уроци за реални ситуации",
      guidesLead: "Отвори урок директно на телефона или го прати на близък по Viber или WhatsApp.",
      openGuide: "Отвори урока",
      stepsLabel: "стъпки",
      minLabel: "мин",
      familyEyebrow: "За теб и за близките ти",
      familyH2: "Обясни веднъж. Сподели с един линк.",
      familyBody: "Вместо да обясняваш десет пъти по телефона кой бутон да натиснат, изпрати спокоен визуален урок, който остава винаги под ръка.",
      familyPoint1: "Светещ маркер показва точния бутон на телефона",
      familyPoint2: "Чете стъпката на глас бавно и ясно на твоя език",
      familyPoint3: "Безопасна AI тренировка директно вътре в урока",
      sopEyebrow: "Процеси (SOP)",
      sopH2: "Ясни инструкции стъпка по стъпка",
      sopLead: "Всяка стъпка показва къде натискаш, кога и какво да направиш — в чист фокус режим.",
      openSop: "Отвори процеса",
      footerNote: "StepSnap — спокойни визуални уроци за AI и процеси.",
    },
    guide: {
      badge: "Научи AI",
      stepOf: "Стъпка {n} от {t}",
      progressLabel: "Напредък в урока",
      whatAiCanDo: "С какво помага AI тук",
      whereLabel: "Къде",
      whenLabel: "Кога",
      sayOrTypeLabel: "Кажи или напиши",
      copy: "Копирай",
      copied: "Копирано",
      listen: "Чуй на глас",
      stopListening: "Спри гласа",
      practiceCta: "Пробвай сам с AI",
      share: "Сподели",
      shared: "Линкът е копиран",
      back: "Назад",
      next: "Напред",
      finish: "Готово",
      doneTitle: "Чудесна работа!",
      doneBody: "Мина всички стъпки спокойно. Вече знаеш точно къде да натиснеш и какво да кажеш.",
      restart: "Започни отначало",
      sheetTitle: "Пробвай сам с AI",
      sheetSub: "Изпробвай въпроса си спокойно тук — нищо не може да се обърка.",
      sheetPlaceholder: "Напиши или продиктувай въпроса си...",
      speak: "Говори",
      listening: "Слушам...",
      askAi: "Попитай AI",
      thinking: "Мисля...",
      close: "Затвори",
      serverUnavailable: "Връзката със сървъра прекъсна. Опитай пак след малко.",
      emptyPrompt: "Напиши или кажи кратък въпрос, за да пробваш.",
      speechUnsupported: "Този браузър не поддържа диктуване. Напиши въпроса в полето.",
      tapToHighlight: "Схема на телефона — ментовият кръг показва къде да натиснеш",
    },
    sop: {
      badge: "Процес",
      focusMode: "1 стъпка",
      listMode: "Списък",
      stepOf: "Стъпка {n} от {t}",
      stepsCount: "стъпки",
      minLabel: "мин",
      doneCount: "{d} от {t} готови",
      safetyTitle: "Важно за безопасността",
      toolsTitle: "Необходими неща",
      whereLabel: "Къде",
      whenLabel: "Кога",
      sayLabel: "Какво да кажеш / напишеш",
      markDone: "Отбележи като готово",
      markedDone: "Готово",
      back: "Назад",
      next: "Напред",
      finish: "Приключи",
      share: "Сподели",
      shared: "Линкът е копиран",
      doneBanner: "Всички стъпки са отбелязани като готови.",
      chromeOnlyNote: "Езикът на менюто е сменен; съдържанието на този процес е показано на оригиналния му език.",
    },
  },
  en: {
    skipToContent: "Skip to content",
    howItWorks: "How it works",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    languageLabel: "Language",
    navGuides: "Learn AI",
    navProcesses: "Processes",
    privacy: "Privacy",
    terms: "Terms",
    contact: "Contact",
    notFoundTitle: "Page not found",
    notFoundBody: "This link may have expired or been removed.",
    backHome: "Back to home",
    tutorial: {
      dialogLabel: "How StepSnap works",
      skip: "Skip",
      back: "Back",
      next: "Next",
      done: "Get started",
      stepOf: "Step {n} of {t}",
      slides: [
        {
          badge: "1 · What this is",
          title: "A patient guide that shows you AI, step by step",
          body: "No jargon and no rush. Each lesson calmly walks you through real everyday tasks with ChatGPT.",
          visualKind: "welcome",
        },
        {
          badge: "2 · Follow one step",
          title: "See where to tap, then listen or read what to say",
          body: "Every step shows a phone diagram with a glowing mint ring right on the button, plus a ready-made phrase you can hear aloud.",
          visualKind: "tap",
        },
        {
          badge: "3 · Try it safely",
          title: "Practice inside the guide before opening a real app",
          body: "Test your question by voice or text in a safe practice box where nothing can go wrong.",
          visualKind: "practice",
        },
        {
          badge: "4 · Show someone you love",
          title: "Create a personal guide and send one link",
          body: "Add a warm personal note for Mom, Dad, or a friend — it opens straight in the browser with no sign-up.",
          visualKind: "share",
        },
      ],
    },
    landing: {
      pageTitle: "StepSnap · Learn AI step by step",
      pageDesc: "Calm, visual ChatGPT lessons and step-by-step processes for you and the people you care about.",
      eyebrow: "Patient AI Guide",
      h1: "Show someone you love how to use AI — in 2 minutes.",
      lead: "One calm step per screen, a visual tap map showing the exact button, voice readout, and safe practice built right in. No sign-up required.",
      primaryCta: "Start the first lesson",
      secondaryCta: "How it works",
      guidesEyebrow: "Learn AI",
      guidesH2: "Ready-made lessons for everyday life",
      guidesLead: "Open a guide right on your phone or send one link over WhatsApp or Viber.",
      openGuide: "Open lesson",
      stepsLabel: "steps",
      minLabel: "min",
      familyEyebrow: "For beginners and family",
      familyH2: "Show it once. Share one link.",
      familyBody: "Instead of explaining which button to tap ten times over the phone, send a calm visual guide they can revisit anytime.",
      familyPoint1: "Glowing mint ring highlights the exact button on the phone",
      familyPoint2: "Reads each step aloud slowly in your chosen language",
      familyPoint3: "Safe AI practice box built directly inside every lesson",
      sopEyebrow: "Processes (SOP)",
      sopH2: "Clear step-by-step playbooks",
      sopLead: "Every step spells out where to tap, when to act, and what to do — in a distraction-free focus view.",
      openSop: "Open process",
      footerNote: "StepSnap — calm visual guides for AI and everyday processes.",
    },
    guide: {
      badge: "Learn AI",
      stepOf: "Step {n} of {t}",
      progressLabel: "Lesson progress",
      whatAiCanDo: "What AI can do here",
      whereLabel: "Where",
      whenLabel: "When",
      sayOrTypeLabel: "Say or type",
      copy: "Copy",
      copied: "Copied",
      listen: "Read aloud",
      stopListening: "Stop reading",
      practiceCta: "Practice with AI",
      share: "Share",
      shared: "Link copied",
      back: "Back",
      next: "Next",
      finish: "Finish",
      doneTitle: "Well done!",
      doneBody: "You completed every step calmly. Now you know exactly where to tap and what to say.",
      restart: "Start over",
      sheetTitle: "Practice with AI",
      sheetSub: "Try your question right here — nothing can go wrong.",
      sheetPlaceholder: "Type or speak your question...",
      speak: "Speak",
      listening: "Listening...",
      askAi: "Ask AI",
      thinking: "Thinking...",
      close: "Close",
      serverUnavailable: "Could not reach the server. Please try again in a moment.",
      emptyPrompt: "Type or speak a short question to try it out.",
      speechUnsupported: "Voice dictation is not available in this browser. Type your question instead.",
      tapToHighlight: "Phone diagram — the mint ring shows where to tap",
    },
    sop: {
      badge: "Process",
      focusMode: "1 step",
      listMode: "List",
      stepOf: "Step {n} of {t}",
      stepsCount: "steps",
      minLabel: "min",
      doneCount: "{d} of {t} done",
      safetyTitle: "Safety first",
      toolsTitle: "What you need",
      whereLabel: "Where",
      whenLabel: "When",
      sayLabel: "What to say / type",
      markDone: "Mark as done",
      markedDone: "Done",
      back: "Back",
      next: "Next",
      finish: "Finish",
      share: "Share",
      shared: "Link copied",
      doneBanner: "All steps are marked complete.",
      chromeOnlyNote: "Interface language updated; this process content is shown in its original language.",
    },
  },
  es: {
    skipToContent: "Ir al contenido",
    howItWorks: "Cómo funciona",
    themeToLight: "Cambiar a tema claro",
    themeToDark: "Cambiar a tema oscuro",
    languageLabel: "Idioma",
    navGuides: "Aprende IA",
    navProcesses: "Procesos",
    privacy: "Privacidad",
    terms: "Términos",
    contact: "Contacto",
    notFoundTitle: "Página no encontrada",
    notFoundBody: "Es posible que este enlace haya caducado o se haya eliminado.",
    backHome: "Volver al inicio",
    tutorial: {
      dialogLabel: "Cómo funciona StepSnap",
      skip: "Saltar",
      back: "Atrás",
      next: "Siguiente",
      done: "Empezar",
      stepOf: "Paso {n} de {t}",
      slides: [
        {
          badge: "1 · Qué es esto",
          title: "Una guía paciente que muestra la IA paso a paso",
          body: "Sin tecnicismos ni prisas. Cada lección explica con calma cómo usar ChatGPT en tareas reales del día a día.",
          visualKind: "welcome",
        },
        {
          badge: "2 · Un paso por pantalla",
          title: "Mira dónde tocar y escucha o lee qué decir",
          body: "Cada paso incluye un esquema del teléfono con un aro menta sobre el botón exacto y una frase lista para usar.",
          visualKind: "tap",
        },
        {
          badge: "3 · Practica sin miedo",
          title: "Prueba dentro de la guía antes de usar la app real",
          body: "Ensaya tu pregunta con voz o texto en un espacio seguro donde nada puede salir mal.",
          visualKind: "practice",
        },
        {
          badge: "4 · Enseña a un ser querido",
          title: "Crea una guía personal y envía un solo enlace",
          body: "Añade un mensaje cercano para mamá, papá o un amigo: se abre al instante en el navegador, sin registro.",
          visualKind: "share",
        },
      ],
    },
    landing: {
      pageTitle: "StepSnap · Aprende IA paso a paso",
      pageDesc: "Lecciones visuales y tranquilas de ChatGPT y procesos paso a paso para ti y tus seres queridos.",
      eyebrow: "Guía paciente de IA",
      h1: "Enseña a un ser querido a usar la IA en 2 minutos.",
      lead: "Un paso claro por pantalla, esquema exacto de dónde pulsar, lectura en voz alta y práctica segura integrada. Sin registro.",
      primaryCta: "Empezar la primera lección",
      secondaryCta: "Cómo funciona",
      guidesEyebrow: "Aprende IA",
      guidesH2: "Lecciones listas para la vida diaria",
      guidesLead: "Abre una guía en tu móvil o comparte el enlace por WhatsApp o Viber.",
      openGuide: "Abrir lección",
      stepsLabel: "pasos",
      minLabel: "min",
      familyEyebrow: "Para principiantes y familias",
      familyH2: "Explícalo una vez. Comparte un enlace.",
      familyBody: "En lugar de repetir diez veces por teléfono qué botón pulsar, envía una guía visual tranquila siempre disponible.",
      familyPoint1: "Un aro menta luminoso señala el botón exacto en el móvil",
      familyPoint2: "Lee cada paso en voz alta despacio en tu idioma",
      familyPoint3: "Práctica segura con IA integrada dentro de cada lección",
      sopEyebrow: "Procesos (SOP)",
      sopH2: "Guías claras paso a paso",
      sopLead: "Cada paso indica dónde tocar, cuándo actuar y qué decir, en una vista limpia sin distracciones.",
      openSop: "Abrir proceso",
      footerNote: "StepSnap — guías visuales tranquilas para IA y procesos diarios.",
    },
    guide: {
      badge: "Aprende IA",
      stepOf: "Paso {n} de {t}",
      progressLabel: "Progreso de la lección",
      whatAiCanDo: "Cómo te ayuda la IA aquí",
      whereLabel: "Dónde",
      whenLabel: "Cuándo",
      sayOrTypeLabel: "Di o escribe",
      copy: "Copiar",
      copied: "Copiado",
      listen: "Escuchar",
      stopListening: "Detener voz",
      practiceCta: "Practicar con IA",
      share: "Compartir",
      shared: "Enlace copiado",
      back: "Atrás",
      next: "Siguiente",
      finish: "Listo",
      doneTitle: "¡Muy bien hecho!",
      doneBody: "Completaste todos los pasos con calma. Ahora sabes exactamente dónde tocar y qué decir.",
      restart: "Empezar de nuevo",
      sheetTitle: "Practicar con IA",
      sheetSub: "Prueba tu pregunta aquí con calma: nada puede salir mal.",
      sheetPlaceholder: "Escribe o dicta tu pregunta...",
      speak: "Hablar",
      listening: "Escuchando...",
      askAi: "Preguntar a la IA",
      thinking: "Pensando...",
      close: "Cerrar",
      serverUnavailable: "No se pudo conectar con el servidor. Inténtalo de nuevo en unos momentos.",
      emptyPrompt: "Escribe o di una pregunta corta para probar.",
      speechUnsupported: "Este navegador no admite dictado por voz. Escribe tu pregunta en el cuadro.",
      tapToHighlight: "Esquema del teléfono — el aro menta muestra dónde tocar",
    },
    sop: {
      badge: "Proceso",
      focusMode: "1 paso",
      listMode: "Lista",
      stepOf: "Paso {n} de {t}",
      stepsCount: "pasos",
      minLabel: "min",
      doneCount: "{d} de {t} hechos",
      safetyTitle: "Seguridad ante todo",
      toolsTitle: "Qué necesitas",
      whereLabel: "Dónde",
      whenLabel: "Cuándo",
      sayLabel: "Qué decir / escribir",
      markDone: "Marcar como hecho",
      markedDone: "Hecho",
      back: "Atrás",
      next: "Siguiente",
      finish: "Finalizar",
      share: "Compartir",
      shared: "Enlace copiado",
      doneBanner: "Todos los pasos están marcados como hechos.",
      chromeOnlyNote: "Idioma de la interfaz actualizado; el contenido de este proceso se muestra en su idioma original.",
    },
  },
  it: {
    skipToContent: "Vai al contenuto",
    howItWorks: "Come funziona",
    themeToLight: "Passa al tema chiaro",
    themeToDark: "Passa al tema scuro",
    languageLabel: "Lingua",
    navGuides: "Impara l’IA",
    navProcesses: "Processi",
    privacy: "Privacy",
    terms: "Termini",
    contact: "Contatti",
    notFoundTitle: "Pagina non trovata",
    notFoundBody: "Questo link potrebbe essere scaduto o rimosso.",
    backHome: "Torna alla home",
    tutorial: {
      dialogLabel: "Come funziona StepSnap",
      skip: "Salta",
      back: "Indietro",
      next: "Avanti",
      done: "Inizia",
      stepOf: "Passo {n} di {t}",
      slides: [
        {
          badge: "1 · Cos’è",
          title: "Una guida paziente che mostra l’IA passo dopo passo",
          body: "Nessun termine difficile e nessuna fretta. Ogni lezione spiega con calma come usare ChatGPT nella vita di tutti i giorni.",
          visualKind: "welcome",
        },
        {
          badge: "2 · Un passo alla volta",
          title: "Guarda dove toccare, poi ascolta o leggi cosa dire",
          body: "Ogni passo mostra lo schema del telefono con un anello menta sul pulsante esatto e una frase pronta da usare.",
          visualKind: "tap",
        },
        {
          badge: "3 · Prova in sicurezza",
          title: "Allenati dentro la guida prima di usare l’app vera",
          body: "Prova la tua domanda con la voce o scrivendo in uno spazio sicuro dove nulla può andare storto.",
          visualKind: "practice",
        },
        {
          badge: "4 · Aiuta una persona cara",
          title: "Crea una guida personale e invia un solo link",
          body: "Aggiungi un messaggio per mamma, papà o un amico: si apre subito nel browser, senza registrazione.",
          visualKind: "share",
        },
      ],
    },
    landing: {
      pageTitle: "StepSnap · Impara l’IA passo dopo passo",
      pageDesc: "Lezioni visive e tranquille su ChatGPT e procedure passo dopo passo per te e i tuoi cari.",
      eyebrow: "Guida paziente all’IA",
      h1: "Mostra a una persona cara come usare l’IA in 2 minuti.",
      lead: "Un passo chiaro per schermata, schema esatto di dove toccare, lettura ad alta voce e pratica sicura integrata. Senza registrazione.",
      primaryCta: "Inizia la prima lezione",
      secondaryCta: "Come funziona",
      guidesEyebrow: "Impara l’IA",
      guidesH2: "Lezioni pronte per la vita quotidiana",
      guidesLead: "Apri una guida sul telefono o invia un link su WhatsApp o Viber.",
      openGuide: "Apri lezione",
      stepsLabel: "passi",
      minLabel: "min",
      familyEyebrow: "Per principianti e famiglie",
      familyH2: "Spiegalo una volta. Condividi un link.",
      familyBody: "Invece di ripetere dieci volte al telefono quale pulsante premere, invia una guida visiva sempre a portata di mano.",
      familyPoint1: "Un anello menta luminoso indica il pulsante esatto sul telefono",
      familyPoint2: "Legge ogni passo ad alta voce lentamente nella tua lingua",
      familyPoint3: "Spazio sicuro per fare pratica con l’IA dentro ogni lezione",
      sopEyebrow: "Processi (SOP)",
      sopH2: "Istruzioni chiare passo dopo passo",
      sopLead: "Ogni passo mostra dove toccare, quando agire e cosa dire, in una vista pulita senza distrazioni.",
      openSop: "Apri processo",
      footerNote: "StepSnap — guide visive tranquille per l’IA e i processi quotidiani.",
    },
    guide: {
      badge: "Impara l’IA",
      stepOf: "Passo {n} di {t}",
      progressLabel: "Avanzamento lezione",
      whatAiCanDo: "Come ti aiuta l’IA qui",
      whereLabel: "Dove",
      whenLabel: "Quando",
      sayOrTypeLabel: "Di’ o scrivi",
      copy: "Copia",
      copied: "Copiato",
      listen: "Ascolta",
      stopListening: "Ferma voce",
      practiceCta: "Prova con l’IA",
      share: "Condividi",
      shared: "Link copiato",
      back: "Indietro",
      next: "Avanti",
      finish: "Fatto",
      doneTitle: "Ottimo lavoro!",
      doneBody: "Hai completato tutti i passi con calma. Ora sai esattamente dove toccare e cosa dire.",
      restart: "Ricomincia",
      sheetTitle: "Prova con l’IA",
      sheetSub: "Prova la tua domanda con calma qui: non può succedere nulla di sbagliato.",
      sheetPlaceholder: "Scrivi o detta la tua domanda...",
      speak: "Parla",
      listening: "In ascolto...",
      askAi: "Chiedi all’IA",
      thinking: "Sto pensando...",
      close: "Chiudi",
      serverUnavailable: "Impossibile contattare il server. Riprova tra poco.",
      emptyPrompt: "Scrivi o pronuncia una breve domanda per provare.",
      speechUnsupported: "Questo browser non supporta la dettatura vocale. Scrivi la domanda nel campo.",
      tapToHighlight: "Schema del telefono — l’anello menta indica dove toccare",
    },
    sop: {
      badge: "Processo",
      focusMode: "1 passo",
      listMode: "Elenco",
      stepOf: "Passo {n} di {t}",
      stepsCount: "passi",
      minLabel: "min",
      doneCount: "{d} di {t} completati",
      safetyTitle: "Sicurezza prima di tutto",
      toolsTitle: "Cosa ti serve",
      whereLabel: "Dove",
      whenLabel: "Quando",
      sayLabel: "Cosa dire / scrivere",
      markDone: "Segna come fatto",
      markedDone: "Fatto",
      back: "Indietro",
      next: "Avanti",
      finish: "Fine",
      share: "Condividi",
      shared: "Link copiato",
      doneBanner: "Tutti i passi sono stati completati.",
      chromeOnlyNote: "Lingua dell’interfaccia aggiornata; il contenuto di questo processo è nella lingua originale.",
    },
  },
  fr: {
    skipToContent: "Aller au contenu",
    howItWorks: "Comment ça marche",
    themeToLight: "Passer au thème clair",
    themeToDark: "Passer au thème sombre",
    languageLabel: "Langue",
    navGuides: "Apprendre l’IA",
    navProcesses: "Procédures",
    privacy: "Confidentialité",
    terms: "Conditions",
    contact: "Contact",
    notFoundTitle: "Page introuvable",
    notFoundBody: "Ce lien a peut-être expiré ou été supprimé.",
    backHome: "Retour à l’accueil",
    tutorial: {
      dialogLabel: "Comment fonctionne StepSnap",
      skip: "Passer",
      back: "Retour",
      next: "Suivant",
      done: "Commencer",
      stepOf: "Étape {n} sur {t}",
      slides: [
        {
          badge: "1 · Ce que c’est",
          title: "Un guide patient qui montre l’IA étape par étape",
          body: "Sans jargon et sans pression. Chaque leçon explique calmement comment utiliser ChatGPT au quotidien.",
          visualKind: "welcome",
        },
        {
          badge: "2 · Une étape à la fois",
          title: "Voyez où appuyer, puis écoutez ou lisez quoi dire",
          body: "Chaque étape affiche un schéma du téléphone avec un anneau menthe sur le bon bouton, plus une phrase prête à l’emploi.",
          visualKind: "tap",
        },
        {
          badge: "3 · Essayez sans risque",
          title: "Entraînez-vous dans le guide avant d’ouvrir l’appli",
          body: "Testez votre question à la voix ou par écrit dans un espace sûr où rien ne peut se casser.",
          visualKind: "practice",
        },
        {
          badge: "4 · Aidez un proche",
          title: "Créez un guide personnel et envoyez un seul lien",
          body: "Ajoutez un petit mot pour maman, papa ou un ami : cela s’ouvre aussitôt dans le navigateur, sans inscription.",
          visualKind: "share",
        },
      ],
    },
    landing: {
      pageTitle: "StepSnap · Apprenez l’IA étape par étape",
      pageDesc: "Leçons visuelles et calmes sur ChatGPT et procédures étape par étape pour vous et vos proches.",
      eyebrow: "Guide IA patient",
      h1: "Montrez à un proche comment utiliser l’IA en 2 minutes.",
      lead: "Une étape claire par écran, un schéma indiquant exactement où appuyer, la lecture vocale et un entraînement sûr intégré. Sans inscription.",
      primaryCta: "Commencer la première leçon",
      secondaryCta: "Comment ça marche",
      guidesEyebrow: "Apprendre l’IA",
      guidesH2: "Des leçons prêtes pour le quotidien",
      guidesLead: "Ouvrez un guide sur votre téléphone ou envoyez un lien sur WhatsApp ou Viber.",
      openGuide: "Ouvrir la leçon",
      stepsLabel: "étapes",
      minLabel: "min",
      familyEyebrow: "Pour débutants et proches",
      familyH2: "Montrez une fois. Partagez un lien.",
      familyBody: "Plutôt que d’expliquer dix fois au téléphone sur quel bouton appuyer, envoyez un guide visuel calme toujours accessible.",
      familyPoint1: "Un anneau menthe lumineux montre le bouton exact sur l’écran",
      familyPoint2: "Lit chaque étape lentement à voix haute dans votre langue",
      familyPoint3: "Espace d’entraînement IA sûr intégré à chaque leçon",
      sopEyebrow: "Procédures (SOP)",
      sopH2: "Des guides clairs étape par étape",
      sopLead: "Chaque étape précise où appuyer, quand agir et quoi dire, dans une vue épurée sans distraction.",
      openSop: "Ouvrir la procédure",
      footerNote: "StepSnap — des guides visuels calmes pour l’IA et les procédures.",
    },
    guide: {
      badge: "Apprendre l’IA",
      stepOf: "Étape {n} sur {t}",
      progressLabel: "Progression de la leçon",
      whatAiCanDo: "Comment l’IA vous aide ici",
      whereLabel: "Où",
      whenLabel: "Quand",
      sayOrTypeLabel: "Dites ou écrivez",
      copy: "Copier",
      copied: "Copié",
      listen: "Écouter",
      stopListening: "Arrêter la voix",
      practiceCta: "Essayer avec l’IA",
      share: "Partager",
      shared: "Lien copié",
      back: "Retour",
      next: "Suivant",
      finish: "Terminer",
      doneTitle: "Bravo !",
      doneBody: "Vous avez terminé toutes les étapes tranquillement. Vous savez maintenant exactement où appuyer et quoi dire.",
      restart: "Recommencer",
      sheetTitle: "Essayer avec l’IA",
      sheetSub: "Testez votre question calmement ici — rien ne peut mal tourner.",
      sheetPlaceholder: "Écrivez ou dictez votre question...",
      speak: "Parler",
      listening: "Écoute...",
      askAi: "Demander à l’IA",
      thinking: "Réflexion...",
      close: "Fermer",
      serverUnavailable: "Impossible de joindre le serveur. Réessayez dans un instant.",
      emptyPrompt: "Écrivez ou dites une courte question pour essayer.",
      speechUnsupported: "La dictée vocale n’est pas disponible sur ce navigateur. Écrivez votre question dans le champ.",
      tapToHighlight: "Schéma du téléphone — l’anneau menthe indique où appuyer",
    },
    sop: {
      badge: "Procédure",
      focusMode: "1 étape",
      listMode: "Liste",
      stepOf: "Étape {n} sur {t}",
      stepsCount: "étapes",
      minLabel: "min",
      doneCount: "{d} sur {t} faites",
      safetyTitle: "Sécurité d’abord",
      toolsTitle: "Ce qu’il vous faut",
      whereLabel: "Où",
      whenLabel: "Quand",
      sayLabel: "Quoi dire / écrire",
      markDone: "Marquer comme fait",
      markedDone: "Fait",
      back: "Retour",
      next: "Suivant",
      finish: "Terminer",
      share: "Partager",
      shared: "Lien copié",
      doneBanner: "Toutes les étapes sont marquées comme terminées.",
      chromeOnlyNote: "Langue de l’interface mise à jour ; le contenu de cette procédure reste dans sa langue d’origine.",
    },
  },
};

export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ""));
}
