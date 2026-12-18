import type { AiGuideTutor, GuideStepDraft, PracticeContext } from "../../application/ai-guide-ports.js";
import type { AiGuideStep, PracticeInput, PracticeResult } from "../../domain/ai-guide.js";

type GuidedLang = "bg" | "en" | "es" | "it" | "fr";

function detectLang(input: PracticeInput): GuidedLang {
  const explicit = input.language?.trim().toLowerCase().slice(0, 2);
  if (explicit === "bg" || explicit === "en" || explicit === "es" || explicit === "it" || explicit === "fr") {
    return explicit;
  }
  const text = input.prompt.toLowerCase();
  if (/[\u0400-\u04FF]/.test(text)) return "bg";
  if (/[ñ¿¡]|\b(hola|gracias|ayuda|foto|mensaje|estafa|factura|receta|subir|cómo)\b/i.test(text)) return "es";
  if (/[àèéìòù]|\b(ciao|grazie|aiuto|bolletta|truffa|caricare|messaggio|medicina|come)\b/i.test(text)) return "it";
  if (/[çœêâîôû]|\b(bonjour|merci|aide|facture|arnaque|téléverser|photo|médicament|comment)\b/i.test(text)) return "fr";
  return "en";
}

type Topic = "scam" | "medicine" | "upload" | "writing" | "recipe" | "general";

function detectTopic(prompt: string, context: PracticeContext): Topic {
  const lower = prompt.toLowerCase();
  if (
    context.category === "safety" ||
    /измам|sms|смс|линк|банк|карт|пин|код|пратк|scam|fraud|bank|phish|estafa|truffa|arnaque|lien|enlace/i.test(lower)
  ) {
    return "scam";
  }
  if (
    context.category === "photo" ||
    /лекарств|хапч|доза|листовк|сметк|ток|вода|medicine|pill|bill|invoice|receipt|factura|medicina|bolletta|médicament|ordonnance/i.test(lower)
  ) {
    return "medicine";
  }
  if (/кач|файл|документ|обяв|сайт|прикач|upload|attach|website|form|subir|archivo|caricare|documento|téléverser|fichier/i.test(lower)) {
    return "upload";
  }
  if (
    context.category === "writing" ||
    /писмо|молб|поздрав|съобщ|напиши|letter|message|birthday|write|carta|mensaje|scrivi|messaggio|écris|lettre/i.test(lower)
  ) {
    return "writing";
  }
  if (/рецепт|готв|суп|ядене|recipe|cook|receta|ricetta|recette/i.test(lower)) {
    return "recipe";
  }
  return "general";
}

