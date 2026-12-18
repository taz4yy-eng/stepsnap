import type { AiGuideTutor, GuideStepDraft, PracticeContext } from "../../application/ai-guide-ports.js";
import type { AiGuideCategory, AiGuideStep, PracticeInput, PracticeResult } from "../../domain/ai-guide.js";

type Topic = "medicine" | "bill" | "scam" | "upload" | "writing" | "voice" | "general";

const TOPIC_PATTERNS: Array<[Topic, RegExp]> = [
  ["scam", /измам|съмнител|sms|смс|линк|банка|карт[аата]|пин|парол|пратк|куриер|scam|fraud|suspicious|phish|bank|password|parcel|delivery/i],
  ["medicine", /лекарств|листовк|хапч|доз[аи]|аптек|рецепт|лекар|medicine|medication|leaflet|pill|dose|dosage|pharmac/i],
  ["bill", /сметк|фактур|ток|парно|вода|плащан|сума|bill|invoice|utility|payment|amount/i],
  ["upload", /кач[аи]|прикач|файл|сайт|обяв|форм[аи]|документ|upload|attach|website|form|listing/i],
  ["writing", /молб|писм|поздрав|рожден|имейл|честит|напиши|letter|greeting|birthday|e-?mail|write|application/i],
  ["voice", /глас|микрофон|говор|chatgpt|помагаш|voice|microphone|speak/i],
];

const CATEGORY_TOPIC: Record<AiGuideCategory, Topic> = {
  voice: "voice",
  photo: "medicine",
  writing: "writing",
  safety: "scam",
  custom: "general",
};

/** The script of the learner's own words decides the reply language; the guide language is only a fallback. */
export function isEnglishPrompt(prompt: string, language?: string): boolean {
  if (/[\u0400-\u04FF]/.test(prompt)) return false;
  if (/[A-Za-z]/.test(prompt)) return true;
  return language ? !language.toLowerCase().startsWith("bg") : false;
}

export function detectTopic(prompt: string, context: PracticeContext): Topic {
  for (const [topic, pattern] of TOPIC_PATTERNS) {
    if (pattern.test(prompt)) return topic;
  }
  if (context.category === "photo" && context.guideTitle && /сметк|bill/i.test(context.guideTitle)) return "bill";
  if (context.category === "writing" && context.guideTitle && /кач|сайт|upload/i.test(context.guideTitle)) return "upload";
  return context.category ? CATEGORY_TOPIC[context.category] : "general";
}

const BG: Record<Topic, { reply: string; tip: string }> = {
  medicine: {
    reply:
      "Ето как да разбереш листовката: снимай я отблизо и на светло, после попитай AI: „Обясни ми с прости думи за какво е това лекарство и как се приема.“ " +
      "Прочети отговора бавно. За точната доза винаги питай лекаря или аптекаря — те познават твоето лечение.",
    tip: "Много добре! Пази кутията или листовката до себе си, когато питаш аптекаря.",
  },
  bill: {
    reply:
      "За да разбереш сметката, снимай я ясно и попитай: „Колко трябва да платя, до кога и за какво е тази сума?“ " +
      "AI ще ти каже общата сума, срока и отделните редове с прости думи. Ако нещо не съвпада, провери при доставчика.",
    tip: "Чудесно начало! Запиши си крайния срок за плащане, за да не го пропуснеш.",
  },
  scam: {
    reply:
      "Внимавай за тези знаци за измама: карат те да бързаш, искат ПИН, парола или код от SMS, има странен линк или искат плащане за „пратка“ или „блокирана карта“. " +
      "Не натискай линка и не давай лични данни. Ако имаш съмнение, обади се на банката на номера от картата ти или попитай близък човек.",
    tip: "Правилно, че проверяваш! Никога не казвай ПИН, парола или код от SMS — банката не ги иска.",
  },
  upload: {
    reply:
      "За да качиш снимка или документ в сайт: потърси бутона „Прикачи“, „Избери файл“ или знака „+“. Ако не си сигурен кой е бутонът, снимай екрана и попитай AI: „Къде да натисна тук, за да кача снимката?“ " +
      "AI ще ти каже точно кой бутон да докоснеш и може да ти напише готовия текст.",
    tip: "Много практично! Никога не качвай лична карта или банкова карта в непознати сайтове.",
  },
  writing: {
    reply:
      "Ето как AI ще ти помогне да напишеш текста: кажи за кого е, какво искаш и какъв тон — учтив или топъл. " +
      "Например: „Напиши ми учтива молба до [институция] за [какво искаш]“ или „Напиши топъл поздрав за рождения ден на [име]“. После прочети текста и поискай промени, ако трябва.",
    tip: "Супер! Колкото повече подробности дадеш, толкова по-добър ще е текстът.",
  },
  voice: {
    reply:
      "Мога да ти помагам всеки ден с прости неща: 1) да обяснявам сметки и листовки от снимка, 2) да пиша съобщения, поздрави или молби, 3) да проверявам съмнителни SMS-и. " +
      "Просто натисни микрофона, говори спокойно на български и ако нещо не е ясно, кажи: „Обясни ми по-просто.“",
    tip: "Отлично! Няма грешни въпроси — питай колкото пъти искаш.",
  },
  general: {
    reply:
      "Добър въпрос! За да получиш ясен отговор, кажи на AI какво искаш да разбереш и помоли: „Обясни ми с прости думи, на кратки изречения.“ " +
      "Ако отговорът е труден, попитай отново: „Дай ми пример.“",
    tip: "Браво, че опитваш! Можеш да задаваш въпроси със свои думи.",
  },
};

