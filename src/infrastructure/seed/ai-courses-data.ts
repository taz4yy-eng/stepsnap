import type { AiPhraseGroup, CourseAssistant } from "../../domain/ai-guide.js";

export type SupportedLang = "bg" | "en" | "es" | "it" | "fr";

export interface CourseMeta {
  assistant: CourseAssistant;
  name: string;
  courseOrder: number;
  tagline: string;
  bestFor: string;
  description: string;
}

function normalizeLang(lang?: string): SupportedLang {
  const code = (lang ?? "bg").trim().toLowerCase().slice(0, 2);
  if (code === "en" || code === "es" || code === "it" || code === "fr") return code;
  return "bg";
}

const COURSE_META: Record<SupportedLang, CourseMeta[]> = {
  bg: [
    {
      assistant: "chatgpt",
      name: "ChatGPT",
      courseOrder: 1,
      tagline: "Топъл и разговорен помощник за всеки ден",
      bestFor: "Гласови въпроси, снимки и първи стъпки",
      description:
        "Най-лесното място да започнеш. Говориш естествено, снимаш листовка или сметка и получаваш спокойни отговори.",
    },
    {
      assistant: "gemini",
      name: "Gemini",
      courseOrder: 2,
      tagline: "Удобен помощник от Google за телефон и снимки",
      bestFor: "Android телефони, глас и бързо четене на етикети",
      description:
        "Отличен избор, ако ползваш Android или Gmail. Разбира ясно глас на български и обяснява снимки на документи и сметки.",
    },
    {
      assistant: "claude",
      name: "Claude",
      courseOrder: 3,
      tagline: "Внимателен помощник за писма, молби и дълги документи",
      bestFor: "Учтиви писма, договори и спокойни обяснения",
      description:
        "Пише естествено, учтиво и подредено. Подходящ е, когато искаш да разбереш дълго писмо или да напишеш важна молба.",
    },
    {
      assistant: "grok",
      name: "Grok",
      courseOrder: 4,
      tagline: "Бърз и директен помощник за актуални въпроси",
      bestFor: "Кратки отговори, проверка на новини и SMS-и",
      description:
        "Отговаря кратко и право по темата. Полезен е за бързи ежедневни въпроси и проверка дали дадено съобщение звучи съмнително.",
    },
  ],
  en: [
    {
      assistant: "chatgpt",
      name: "ChatGPT",
      courseOrder: 1,
      tagline: "Warm, conversational helper for everyday life",
      bestFor: "Voice questions, photos, and first steps",
      description:
        "The easiest place to start. Speak naturally, snap a leaflet or bill, and get calm, clear answers.",
    },
    {
      assistant: "gemini",
      name: "Gemini",
      courseOrder: 2,
      tagline: "Handy Google assistant for your phone and photos",
      bestFor: "Android phones, voice, and reading labels quickly",
      description:
        "A great match if you use Android or Gmail. Understands natural speech well and explains photos of bills and leaflets.",
    },
    {
      assistant: "claude",
      name: "Claude",
      courseOrder: 3,
      tagline: "Thoughtful helper for letters, forms, and long documents",
      bestFor: "Polite letters, contracts, and structured explanations",
      description:
        "Writes clearly, politely, and calmly. Ideal when you want to understand a long letter or draft an important request.",
    },
    {
      assistant: "grok",
      name: "Grok",
      courseOrder: 4,
      tagline: "Fast, direct helper for everyday and current questions",
      bestFor: "Short answers, checking news, and suspicious texts",
      description:
        "Gets straight to the point without long walls of text. Useful for quick daily questions and checking suspicious messages.",
    },
  ],
  es: [
    {
      assistant: "chatgpt",
      name: "ChatGPT",
      courseOrder: 1,
      tagline: "Asistente cercano y conversacional para el día a día",
      bestFor: "Preguntas por voz, fotos y primeros pasos",
      description:
        "El lugar más sencillo para empezar. Habla con naturalidad, haz foto a un prospecto o factura y recibe respuestas claras.",
    },
    {
      assistant: "gemini",
      name: "Gemini",
      courseOrder: 2,
      tagline: "Asistente práctico de Google para móvil y fotos",
      bestFor: "Teléfonos Android, voz y lectura rápida de etiquetas",
      description:
        "Muy cómodo si usas Android o Gmail. Entiende bien la voz natural y explica fotos de recibos y documentos.",
    },
    {
      assistant: "claude",
      name: "Claude",
      courseOrder: 3,
      tagline: "Asistente cuidadoso para cartas y documentos largos",
      bestFor: "Cartas formales, contratos y explicaciones ordenadas",
      description:
        "Redacta con calma, educación y claridad. Ideal para entender una carta larga o escribir una solicitud importante.",
    },
    {
      assistant: "grok",
      name: "Grok",
      courseOrder: 4,
      tagline: "Asistente rápido y directo para dudas actuales",
      bestFor: "Respuestas breves, revisar noticias y SMS sospechosos",
      description:
        "Va directo al grano sin textos interminables. Muy útil para dudas rápidas y comprobar si un mensaje parece una estafa.",
    },
  ],
  it: [
    {
      assistant: "chatgpt",
      name: "ChatGPT",
      courseOrder: 1,
      tagline: "Assistente amichevole e chiaro per tutti i giorni",
      bestFor: "Domande a voce, foto e primi passi",
      description:
        "Il punto più semplice da cui iniziare. Parla in modo naturale, fotografa un foglietto o una bolletta e leggi risposte calme.",
    },
    {
      assistant: "gemini",
      name: "Gemini",
      courseOrder: 2,
      tagline: "Comodo assistente di Google per smartphone e foto",
      bestFor: "Telefoni Android, voce e lettura rapida di etichette",
      description:
        "Ideale se usi Android o Gmail. Capisce bene la voce e spiega con semplicità foto di bollette e documenti.",
    },
    {
      assistant: "claude",
      name: "Claude",
      courseOrder: 3,
      tagline: "Assistente attento per lettere e documenti lunghi",
      bestFor: "Lettere cortesi, contratti e spiegazioni ordinate",
      description:
        "Scrive in modo chiaro, educato e ordinato. Perfetto per capire una lettera complicata o scrivere una richiesta importante.",
    },
    {
      assistant: "grok",
      name: "Grok",
      courseOrder: 4,
      tagline: "Assistente rapido e diretto per domande quotidiane",
      bestFor: "Risposte brevi, notizie e controllo SMS sospetti",
      description:
        "Va subito al punto senza giri di parole. Utile per domande veloci e per verificare se un messaggio sembra una truffa.",
    },
  ],
  fr: [
    {
      assistant: "chatgpt",
      name: "ChatGPT",
      courseOrder: 1,
      tagline: "Assistant chaleureux et simple pour le quotidien",
      bestFor: "Questions vocales, photos et premiers pas",
      description:
        "Le plus simple pour commencer. Parlez naturellement, photographiez une notice ou une facture et obtenez des réponses claires.",
    },
    {
      assistant: "gemini",
      name: "Gemini",
      courseOrder: 2,
      tagline: "Assistant pratique de Google pour téléphone et photos",
      bestFor: "Téléphones Android, voix et lecture rapide d’étiquettes",
      description:
        "Très pratique si vous utilisez Android ou Gmail. Comprend bien la voix et explique clairement les photos de documents.",
    },
    {
      assistant: "claude",
      name: "Claude",
      courseOrder: 3,
      tagline: "Assistant attentif pour lettres et longs documents",
      bestFor: "Courriers polis, contrats et explications structurées",
      description:
        "Rédige avec calme, politesse et clarté. Idéal pour comprendre une longue lettre ou écrire une demande importante.",
    },
    {
      assistant: "grok",
      name: "Grok",
      courseOrder: 4,
      tagline: "Assistant rapide et direct pour les questions du moment",
      bestFor: "Réponses courtes, actualités et SMS suspects",
      description:
        "Va droit au but sans longs discours. Utile pour les questions rapides et pour vérifier si un message semble frauduleux.",
    },
  ],
};