const REPLIES: Record<GuidedLang, Record<Topic, { reply: string; tip: string }>> = {
  bg: {
    scam: {
      reply:
        "Това звучи много съмнително. Не натискай линка и не давай ПИН, парола или код от SMS. Ако съобщението уж е от банка или куриер, изтрий го и провери през официалния телефон на гърба на картата си или попитай близък.",
      tip: "Чудесно е, че спря да провериш преди да натиснеш. Можеш да копираш целия текст на SMS-а или да го снимаш.",
    },
    medicine: {
      reply:
        "Когато снимаш листовка или сметка, AI може да ти извади най-важното с едри и ясни думи — сума, краен срок или предназначение. За точна доза на лекарство винаги се съветвай и с лекаря или аптекаря си.",
      tip: "За още по-ясен отговор добави: „Обясни ми го с 3 кратки точки и прости думи.“",
    },
    upload: {
      reply:
        "Много добър въпрос. В ChatGPT натисни „+“ долу вляво, прикачи снимка на екрана на сайта и попитай кой бутон да натиснеш. AI ще ти посочи точните стъпки една по една и ще напише текста, който да поставиш.",
      tip: "Никога не качвай снимка на лична карта или банкова карта в непознати сайтове.",
    },
    writing: {
      reply:
        "Ето примерен кратък и учтив текст: „Здравейте, обръщам се към Вас с молба за съдействие по моя въпрос. Ще Ви бъда благодарен/на за кратко разяснение. С уважение.“ Кажи ми до кого е и ще го направя точно за него.",
      tip: "Ако искаш друг тон, просто добави „направи го по-топло“ или „направи го по-кратко“.",
    },
    recipe: {
      reply:
        "С удоволствие. Напиши или кажи какви продукти имаш вкъщи и колко време ти се готви — ще ти предложа 2 лесни, домашни рецепти стъпка по стъпка.",
      tip: "Можеш да добавиш и „без пържено“ или „за двама души“, за да е точно по твоя вкус.",
    },
    general: {
      reply:
        "Чудесен въпрос. Когато питаш ChatGPT по този спокоен начин, ще получиш ясен отговор на български без сложни думи. Ако нещо ти се стори дълго, просто кажи: „Обясни ми го по-просто.“",
      tip: "Говори с AI като с търпелив помощник — можеш да питаш колкото пъти искаш.",
    },
  },
  en: {
    scam: {
      reply:
        "That sounds very suspicious. Do not tap the link and never share a PIN, password, or SMS code. Delete the message and check using the official number on the back of your card or ask a family member.",
      tip: "Great habit pausing to check first. You can paste the full message or attach a screenshot.",
    },
    medicine: {
      reply:
        "When you photograph a leaflet or bill, AI can pull out the key facts in plain English — the amount due, deadline, or main purpose. For exact medicine dosage, always confirm with your doctor or pharmacist.",
      tip: "Add “explain it in 3 short bullet points” whenever you want an even simpler answer.",
    },
    upload: {
      reply:
        "Great question. In ChatGPT, tap the “+” button at the bottom-left, attach a screenshot of the website, and ask which button to tap next. AI will walk you through each click and draft the text for you.",
      tip: "Never upload photos of an ID card or bank card to unfamiliar websites.",
    },
    writing: {
      reply:
        "Here is a polite draft: “Hello, I am writing to ask for a bit of help with my request. Thank you for a short reply when convenient. Kind regards.” Tell me who it is for and I will tailor it.",
      tip: "You can always follow up with “make it warmer” or “make it shorter”.",
    },
    recipe: {
      reply:
        "Happy to help. Tell me what ingredients you have at home and how much time you want to spend, and I will suggest 2 simple step-by-step meals.",
      tip: "Add preferences like “for two people” or “easy on the stomach” to get a better fit.",
    },
    general: {
      reply:
        "Great question. Asking ChatGPT calmly like this gives you a clear, jargon-free answer. If a reply feels too long, simply say: “Please explain that more simply.”",
      tip: "Talk to AI like a patient helper — there are no wrong questions.",
    },
  },
  es: {
    scam: {
      reply:
        "Eso suena muy sospechoso. No pulses el enlace y nunca compartas tu PIN, contraseña o código SMS. Borra el mensaje y llama al número oficial detrás de tu tarjeta o consulta a un familiar.",
      tip: "Muy bien por detenerte a comprobar antes de pulsar. Puedes pegar el texto completo o subir una captura.",
    },
    medicine: {
      reply:
        "Al fotografiar un prospecto o una factura, la IA puede resumir lo más importante con palabras sencillas: importe, fecha límite o uso principal. Para la dosis exacta de un medicamento, confirma siempre con tu médico o farmacéutico.",
      tip: "Añade «explícamelo en 3 puntos cortos» si quieres una respuesta aún más clara.",
    },
    upload: {
      reply:
        "Muy buena pregunta. En ChatGPT, toca el botón «+» abajo a la izquierda, adjunta una captura de la web y pregunta qué botón pulsar. La IA te guiará paso a paso y redactará el texto por ti.",
      tip: "Nunca subas fotos de tu documento de identidad ni de tu tarjeta bancaria a páginas desconocidas.",
    },
    writing: {
      reply:
        "Aquí tienes un borrador amable: «Hola, le escribo para pedirle ayuda con mi consulta. Le agradezco una breve respuesta. Un cordial saludo.» Dime para quién es y lo adapto.",
      tip: "Siempre puedes responder «hazlo más cercano» o «hazlo más corto».",
    },
    recipe: {
      reply:
        "Con mucho gusto. Dime qué ingredientes tienes en casa y cuánto tiempo tienes, y te propondré 2 recetas caseras paso a paso.",
      tip: "Puedes añadir «para dos personas» o «sin fritos» para ajustarlo a tu gusto.",
    },
    general: {
      reply:
        "Muy buena pregunta. Preguntar así con calma te dará una respuesta clara y sin tecnicismos. Si algo te parece largo, di simplemente: «Explícamelo más sencillo.»",
      tip: "Habla con la IA como con un ayudante paciente: puedes preguntar todas las veces que quieras.",
    },
  },
  it: {
    scam: {
      reply:
        "Sembra molto sospetto. Non toccare il link e non dare mai PIN, password o codici SMS. Cancella il messaggio e chiama il numero ufficiale sul retro della carta o chiedi a un familiare.",
      tip: "Ottima abitudine fermarti a controllare prima di toccare. Puoi incollare il testo intero o fare uno screenshot.",
    },
    medicine: {
      reply:
        "Quando fotografi un foglietto illustrativo o una bolletta, l’IA può riassumere i punti essenziali in parole semplici: importo, scadenza o uso principale. Per la dose esatta di un farmaco chiedi sempre al medico o al farmacista.",
      tip: "Aggiungi «spiegamelo in 3 punti brevi» quando vuoi una risposta ancora più semplice.",
    },
    upload: {
      reply:
        "Ottima domanda. In ChatGPT tocca il tasto «+» in basso a sinistra, allega una foto dello schermo del sito e chiedi quale pulsante premere. L’IA ti guiderà passo dopo passo e scriverà il testo per te.",
      tip: "Non caricare mai foto della carta d’identità o della carta bancaria su siti sconosciuti.",
    },
    writing: {
      reply:
        "Ecco una bozza gentile: «Buongiorno, le scrivo per chiedere assistenza riguardo alla mia richiesta. La ringrazio per una breve risposta. Cordiali saluti.» Dimmi a chi è indirizzata e la adatto.",
      tip: "Puoi sempre aggiungere «rendilo più caldo» oppure «rendilo più breve».",
    },
    recipe: {
      reply:
        "Volentieri. Dimmi quali ingredienti hai in casa e quanto tempo hai: ti proporrò 2 ricette semplici passo dopo passo.",
      tip: "Puoi aggiungere «per due persone» o «leggero» per avere un suggerimento su misura.",
    },
    general: {
      reply:
        "Ottima domanda. Chiedere con calma così ti darà una risposta chiara e senza parole difficili. Se ti sembra lunga, di’ semplicemente: «Spiegamelo in modo più semplice.»",
      tip: "Parla all’IA come a un assistente paziente: non esistono domande sbagliate.",
    },
  },
  fr: {
    scam: {
      reply:
        "Cela semble très suspect. Ne cliquez pas sur le lien et ne donnez jamais votre code PIN, mot de passe ou code SMS. Supprimez le message et appelez le numéro officiel au dos de votre carte ou demandez à un proche.",
      tip: "Très bon réflexe de vérifier avant de cliquer. Vous pouvez coller tout le message ou joindre une capture d’écran.",
    },
    medicine: {
      reply:
        "En photographiant une notice ou une facture, l’IA peut extraire l’essentiel avec des mots simples : montant, date limite ou usage principal. Pour la dose exacte d’un médicament, vérifiez toujours avec votre médecin ou pharmacien.",
      tip: "Ajoutez « explique-le-moi en 3 points courts » pour une réponse encore plus claire.",
    },
    upload: {
      reply:
        "Très bonne question. Dans ChatGPT, appuyez sur le bouton « + » en bas à gauche, joignez une capture d’écran du site et demandez sur quel bouton appuyer. L’IA vous guidera étape par étape et rédigera le texte.",
      tip: "Ne téléversez jamais une photo de carte d’identité ou de carte bancaire sur un site inconnu.",
    },
    writing: {
      reply:
        "Voici un texte poli : « Bonjour, je vous écris pour demander votre aide concernant ma demande. Je vous remercie par avance pour votre réponse. Cordialement. » Dites-moi à qui il s’adresse et je l’adapte.",
      tip: "Vous pouvez toujours ajouter « rends-le plus chaleureux » ou « rends-le plus court ».",
    },
    recipe: {
      reply:
        "Avec plaisir. Dites-moi quels ingrédients vous avez chez vous et le temps dont vous disposez : je vous proposerai 2 recettes simples étape par étape.",
      tip: "Ajoutez « pour deux personnes » ou « sans friture » pour adapter la recette.",
    },
    general: {
      reply:
        "Très bonne question. En demandant simplement comme cela, vous obtiendrez une réponse claire et sans jargon. Si la réponse est trop longue, dites simplement : « Explique-moi plus simplement. »",
      tip: "Parlez à l’IA comme à un assistant patient : il n’y a aucune mauvaise question.",
    },
  },
};