const EN: Record<Topic, { reply: string; tip: string }> = {
  medicine: {
    reply:
      "To understand a medicine leaflet, take a clear, well-lit photo and ask: \"Explain in simple words what this medicine is for and how it is taken.\" " +
      "Read the answer slowly. For the exact dose, always check with your doctor or pharmacist.",
    tip: "Well done! Keep the leaflet nearby when you ask your pharmacist.",
  },
  bill: {
    reply:
      "To understand a bill, take a clear photo and ask: \"How much do I need to pay, by when, and what is this amount for?\" " +
      "The AI will explain the total, the due date and each line in plain words.",
    tip: "Great start! Write down the due date so you do not miss it.",
  },
  scam: {
    reply:
      "Watch for these scam signs: they rush you, ask for a PIN, password or SMS code, include a strange link, or ask for payment for a \"parcel\" or \"blocked card\". " +
      "Do not tap the link and never share personal details. If unsure, call your bank using the number on your card.",
    tip: "Good job checking! Never share a PIN, password or SMS code.",
  },
  upload: {
    reply:
      "To upload a photo or file on a website, look for \"Upload\", \"Choose file\" or a \"+\" button. If you are unsure, take a photo of the screen and ask AI which button to tap.",
    tip: "Smart approach! Never upload an ID or bank card to an unfamiliar website.",
  },
  writing: {
    reply:
      "Tell the AI who the text is for, what you want, and the tone, for example: \"Write a polite letter to [organisation] about [topic]\" or \"Write a warm birthday greeting for [name]\". " +
      "Then read it and ask for changes if needed.",
    tip: "Great! The more details you give, the better the text.",
  },
  voice: {
    reply:
      "I can help every day with simple tasks: reading bills or leaflets from a photo, writing polite messages or greetings, and checking suspicious texts. " +
      "Tap the microphone, speak naturally, and say \"Explain it more simply\" whenever needed.",
    tip: "Excellent! There are no wrong questions.",
  },
  general: {
    reply:
      "Good question! Tell the AI what you want to understand and add: \"Explain it in simple words and short sentences.\" " +
      "If the answer is still hard, ask: \"Give me an example.\"",
    tip: "Great job trying! You can always ask in your own words.",
  },
};

export function guidedPractice(input: PracticeInput, context: PracticeContext): PracticeResult {
  const table = isEnglishPrompt(input.prompt, input.language) ? EN : BG;
  const entry = table[detectTopic(input.prompt, context)];
  return { reply: entry.reply, coachingTip: entry.tip, mode: "guided" };
}

type StepTemplate = Omit<AiGuideStep, "stepNumber">;

function bgSteps(draft: GuideStepDraft): StepTemplate[] {
  const phrase = draft.samplePrompt?.trim() || "Обясни ми с прости думи: " + draft.title;
  return [
    {
      title: "Отвори AI и избери как да попиташ",
      instruction: "Отвори ChatGPT на телефона си. Можеш да говориш с микрофона или да прикачиш снимка с бутона „+“.",
      sayOrType: null,
      tip: "Ако телефонът поиска разрешение за микрофон, натисни „Разреши“.",
      buttonHint: "Микрофон",
      tapZone: draft.category === "photo" ? "camera" : draft.category === "writing" ? "upload" : "mic",
      whereToTap: draft.category === "photo" ? "Иконката за камера долу вляво" : "Микрофонът долу вдясно",
      whenToTap: "Веднага щом отвориш ChatGPT",
    },
    {
      title: "Кажи или напиши въпроса си",
      instruction: "Използвай готовата фраза по-долу — можеш да я промениш със свои думи.",
      sayOrType: phrase,
      tip: draft.notes?.trim() ? draft.notes.trim().slice(0, 300) : "Говори спокойно, както говориш с близък човек.",
      buttonHint: "Поле за въпрос",
      tapZone: "input",
      whereToTap: "Полето за съобщение долу в средата",
      whenToTap: "Когато си готов да зададеш въпроса",
    },
    {
      title: "Изпрати и прочети отговора спокойно",
      instruction: "Натисни стрелката за изпращане. Ако нещо не е ясно, помоли AI да го обясни по-просто.",
      sayOrType: "Моля те, обясни ми го по-просто и по-кратко.",
      tip: "За важни решения за здраве или пари винаги провери и с близък или специалист.",
      buttonHint: "Изпрати",
      tapZone: "send",
      whereToTap: "Стрелката за изпращане долу вдясно",
      whenToTap: "Щом въпросът е готов",
    },
  ];
}

function enSteps(draft: GuideStepDraft): StepTemplate[] {
  const phrase = draft.samplePrompt?.trim() || "Explain in simple words: " + draft.title;
  return [
    {
      title: "Open AI and choose how to ask",
      instruction: "Open ChatGPT on your phone. You can type in the box or tap the microphone and speak.",
      sayOrType: null,
      tip: "If the phone asks for microphone access, tap Allow.",
      buttonHint: "Microphone",
      tapZone: draft.category === "photo" ? "camera" : draft.category === "writing" ? "upload" : "mic",
      whereToTap: draft.category === "photo" ? "Camera icon at bottom-left" : "Microphone at bottom-right",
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

/** Offline tutor used when no GEMINI_API_KEY is configured. */
export class GuidedAiGuideTutor implements AiGuideTutor {
  readonly mode = "guided" as const;

  async buildSteps(draft: GuideStepDraft): Promise<AiGuideStep[]> {
    return buildFallbackSteps(draft);
  }

  async practice(input: PracticeInput, context: PracticeContext): Promise<PracticeResult> {
    return guidedPractice(input, context);
  }
}
