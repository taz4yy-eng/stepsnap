import type { AiGuideRepository } from "../../application/ai-guide-ports.js";
import type { AiGuide } from "../../domain/ai-guide.js";

type SeedGuide = Omit<AiGuide, "createdAt" | "updatedAt" | "isBuiltIn" | "language" | "createdBy">;

const SEED_GUIDES: SeedGuide[] = [
  {
    id: "guide-voice-basics",
    shareToken: "glasbezpisan",
    title: "Питай AI с глас (без писане)",
    subtitle: "Говори на телефона, както говориш със съсед. Няма нужда да пишеш.",
    category: "voice",
    difficulty: "starter",
    estimatedMinutes: 2,
    steps: [
      {
        stepNumber: 1,
        title: "Натисни микрофона",
        instruction: "Отвори приложението с AI на телефона. Потърси малката иконка на микрофон до полето за писане и я натисни веднъж.",
        sayOrType: null,
        tip: "Ако телефонът попита „Разрешавате ли достъп до микрофона?“, натисни „Разреши“.",
        buttonHint: "Микрофон",
      },
      {
        stepNumber: 2,
        title: "Говори спокойно и естествено",
        instruction: "Дръж телефона близо до устата си и говори нормално, както говориш със съсед. Не бързай и не използвай специални думи.",
        sayOrType: "Здравей! Обясни ми с прости думи какво е времето утре в моя град.",
        tip: "Може да спреш и да помислиш по средата — нищо лошо не става.",
        buttonHint: null,
      },
      {
        stepNumber: 3,
        title: "Ако не разбереш, помоли за по-просто обяснение",
        instruction: "Ако отговорът е труден или дълъг, просто кажи го на глас. AI ще ти отговори по-кратко и по-ясно.",
        sayOrType: "Моля те, обясни ми го по-просто и по-кратко.",
        tip: "Можеш да питаш колкото пъти искаш. Няма грешни въпроси.",
        buttonHint: null,
      },
    ],
  },
  {
    id: "guide-photo-medicine-bill",
    shareToken: "snimkalekars",
    title: "Снимай лекарство или сметка и разбери какво пише",
    subtitle: "Снимка на дребния шрифт и ясно обяснение на български.",
    category: "photo",
    difficulty: "starter",
    estimatedMinutes: 2,
    steps: [
      {
        stepNumber: 1,
        title: "Снимай текста",
        instruction: "Сложи листовката на лекарството или сметката на масата, на светло. Отвори AI приложението, натисни иконката за снимка или кламер и снимай текста отблизо.",
        sayOrType: null,
        tip: "Ако буквите са много дребни, приближи телефона и изчакай снимката да е ясна.",
        buttonHint: "Снимка / кламер",
      },
      {
        stepNumber: 2,
        title: "Помоли за ясно обяснение",
        instruction: "След като снимката се появи, напиши или кажи какво искаш да разбереш.",
        sayOrType: "Обясни ми с прости думи на български какво пише на тази снимка.",
        tip: "За сметка можеш да попиташ: „Колко трябва да платя и до кога?“",
        buttonHint: "Изпрати",
      },
      {
        stepNumber: 3,
        title: "Провери важното с човек",
        instruction: "Прочети отговора бавно. Ако става дума за лекарство и доза, винаги потвърди с лекаря или аптекаря, преди да вземеш нещо.",
        sayOrType: "Какво е най-важното, което трябва да запомня оттук?",
        tip: "AI помага да разбереш текста, но не замества лекаря или аптекаря.",
        buttonHint: null,
      },
    ],
  },
  {
    id: "guide-write-message",
    shareToken: "pismoilipozd",
    title: "Напиши молба, писмо или поздрав за 30 секунди",
    subtitle: "Готова фраза с празни места — попълваш и AI написва текста вместо теб.",
    category: "writing",
    difficulty: "everyday",
    estimatedMinutes: 3,
    steps: [
      {
        stepNumber: 1,
        title: "Кажи за какво е писмото",
        instruction: "Отвори AI и напиши или кажи накратко какво ти трябва: молба, официално писмо, имейл или поздрав.",
        sayOrType: "Напиши ми учтива молба до [име на институция] за [какво искаш]. Подпис: [твоето име].",
        tip: "Думите в квадратни скоби ги замени с твоите.",
        buttonHint: null,
      },
      {
        stepNumber: 2,
        title: "Избери поздрав, ако е за празник",
        instruction: "Ако искаш топъл поздрав за рожден ден, използвай тази фраза.",
        sayOrType: "Напиши кратък и топъл поздрав за рождения ден на [име], от [твоето име].",
        tip: "Можеш да добавиш „по-весело“ или „по-кратко“.",
        buttonHint: null,
      },
      {
        stepNumber: 3,
        title: "Прочети и поискай промяна",
        instruction: "Прочети текста. Ако нещо не ти харесва, кажи какво да се промени. После го копирай и го изпрати.",
        sayOrType: "Направи го по-кратко и по-учтиво.",
        tip: "Винаги прочети текста още веднъж, преди да го изпратиш.",
        buttonHint: "Копирай",
      },
    ],
  },
  {
    id: "guide-scam-check",
    shareToken: "proveriizmam",
    title: "Провери дали SMS или обаждане е измама",
    subtitle: "Постави или кажи съмнителното съобщение и виж предупредителните знаци, преди да натиснеш линк.",
    category: "safety",
    difficulty: "starter",
    estimatedMinutes: 2,
    steps: [
      {
        stepNumber: 1,
        title: "Не натискай линка веднага",
        instruction: "Ако SMS, имейл или обаждане те кара да бързаш, спри. Не натискай линкове и не казвай лични данни.",
        sayOrType: null,
        tip: "Измамниците често пишат „спешно“, „блокирана карта“ или „пратка чака плащане“.",
        buttonHint: null,
      },
      {
        stepNumber: 2,
        title: "Покажи съобщението на AI",
        instruction: "Копирай текста на съобщението и го постави в AI, или го кажи на глас с микрофона.",
        sayOrType: "Получих това съобщение: „[постави текста тук]“. Кажи ми дали прилича на измама и защо.",
        tip: "Не поставяй пароли, ПИН кодове или номера на карти.",
        buttonHint: "Постави",
      },
      {
        stepNumber: 3,
        title: "Провери сам при банката или близък",
        instruction: "Ако AI каже, че може да е измама, не отговаряй. Обади се на банката на номера от картата ти или попитай близък човек.",
        sayOrType: "Какви са предупредителните знаци в това съобщение?",
        tip: "Банката никога не иска ПИН, парола или код от SMS по телефона.",
        buttonHint: null,
      },
    ],
  },
];

/** Inserts the built-in Bulgarian starter guides once, when none exist yet. */
export function seedAiGuidesIfMissing(repo: AiGuideRepository): void {
  if (repo.countBuiltIn() > 0) return;
  const base = Date.now();
  SEED_GUIDES.forEach((seed, index) => {
    if (repo.findById(seed.id)) return;
    const createdAt = new Date(base - index * 60_000).toISOString();
    repo.insert({ ...seed, language: "bg", isBuiltIn: true, createdBy: "StepSnap", createdAt, updatedAt: createdAt });
  });
}