export function guidedPractice(input: PracticeInput, context: PracticeContext): PracticeResult {
  const lang = detectLang(input);
  const topic = detectTopic(input.prompt, context);
  const entry = REPLIES[lang][topic];
  return { reply: entry.reply, coachingTip: entry.tip, mode: "guided" };
}

function bgSteps(draft: GuideStepDraft): Omit<AiGuideStep, "stepNumber">[] {
  const phrase =
    draft.samplePrompt?.trim() ||
    "Здравей! Обясни ми с прости и кратки думи как да направя: " + draft.title + ".";
  return [
    {
      title: "Отвори ChatGPT на телефона си",
      instruction: "Натисни иконката на ChatGPT. Ще видиш чист екран с поле за разговор най-отдолу.",
      sayOrType: null,
      tip: "Не можеш да счупиш нищо — ако се объркаш, просто натисни „Назад“.",
      buttonHint: "Иконка ChatGPT",
      tapZone: "open-app",
      whereToTap: "Иконката на ChatGPT на началния екран",
      whenToTap: "Когато си готов да започнеш",
    },
    {
      title: "Избери как да попиташ",
      instruction:
        draft.category === "photo"
          ? "Натисни камерата долу вляво и направи ясна снимка на листа или екрана."
          : draft.category === "writing"
            ? "Натисни знака „+“ долу вляво, ако искаш да прикачиш снимка или файл."
            : "Натисни малкия микрофон долу вдясно, за да говориш вместо да пишеш.",
      sayOrType: null,
      tip: "Ако телефонът попита за разрешение за микрофон или камера, натисни „Разреши“.",
      buttonHint: draft.category === "photo" ? "Камера" : draft.category === "writing" ? "Бутон +" : "Микрофон",
      tapZone: draft.category === "photo" ? "camera" : draft.category === "writing" ? "upload" : "mic",
      whereToTap:
        draft.category === "photo"
          ? "Иконката за камера долу вляво"
          : draft.category === "writing"
            ? "Бутонът „+“ долу вляво"
            : "Микрофонът долу вдясно",
      whenToTap: "Веднага щом отвориш ChatGPT",
    },
    {
      title: "Кажи или напиши въпроса си",
      instruction: "Използвай готовата фраза отдолу — можеш да я промениш със свои думи.",
      sayOrType: phrase,
      tip: draft.notes?.trim() ? draft.notes.trim().slice(0, 300) : "Говори спокойно, както говориш с близък човек.",
      buttonHint: "Поле за въпрос",
      tapZone: "input",
      whereToTap: "Полето за съобщение долу в средата",
      whenToTap: "Когато си готов да зададеш въпроса",
    },
    {
      title: "Изпрати и прочети отговора спокойно",
      instruction: "Натисни стрелката за изпращане. Ако нещо не е ясно, просто му кажи да обясни по-просто.",
      sayOrType: "Моля, обясни ми го още по-просто и кратко.",
      tip: "За важни здравни или финансови решения винаги проверявай и с близък или специалист.",
      buttonHint: "Изпрати",
      tapZone: "send",
      whereToTap: "Стрелката за изпращане долу вдясно",
      whenToTap: "Щом въпросът ти е готов",
    },
  ];
}