const PHRASE_GROUPS_DATA: Record<SupportedLang, AiPhraseGroup[]> = {
  bg: [
    {
      id: "medicine",
      title: "Лекарство и листовка",
      subtitle: "Когато шрифтът е дребен или има сложни медицински думи",
      phrases: [
        {
          id: "med-1",
          text: "Обясни ми с прости думи от тази снимка за какво е лекарството, по колко се приема и за какво трябва да внимавам.",
          whenToUse: "След като снимаш кутията или листовката на лекарство",
        },
        {
          id: "med-2",
          text: "Преди или след хранене се приема това лекарство според листовката? Отговори кратко в 3 точки.",
          whenToUse: "Когато искаш бърза проверка за приема",
        },
        {
          id: "med-3",
          text: "Напиши ми 3 важни въпроса, които да задам на лекаря или фармацевта за това лекарство.",
          whenToUse: "Преди посещение при лекар или в аптека",
        },
      ],
    },
    {
      id: "bill",
      title: "Сметка и документ",
      subtitle: "За ток, вода, парно, телефон, банка или официално писмо",
      phrases: [
        {
          id: "bill-1",
          text: "Обясни ми най-важното от тази сметка: колко е сумата, до коя дата се плаща и има ли нещо необичайно.",
          whenToUse: "Когато снимаш хартиена или електронна сметка",
        },
        {
          id: "bill-2",
          text: "Преразкажи това официално писмо с прости думи в 4 кратки точки и ми кажи дали трябва да направя нещо.",
          whenToUse: "Когато получиш писмо от институция, банка или фирма",
        },
        {
          id: "bill-3",
          text: "Помогни ми стъпка по стъпка как да кача тази снимка или документ в сайта. Обяснявай по една стъпка наведнъж.",
          whenToUse: "Когато сайт или формуляр иска да прикачиш файл",
        },
      ],
    },
    {
      id: "letter",
      title: "Писмо, молба или съобщение",
      subtitle: "Готов учтив текст за секунди, без да се чудиш как да го формулираш",
      phrases: [
        {
          id: "let-1",
          text: "Напиши кратко и учтиво писмо до общината с молба да ми обяснят какви документи са нужни.",
          whenToUse: "Когато пишеш до институция или фирма",
        },
        {
          id: "let-2",
          text: "Пренапиши това мое съобщение по-учтиво и ясно, без да променяш смисъла му:",
          whenToUse: "Когато вече имаш чернова, но искаш да звучи по-добре",
        },
        {
          id: "let-3",
          text: "Напиши топло и сърдечно пожелание за рожден ден за близък човек — кратко и естествено.",
          whenToUse: "За празник, Viber или картичка",
        },
      ],
    },
    {
      id: "scam",
      title: "Проверка за измама",
      subtitle: "Преди да натиснеш линк, да дадеш код или да преведеш пари",
      phrases: [
        {
          id: "scam-1",
          text: "Получих това съобщение. Изглежда ли като измама? Обясни ми спокойно защо и какво да направя.",
          whenToUse: "Когато получиш SMS за пратка, банка или спешно плащане",
        },
        {
          id: "scam-2",
          text: "Обадиха ми се и поискаха код от SMS и данни от картата. Безопасно ли е да ги дам? Отговори ясно.",
          whenToUse: "След подозрително телефонно обаждане",
        },
        {
          id: "scam-3",
          text: "Как да проверя по безопасен начин дали това съобщение наистина е от моята банка или куриер?",
          whenToUse: "Когато не си сигурен дали изпращачът е истински",
        },
      ],
    },
    {
      id: "simpler",
      title: "Обясни ми по-просто",
      subtitle: "Когато отговорът на AI е твърде дълъг или сложен",
      phrases: [
        {
          id: "simp-1",
          text: "Обясни ми го още по-просто и по-кратко — с най-обикновени думи, без чуждици.",
          whenToUse: "Когато отговорът има трудни термини",
        },
        {
          id: "simp-2",
          text: "Подреди това в 3 кратки стъпки, номерирани с 1, 2 и 3.",
          whenToUse: "Когато текстът е прекалено дълъг",
        },
        {
          id: "simp-3",
          text: "Дай ми един прост пример от реалния живот, за да го разбера по-лесно.",
          whenToUse: "Когато искаш конкретен пример",
        },
      ],
    },
  ],
  en: [
    {
      id: "medicine",
      title: "Medicine & leaflets",
      subtitle: "When print is tiny or full of medical terms",
      phrases: [
        {
          id: "med-1",
          text: "Explain in simple words from this photo what this medicine is for, how it is taken, and what to watch out for.",
          whenToUse: "After taking a photo of a box or leaflet",
        },
        {
          id: "med-2",
          text: "According to this leaflet, should it be taken before or after food? Reply briefly in 3 bullet points.",
          whenToUse: "When you want a quick check on timing",
        },
        {
          id: "med-3",
          text: "Give me 3 clear questions to ask my doctor or pharmacist about this medicine.",
          whenToUse: "Before visiting a doctor or pharmacy",
        },
      ],
    },
    {
      id: "bill",
      title: "Bills & documents",
      subtitle: "Electricity, water, phone, bank, or official letters",
      phrases: [
        {
          id: "bill-1",
          text: "Explain the most important details of this bill: the total amount, the due date, and whether anything looks unusual.",
          whenToUse: "After snapping a paper or digital bill",
        },
        {
          id: "bill-2",
          text: "Summarize this official letter in 4 plain points and tell me if I need to take any action.",
          whenToUse: "When you receive a letter from a bank, office, or provider",
        },
        {
          id: "bill-3",
          text: "Guide me step by step on how to upload this photo or document to a website. Give me one step at a time.",
          whenToUse: "When an online form asks you to attach a file",
        },
      ],
    },
    {
      id: "letter",
      title: "Letters & messages",
      subtitle: "Polite, clear wording ready in seconds",
      phrases: [
        {
          id: "let-1",
          text: "Write a short, polite message asking what documents I need to bring for my appointment.",
          whenToUse: "When writing to an office or service",
        },
        {
          id: "let-2",
          text: "Rewrite this message so it sounds clearer and more polite without changing my meaning:",
          whenToUse: "When you have a rough draft to polish",
        },
        {
          id: "let-3",
          text: "Write a warm, natural birthday message for someone close to me — short and heartfelt.",
          whenToUse: "For a card, SMS, or WhatsApp",
        },
      ],
    },
    {
      id: "scam",
      title: "Scam check",
      subtitle: "Before tapping any link, sharing a code, or paying",
      phrases: [
        {
          id: "scam-1",
          text: "I received this message. Does it look like a scam? Explain calmly why and what I should do.",
          whenToUse: "When a text asks you to pay or tap a link urgently",
        },
        {
          id: "scam-2",
          text: "Someone called asking for an SMS code and my card details. Is it safe to share them? Answer clearly.",
          whenToUse: "After a suspicious phone call",
        },
        {
          id: "scam-3",
          text: "How can I safely check whether this message is really from my bank or delivery company?",
          whenToUse: "When you are unsure if a sender is genuine",
        },
      ],
    },
    {
      id: "simpler",
      title: "Explain more simply",
      subtitle: "Whenever an AI reply feels too long or technical",
      phrases: [
        {
          id: "simp-1",
          text: "Please explain that more simply and briefly — use everyday words with no jargon.",
          whenToUse: "When the answer uses complicated words",
        },
        {
          id: "simp-2",
          text: "Put that into 3 short numbered steps: 1, 2, and 3.",
          whenToUse: "When the reply feels too long",
        },
        {
          id: "simp-3",
          text: "Give me one simple real-life example so it is easier to understand.",
          whenToUse: "When you want a concrete example",
        },
      ],
    },
  ],
  es: [
    {
      id: "medicine",
      title: "Medicamentos y prospectos",
      subtitle: "Cuando la letra es pequeña o hay términos médicos",
      phrases: [
        {
          id: "med-1",
          text: "Explícame con palabras sencillas qué dice esta foto: para qué sirve el medicamento, cómo se toma y qué debo vigilar.",
          whenToUse: "Después de fotografiar la caja o el prospecto",
        },
        {
          id: "med-2",
          text: "Según este prospecto, ¿se toma antes o después de comer? Respóndeme en 3 puntos breves.",
          whenToUse: "Para comprobar rápido cómo tomarlo",
        },
        {
          id: "med-3",
          text: "Dame 3 preguntas claras para hacerle a mi médico o farmacéutico sobre este medicamento.",
          whenToUse: "Antes de ir al médico o a la farmacia",
        },
      ],
    },
    {
      id: "bill",
      title: "Facturas y documentos",
      subtitle: "Luz, agua, teléfono, banco o cartas oficiales",
      phrases: [
        {
          id: "bill-1",
          text: "Explícame lo más importante de esta factura: el importe total, la fecha límite y si hay algo inusual.",
          whenToUse: "Al fotografiar una factura en papel o pantalla",
        },
        {
          id: "bill-2",
          text: "Resume esta carta oficial en 4 puntos sencillos y dime si tengo que hacer algún trámite.",
          whenToUse: "Cuando recibes una carta del banco o una oficina",
        },
        {
          id: "bill-3",
          text: "Guíame paso a paso sobre cómo subir esta foto o documento a una web. Dame solo un paso cada vez.",
          whenToUse: "Cuando un formulario pide adjuntar un archivo",
        },
      ],
    },
    {
      id: "letter",
      title: "Cartas y mensajes",
      subtitle: "Textos educados y claros listos en segundos",
      phrases: [
        {
          id: "let-1",
          text: "Escribe un mensaje breve y educado preguntando qué documentos debo llevar a mi cita.",
          whenToUse: "Para escribir a una oficina o empresa",
        },
        {
          id: "let-2",
          text: "Reescribe este mensaje para que suene más claro y cordial sin cambiar lo que quiero decir:",
          whenToUse: "Cuando ya tienes un borrador",
        },
        {
          id: "let-3",
          text: "Escribe una felicitación de cumpleaños cálida y natural para alguien cercano, breve y sincera.",
          whenToUse: "Para WhatsApp, SMS o una tarjeta",
        },
      ],
    },
    {
      id: "scam",
      title: "Comprobar estafas",
      subtitle: "Antes de tocar un enlace, dar un código o pagar",
      phrases: [
        {
          id: "scam-1",
          text: "Recibí este mensaje. ¿Parece una estafa? Explícame con calma por qué y qué debo hacer.",
          whenToUse: "Ante un SMS urgente de paquete o banco",
        },
        {
          id: "scam-2",
          text: "Me llamaron pidiendo un código de SMS y datos de mi tarjeta. ¿Es seguro darlos? Respóndeme con claridad.",
          whenToUse: "Tras una llamada sospechosa",
        },
        {
          id: "scam-3",
          text: "¿Cómo puedo comprobar de forma segura si este mensaje es realmente de mi banco o mensajería?",
          whenToUse: "Cuando dudas si el remitente es real",
        },
      ],
    },
    {
      id: "simpler",
      title: "Explícalo más sencillo",
      subtitle: "Cuando una respuesta resulta larga o técnica",
      phrases: [
        {
          id: "simp-1",
          text: "Explícamelo de forma más sencilla y breve, con palabras cotidianas y sin tecnicismos.",
          whenToUse: "Cuando hay palabras difíciles",
        },
        {
          id: "simp-2",
          text: "Ordénalo en 3 pasos cortos numerados: 1, 2 y 3.",
          whenToUse: "Cuando el texto es demasiado largo",
        },
        {
          id: "simp-3",
          text: "Dame un ejemplo sencillo de la vida diaria para entenderlo mejor.",
          whenToUse: "Cuando quieres un ejemplo concreto",
        },
      ],
    },
  ],
  it: [
    {
      id: "medicine",
      title: "Farmaci e foglietti",
      subtitle: "Quando il testo è minuscolo o pieno di termini medici",
      phrases: [
        {
          id: "med-1",
          text: "Spiegami con parole semplici da questa foto a cosa serve il farmaco, come si prende e a cosa fare attenzione.",
          whenToUse: "Dopo aver fotografato la scatola o il foglietto",
        },
        {
          id: "med-2",
          text: "Secondo questo foglietto, va preso prima o dopo i pasti? Rispondi in 3 punti brevi.",
          whenToUse: "Per un controllo veloce sugli orari",
        },
        {
          id: "med-3",
          text: "Scrivimi 3 domande chiare da fare al medico o al farmacista su questo farmaco.",
          whenToUse: "Prima di andare dal medico o in farmacia",
        },
      ],
    },
    {
      id: "bill",
      title: "Bollette e documenti",
      subtitle: "Luce, gas, acqua, telefono, banca o lettere ufficiali",
      phrases: [
        {
          id: "bill-1",
          text: "Spiegami i dati principali di questa bolletta: importo totale, scadenza e se c’è qualcosa di strano.",
          whenToUse: "Dopo aver fotografato una bolletta",
        },
        {
          id: "bill-2",
          text: "Riassumi questa lettera ufficiale in 4 punti semplici e dimmi se devo fare qualcosa.",
          whenToUse: "Quando ricevi una lettera da banca o ufficio",
        },
        {
          id: "bill-3",
          text: "Guidami passo dopo passo su come caricare questa foto o documento su un sito. Dammi un passo alla volta.",
          whenToUse: "Quando un modulo online chiede un allegato",
        },
      ],
    },
    {
      id: "letter",
      title: "Lettere e messaggi",
      subtitle: "Testi cortesi e chiari pronti in pochi secondi",
      phrases: [
        {
          id: "let-1",
          text: "Scrivi un messaggio breve e cortese per chiedere quali documenti portare al mio appuntamento.",
          whenToUse: "Per scrivere a un ufficio o servizio",
        },
        {
          id: "let-2",
          text: "Riscrivi questo messaggio in modo più chiaro e cortese senza cambiare il significato:",
          whenToUse: "Quando hai già una bozza",
        },
        {
          id: "let-3",
          text: "Scrivi un augurio di compleanno affettuoso e naturale per una persona cara, breve e sincero.",
          whenToUse: "Per WhatsApp, SMS o un biglietto",
        },
      ],
    },
    {
      id: "scam",
      title: "Controllo truffe",
      subtitle: "Prima di cliccare un link, dare un codice o pagare",
      phrases: [
        {
          id: "scam-1",
          text: "Ho ricevuto questo messaggio. Sembra una truffa? Spiegami con calma perché e cosa fare.",
          whenToUse: "Per SMS urgenti su pacchi o banca",
        },
        {
          id: "scam-2",
          text: "Mi hanno chiamato chiedendo un codice SMS e i dati della carta. È sicuro darli? Rispondi chiaramente.",
          whenToUse: "Dopo una telefonata sospetta",
        },
        {
          id: "scam-3",
          text: "Come posso verificare in modo sicuro se questo messaggio arriva davvero dalla mia banca o dal corriere?",
          whenToUse: "Quando non sei sicuro del mittente",
        },
      ],
    },
    {
      id: "simpler",
      title: "Spiega più semplice",
      subtitle: "Quando una risposta è troppo lunga o tecnica",
      phrases: [
        {
          id: "simp-1",
          text: "Spiegamelo in modo ancora più semplice e breve, con parole di tutti i giorni.",
          whenToUse: "Quando ci sono termini difficili",
        },
        {
          id: "simp-2",
          text: "Mettilo in 3 brevi passi numerati: 1, 2 e 3.",
          whenToUse: "Quando il testo è troppo lungo",
        },
        {
          id: "simp-3",
          text: "Fammi un esempio semplice della vita quotidiana per capirlo meglio.",
          whenToUse: "Quando vuoi un esempio concreto",
        },
      ],
    },
  ],
  fr: [
    {
      id: "medicine",
      title: "Médicaments et notices",
      subtitle: "Quand les caractères sont petits ou trop médicaux",
      phrases: [
        {
          id: "med-1",
          text: "Explique-moi avec des mots simples d’après cette photo à quoi sert ce médicament, comment le prendre et à quoi faire attention.",
          whenToUse: "Après avoir photographié la boîte ou la notice",
        },
        {
          id: "med-2",
          text: "Selon cette notice, faut-il le prendre avant ou après le repas ? Réponds en 3 points courts.",
          whenToUse: "Pour vérifier rapidement le moment de prise",
        },
        {
          id: "med-3",
          text: "Donne-moi 3 questions simples à poser à mon médecin ou pharmacien sur ce médicament.",
          whenToUse: "Avant un rendez-vous ou la pharmacie",
        },
      ],
    },
    {
      id: "bill",
      title: "Factures et documents",
      subtitle: "Électricité, eau, téléphone, banque ou courriers officiels",
      phrases: [
        {
          id: "bill-1",
          text: "Explique-moi l’essentiel de cette facture : le montant total, la date limite et s’il y a quelque chose d’inhabituel.",
          whenToUse: "Après avoir photographié une facture",
        },
        {
          id: "bill-2",
          text: "Résume cette lettre officielle en 4 points simples et dis-moi si je dois faire une démarche.",
          whenToUse: "Quand vous recevez un courrier de banque ou d’administration",
        },
        {
          id: "bill-3",
          text: "Guide-moi étape par étape pour envoyer cette photo ou ce document sur un site. Donne-moi une étape à la fois.",
          whenToUse: "Quand un formulaire demande une pièce jointe",
        },
      ],
    },
    {
      id: "letter",
      title: "Lettres et messages",
      subtitle: "Des textes polis et clairs prêts en quelques secondes",
      phrases: [
        {
          id: "let-1",
          text: "Écris un message court et poli pour demander quels documents apporter à mon rendez-vous.",
          whenToUse: "Pour écrire à un service ou une administration",
        },
        {
          id: "let-2",
          text: "Reformule ce message pour qu’il soit plus clair et poli sans changer le sens :",
          whenToUse: "Quand vous avez déjà un brouillon",
        },
        {
          id: "let-3",
          text: "Écris un message d’anniversaire chaleureux et naturel pour un proche, court et sincère.",
          whenToUse: "Pour WhatsApp, SMS ou une carte",
        },
      ],
    },
    {
      id: "scam",
      title: "Vérifier une arnaque",
      subtitle: "Avant de cliquer sur un lien, donner un code ou payer",
      phrases: [
        {
          id: "scam-1",
          text: "J’ai reçu ce message. Est-ce que cela ressemble à une arnaque ? Explique-moi calmement pourquoi et quoi faire.",
          whenToUse: "Face à un SMS urgent de colis ou de banque",
        },
        {
          id: "scam-2",
          text: "Quelqu’un m’a appelé pour demander un code SMS et ma carte bancaire. Est-ce sûr ? Réponds clairement.",
          whenToUse: "Après un appel suspect",
        },
        {
          id: "scam-3",
          text: "Comment vérifier sans risque si ce message vient vraiment de ma banque ou du livreur ?",
          whenToUse: "Quand vous doutez de l’expéditeur",
        },
      ],
    },
    {
      id: "simpler",
      title: "Expliquer plus simplement",
      subtitle: "Quand une réponse paraît trop longue ou technique",
      phrases: [
        {
          id: "simp-1",
          text: "Explique-moi cela encore plus simplement et plus brièvement, avec des mots de tous les jours.",
          whenToUse: "Quand il y a des termes difficiles",
        },
        {
          id: "simp-2",
          text: "Mets cela en 3 étapes courtes numérotées : 1, 2 et 3.",
          whenToUse: "Quand le texte est trop long",
        },
        {
          id: "simp-3",
          text: "Donne-moi un exemple simple de la vie courante pour mieux comprendre.",
          whenToUse: "Quand vous voulez un exemple concret",
        },
      ],
    },
  ],
};

export function getCourseMetas(lang?: string): CourseMeta[] {
  return COURSE_META[normalizeLang(lang)];
}

export function getCourseMeta(assistant: CourseAssistant, lang?: string): CourseMeta {
  const list = COURSE_META[normalizeLang(lang)];
  return list.find((c) => c.assistant === assistant) ?? list[0]!;
}

export function getPhraseGroups(lang?: string): AiPhraseGroup[] {
  return PHRASE_GROUPS_DATA[normalizeLang(lang)];
}