function enSteps(draft: GuideStepDraft): Omit<AiGuideStep, "stepNumber">[] {
  const phrase = draft.samplePrompt?.trim() || "Hello! Please explain in simple, short words how to: " + draft.title + ".";
  return [
    {
      title: "Open ChatGPT on your phone",
      instruction: "Tap the ChatGPT icon. A clean chat screen will open with a message box at the bottom.",
      sayOrType: null,
      tip: "You cannot break anything — if you get lost, just tap Back.",
      buttonHint: "ChatGPT icon",
      tapZone: "open-app",
      whereToTap: "The ChatGPT icon on your home screen",
      whenToTap: "Whenever you are ready to start",
    },
    {
      title: "Choose how to ask",
      instruction:
        draft.category === "photo"
          ? "Tap the camera icon at the bottom-left and take a clear photo."
          : draft.category === "writing"
            ? "Tap the “+” button at the bottom-left if you want to attach a photo or file."
            : "Tap the microphone icon at the bottom-right so you can speak instead of typing.",
      sayOrType: null,
      tip: "If the phone asks for microphone or camera access, tap Allow.",
      buttonHint: draft.category === "photo" ? "Camera" : draft.category === "writing" ? "+ button" : "Microphone",
      tapZone: draft.category === "photo" ? "camera" : draft.category === "writing" ? "upload" : "mic",
      whereToTap: draft.category === "photo" ? "Camera icon at bottom-left" : draft.category === "writing" ? "“+” button at bottom-left" : "Microphone at bottom-right",
      whenToTap: "Right after opening ChatGPT",
    },
    {
      title: "Say or type your question",
      instruction: "Use the ready-made phrase below. You can change it in your own words.",
      sayOrType: phrase,
      tip: draft.notes?.trim() ? draft.notes.trim().slice(0, 300) : "Speak calmly, as you would to someone close to you.",
      buttonHint: "Message box",
      tapZone: "input",
      whereToTap: "Message box at the bottom",
      whenToTap: "When you are ready to ask",
    },
    {
      title: "Send and read the answer calmly",
      instruction: "Tap the send arrow. If something is unclear, ask the AI to explain it more simply.",
      sayOrType: "Please explain it more simply and briefly.",
      tip: "For important health or money decisions, also check with a family member or a professional.",
      buttonHint: "Send",
      tapZone: "send",
      whereToTap: "Send arrow at bottom-right",
      whenToTap: "Once your question is ready",
    },
  ];
}

export function buildFallbackSteps(draft: GuideStepDraft): AiGuideStep[] {
  const templates = draft.language.toLowerCase().startsWith("bg") ? bgSteps(draft) : enSteps(draft);
  return templates.map((step, i) => ({ stepNumber: i + 1, ...step }));
}

/** Offline tutor used when no GEMINI_API_KEY or GROQ_API_KEY is configured. */
export class GuidedAiGuideTutor implements AiGuideTutor {
  readonly mode = "guided" as const;

  async buildSteps(draft: GuideStepDraft): Promise<AiGuideStep[]> {
    return buildFallbackSteps(draft);
  }

  async practice(input: PracticeInput, context: PracticeContext): Promise<PracticeResult> {
    return guidedPractice(input, context);
  }
}
