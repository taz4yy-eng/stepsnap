import type { GenerateSopRequest, GeneratedSop, GeneratedStep, SopAiProvider, TranslatableContent } from "../../application/ports.js";
import type { CaptureMode } from "../../domain/sop.js";

type Lang = "bg" | "en";

interface Template {
  keywords: string[];
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  folder: Record<Lang, string>;
  estimatedMinutes: number;
  tools: Record<Lang, string[]>;
  warnings: Record<Lang, string[]>;
  steps: Array<{
    title: Record<Lang, string>;
    instruction: Record<Lang, string>;
    warning?: Record<Lang, string>;
  }>;
}

const TEMPLATES: Template[] = [
  {
    keywords: ["еспресо", "кафе", "машина", "espresso", "coffee", "barista", "бариста"],
    title: { bg: "Сутрешно пускане на професионална еспресо машина", en: "Morning start-up of a commercial espresso machine" },
    summary: {
      bg: "Подготовка на еспресо машината за първите поръчки: проверка, загряване, промиване и контролно еспресо.",
      en: "Preparing the espresso machine for the first orders: inspection, warm-up, flushing and a test shot.",
    },
    folder: { bg: "Бар и кухня", en: "Bar & kitchen" },
    estimatedMinutes: 12,
    tools: {
      bg: ["Сляпа цедка", "Четка за група", "Препарат за кафе машини", "Кана за мляко", "Чиста микрофибърна кърпа"],
      en: ["Blind basket", "Group head brush", "Espresso machine detergent", "Milk jug", "Clean microfibre cloth"],
    },
    warnings: {
      bg: ["Групата и парната дюза достигат над 90 °C — не ги докосвай с голи ръце.", "Използвай само препарат, одобрен за еспресо машини."],
      en: ["The group head and steam wand exceed 90 °C — do not touch them with bare hands.", "Use only detergent approved for espresso machines."],
    },
    steps: [
      {
        title: { bg: "Провери водата и захранването", en: "Check water and power" },
        instruction: {
          bg: "Увери се, че машината е свързана към водата или резервоарът е пълен поне до половината. Провери дали щепселът е включен и няма теч под машината.",
          en: "Make sure the machine is plumbed in or the reservoir is at least half full. Check that it is plugged in and there is no leak underneath.",
        },
      },
      {
        title: { bg: "Включи машината и я остави да загрее", en: "Switch on and let it heat up" },
        instruction: {
          bg: "Натисни бутона за захранване. Изчакай 15–20 минути, докато манометърът на котела покаже 1–1,2 bar и лампата за готовност спре да мига.",
          en: "Press the power switch. Wait 15–20 minutes until the boiler pressure gauge reads 1–1.2 bar and the ready light stops blinking.",
        },
      },
      {
        title: { bg: "Промий групите", en: "Flush the group heads" },
        instruction: {
          bg: "Пусни водата през всяка група за 5 секунди без ръкохватка. Така се измиват остатъци от кафе и групата се темперира.",
          en: "Run water through each group head for 5 seconds without the portafilter. This clears coffee residue and brings the group to temperature.",
        },
      },
      {
        title: { bg: "Направи обратно промиване", en: "Backflush with detergent" },
        instruction: {
          bg: "Постави сляпата цедка с 2 г препарат в ръкохватката, закрепи я и пусни помпата 5 пъти по 10 секунди. След това изплакни 5 пъти само с вода.",
          en: "Put the blind basket with 2 g of detergent in the portafilter, lock it in and run the pump 5 times for 10 seconds. Then rinse 5 times with water only.",
        },
        warning: { bg: "Гореща вода под налягане — дръж ръкохватката здраво заключена.", en: "Hot water under pressure — keep the portafilter firmly locked." },
      },
      {
        title: { bg: "Смели и подготви дозата", en: "Grind and dose" },
        instruction: {
          bg: "Смели 18 г кафе директно в сухата ръкохватка. Разпредели равномерно и темперирай с натиск около 15 кг.",
          en: "Grind 18 g of coffee straight into the dry portafilter. Distribute evenly and tamp with about 15 kg of pressure.",
        },
      },
      {
        title: { bg: "Направи контролно еспресо", en: "Pull a test shot" },
        instruction: {
          bg: "Закрепи ръкохватката и стартирай екстракцията. Целта е 36 г в чашата за 25–30 секунди. Ако е по-бързо, смели по-ситно; ако е по-бавно — по-едро.",
          en: "Lock in the portafilter and start extraction. Target 36 g in the cup in 25–30 seconds. If faster, grind finer; if slower, grind coarser.",
        },
      },
      {
        title: { bg: "Провери парата и почисти дюзата", en: "Check steam and clean the wand" },
        instruction: {
          bg: "Отвори парния кран за 2 секунди, за да излезе кондензът. След пробно разпенване на мляко избърши дюзата с влажна кърпа и я продухай отново.",
          en: "Open the steam valve for 2 seconds to purge condensation. After a test froth, wipe the wand with a damp cloth and purge it again.",
        },
        warning: { bg: "Парата причинява изгаряния — насочи дюзата към тавичката.", en: "Steam causes burns — point the wand towards the drip tray." },
      },
    ],
  },
  {
    keywords: ["пратка", "опаков", "куриер", "колет", "parcel", "pack", "courier", "shipping", "склад"],
    title: { bg: "Опаковане и етикетиране на куриерска пратка", en: "Packing and labelling a courier parcel" },
    summary: {
      bg: "Стандартен процес за опаковане на поръчка: проверка на артикулите, защита, запечатване, етикет и предаване на куриера.",
      en: "Standard order packing process: item check, protection, sealing, label and courier handover.",
    },
    folder: { bg: "Склад и логистика", en: "Warehouse & logistics" },
    estimatedMinutes: 6,
    tools: {
      bg: ["Кашон с подходящ размер", "Опаковъчно тиксо", "Въздушно фолио или хартия", "Скенер за баркод", "Принтер за етикети"],
      en: ["Correctly sized box", "Packing tape", "Bubble wrap or paper", "Barcode scanner", "Label printer"],
    },
    warnings: {
      bg: ["Режи с макетния нож винаги в посока обратна на тялото.", "Чупливи артикули се опаковат двойно и се маркират „Чупливо“."],
      en: ["Always cut with the utility knife away from your body.", "Fragile items are double-wrapped and marked “Fragile”."],
    },
    steps: [
      {
        title: { bg: "Сканирай поръчката", en: "Scan the order" },
        instruction: {
          bg: "Сканирай баркода на поръчката в системата и сравни списъка с артикулите на масата. Провери количество, размер и цвят.",
          en: "Scan the order barcode in the system and compare the list with the items on the table. Check quantity, size and colour.",
        },
      },
      {
        title: { bg: "Избери подходящ кашон", en: "Choose the right box" },
        instruction: {
          bg: "Избери кашон, в който артикулите се събират с 2–3 см място за пълнеж от всяка страна. Сгъни дъното и го залепи с тиксо на кръст.",
          en: "Pick a box that leaves 2–3 cm of space for filling on each side. Fold the bottom and seal it with tape in a cross pattern.",
        },
      },
      {
        title: { bg: "Защити съдържанието", en: "Protect the contents" },
        instruction: {
          bg: "Увий чупливите артикули с два слоя въздушно фолио. Постави пълнеж на дъното, подреди артикулите и запълни празните места отгоре.",
          en: "Wrap fragile items in two layers of bubble wrap. Put filling on the bottom, arrange the items and fill the gaps on top.",
        },
      },
      {
        title: { bg: "Постави товарителницата вътре", en: "Add the packing slip" },
        instruction: {
          bg: "Сгъни товарителницата и я постави в прозрачен джоб или най-отгоре, така че клиентът да я види веднага при отваряне.",
          en: "Fold the packing slip and place it in a clear pouch or on top so the customer sees it immediately when opening.",
        },
      },
      {
        title: { bg: "Запечатай кашона", en: "Seal the box" },
        instruction: {
          bg: "Затвори капаците и залепи централния шев с една лента тиксо, която продължава поне 5 см по страните. Подсили ръбовете при тежки пратки.",
          en: "Close the flaps and seal the centre seam with one strip of tape extending at least 5 cm down the sides. Reinforce edges for heavy parcels.",
        },
      },
      {
        title: { bg: "Залепи етикета за доставка", en: "Attach the shipping label" },
        instruction: {
          bg: "Отпечатай етикета и го залепи на най-голямата равна страна, без да покриваш шевове. Баркодът трябва да е гладък и четим.",
          en: "Print the label and stick it on the largest flat side without covering seams. The barcode must be flat and readable.",
        },
        warning: { bg: "Провери дали името и адресът на етикета съвпадат с поръчката.", en: "Check that the name and address on the label match the order." },
      },
      {
        title: { bg: "Предай пратката в зоната за куриер", en: "Move to the courier zone" },
        instruction: {
          bg: "Сканирай етикета за изпращане и постави пратката в зоната на съответния куриер, подредена с етикета нагоре.",
          en: "Scan the label for dispatch and place the parcel in the zone of the correct courier, label facing up.",
        },
      },
    ],
  },
];

interface GenericCopy {
  summary: (title: string) => string;
  folder: Record<CaptureMode, string>;
  defaultTitle: string;
  tools: Record<CaptureMode, string[]>;
  warnings: string[];
  steps: Array<{ title: string; instruction: (title: string) => string; warning?: string }>;
}

const GENERIC: Record<Lang, GenericCopy> = {
  bg: {
    summary: (t) => "Стъпка по стъпка ръководство за „" + t + "“, извлечено от записа и готово за обучение на нови служители.",
    folder: { camera: "Обект и операции", screen: "Софтуер и офис", voice_photos: "Обект и операции" },
    defaultTitle: "Ново работно ръководство",
    tools: {
      camera: ["Работни ръкавици", "Необходимите инструменти за задачата", "Чиста кърпа"],
      screen: ["Компютър с достъп до системата", "Потребителски профил със съответните права"],
      voice_photos: ["Необходимите инструменти за задачата", "Телефон за снимки"],
    },
    warnings: ["Прочети всички стъпки, преди да започнеш.", "Спри и попитай отговорника, ако нещо изглежда различно от описаното."],
    steps: [
      { title: "Подготви работното място", instruction: (t) => "Освободи работната зона, подреди нужните материали и провери, че оборудването за „" + t + "“ е изправно." },
      { title: "Провери изходното състояние", instruction: () => "Прегледай оборудването и материалите за повреди или липси. Ако откриеш проблем, отбележи го, преди да продължиш." },
      { title: "Изпълни основното действие", instruction: (t) => "Извърши основната част от „" + t + "“ в показания ред, без да пропускаш междинни проверки." },
      {
        title: "Провери резултата",
        instruction: () => "Сравни резултата с очаквания вид. Ако има отклонение, повтори предишната стъпка.",
        warning: "Не предавай работата нататък, ако резултатът не отговаря на стандарта.",
      },
      { title: "Почисти и подреди", instruction: () => "Изключи или обезопаси оборудването, почисти работното място и върни инструментите на мястото им." },
      { title: "Отбележи изпълнението", instruction: () => "Отметни задачата в чеклиста и запиши евентуални забележки за следващата смяна." },
    ],
  },
  en: {
    summary: (t) => "Step-by-step guide for “" + t + "”, extracted from the recording and ready for training new staff.",
    folder: { camera: "Site & operations", screen: "Software & office", voice_photos: "Site & operations" },
    defaultTitle: "New work procedure",
    tools: {
      camera: ["Work gloves", "Tools required for the task", "Clean cloth"],
      screen: ["Computer with access to the system", "User account with the required permissions"],
      voice_photos: ["Tools required for the task", "Phone for photos"],
    },
    warnings: ["Read all steps before you start.", "Stop and ask the supervisor if anything looks different from the description."],
    steps: [
      { title: "Prepare the workspace", instruction: (t) => "Clear the work area, lay out the required materials and check that the equipment for “" + t + "” works properly." },
      { title: "Check the starting condition", instruction: () => "Inspect equipment and materials for damage or missing parts. Note any problem before continuing." },
      { title: "Carry out the main action", instruction: (t) => "Perform the main part of “" + t + "” in the order shown, without skipping intermediate checks." },
      {
        title: "Verify the result",
        instruction: () => "Compare the result with the expected outcome. If it deviates, repeat the previous step.",
        warning: "Do not hand over the work if the result does not meet the standard.",
      },
      { title: "Clean up and tidy", instruction: () => "Switch off or secure the equipment, clean the workspace and return tools to their place." },
      { title: "Record completion", instruction: () => "Tick the task off the checklist and note any remarks for the next shift." },
    ],
  },
};

const BG_TO_EN: Record<string, string> = {
  "Бар и кухня": "Bar & kitchen",
  "Склад и логистика": "Warehouse & logistics",
  "Обект и операции": "Site & operations",
  "Софтуер и офис": "Software & office",
  "Общи": "General",
};

const EN_TO_BG: Record<string, string> = Object.fromEntries(Object.entries(BG_TO_EN).map(([bg, en]) => [en, bg]));


function genericSummary(text: string): string | undefined {
  for (const [from, to] of [["bg", "en"], ["en", "bg"]] as const) {
    const marker = GENERIC[from].summary("\u0000").split("\u0000");
    if (marker.length === 2 && text.startsWith(marker[0]!) ) {
      const rest = text.slice(marker[0]!.length);
      const end = rest.indexOf(marker[1]!);
      if (end < 0) continue;
      const title = rest.slice(0, end);
      const notes = rest.slice(end + marker[1]!.length);
      return GENERIC[to].summary(title) + notes;
    }
  }
  return undefined;
}


function mapTemplate(text: string, from: (title: string) => string, to: (title: string) => string): string | undefined {
  const parts = from("\u0000").split("\u0000");
  if (parts.length === 1) return from("") === text ? to("") : undefined;
  if (parts.length !== 2 || !text.startsWith(parts[0]!) || !text.endsWith(parts[1]!)) return undefined;
  if (text.length < parts[0]!.length + parts[1]!.length) return undefined;
  return to(text.slice(parts[0]!.length, text.length - parts[1]!.length));
}

function demoLang(language: string): Lang {
  return language.toLowerCase().startsWith("bg") ? "bg" : "en";
}

function findTemplate(text: string): Template | undefined {
  const haystack = text.toLowerCase();
  return TEMPLATES.find((t) => t.keywords.some((k) => haystack.includes(k)));
}

function distributeImages(stepCount: number, imageCount: number): Array<number | null> {
  return Array.from({ length: stepCount }, (_, i) => {
    if (imageCount === 0) return null;
    if (imageCount >= stepCount) return Math.min(imageCount - 1, Math.round((i * (imageCount - 1)) / Math.max(1, stepCount - 1)));
    return i < imageCount ? i : null;
  });
}

export class DemoAiProvider implements SopAiProvider {
  readonly mode = "demo" as const;

  async generateSop(request: GenerateSopRequest, stepImageUrls: string[]): Promise<GeneratedSop> {
    const lang = demoLang(request.language);
    const hint = [request.title, request.notes].filter(Boolean).join(" ");
    const template = findTemplate(hint);
    let generated: Omit<GeneratedSop, "steps"> & { steps: Array<Omit<GeneratedStep, "timestampSec" | "imageIndex">> };

    if (template) {
      generated = {
        title: request.title?.trim() || template.title[lang],
        summary: template.summary[lang],
        folder: request.folder?.trim() || template.folder[lang],
        estimatedMinutes: template.estimatedMinutes,
        toolsRequired: template.tools[lang],
        safetyWarnings: template.warnings[lang],
        steps: template.steps.map((s, idx) => ({
          title: s.title[lang],
          instruction: s.instruction[lang],
          isSafetyCritical: Boolean(s.warning),
          warningText: s.warning ? s.warning[lang] : null,
          whereToTap: lang === "bg" ? "Основната зона за стъпка " + (idx + 1) : "Primary control for step " + (idx + 1),
          whenToTap: idx === 0
            ? (lang === "bg" ? "В началото на процеса" : "At the start of the procedure")
            : (lang === "bg" ? "Веднага след стъпка " + idx : "Right after step " + idx),
          whatToSay: null,
        })),
      };
    } else {
      const copy = GENERIC[lang];
      const title = request.title?.trim() || request.notes?.trim().split(/[.\n]/)[0]?.slice(0, 80) || copy.defaultTitle;
      generated = {
        title,
        summary: copy.summary(title) + (request.notes?.trim() ? " " + request.notes.trim() : ""),
        folder: request.folder?.trim() || copy.folder[request.captureMode],
        estimatedMinutes: request.captureMode === "screen" ? 4 : 7,
        toolsRequired: copy.tools[request.captureMode],
        safetyWarnings: copy.warnings,
        steps: copy.steps.map((s, idx) => ({
          title: s.title,
          instruction: s.instruction(title),
          isSafetyCritical: Boolean(s.warning),
          warningText: s.warning ?? null,
          whereToTap: lang === "bg" ? "Бутонът / зоната за стъпка " + (idx + 1) : "Button / area for step " + (idx + 1),
          whenToTap: idx === 0
            ? (lang === "bg" ? "Преди да започнеш" : "Before starting")
            : (lang === "bg" ? "Щом приключиш стъпка " + idx : "Once step " + idx + " is complete"),
          whatToSay: null,
        })),
      };
    }

    const images = distributeImages(generated.steps.length, stepImageUrls.length);
    const interval = request.captureMode === "screen" ? 9 : 14;
    return {
      ...generated,
      steps: generated.steps.map((s, i) => ({ ...s, timestampSec: 3 + i * interval, imageIndex: images[i] ?? null })),
    };
  }

  async translateSop(content: TranslatableContent, sourceLanguage: string, targetLanguage: string): Promise<TranslatableContent> {
    const target = demoLang(targetLanguage);
    const source = demoLang(sourceLanguage);
    const folderMap = target === "en" ? BG_TO_EN : EN_TO_BG;
    const lookup = (text: string): string | undefined => {
      for (const t of TEMPLATES) {
        if (t.title[source] === text) return t.title[target];
        if (t.summary[source] === text) return t.summary[target];
        for (const s of t.steps) {
          if (s.title[source] === text) return s.title[target];
          if (s.instruction[source] === text) return s.instruction[target];
          if (s.warning?.[source] === text) return s.warning[target];
        }
        const ti = t.tools[source].indexOf(text);
        if (ti >= 0) return t.tools[target][ti];
        const wi = t.warnings[source].indexOf(text);
        if (wi >= 0) return t.warnings[target][wi];
      }
      for (const lang of ["bg", "en"] as const) {
        const g = GENERIC[lang];
        const other = GENERIC[lang === "bg" ? "en" : "bg"];
        if (lang !== source) continue;
        const wi = g.warnings.indexOf(text);
        if (wi >= 0) return other.warnings[wi];
        for (const mode of ["camera", "screen", "voice_photos"] as const) {
          const ti = g.tools[mode].indexOf(text);
          if (ti >= 0) return other.tools[mode][ti];
        }
        for (let i = 0; i < g.steps.length; i++) {
          const gs = g.steps[i]!;
          const os = other.steps[i]!;
          if (gs.title === text) return os.title;
          if (gs.warning === text) return os.warning;
          const mapped = mapTemplate(text, gs.instruction, os.instruction);
          if (mapped !== undefined) return mapped;
        }
      }
      return genericSummary(text);
    };
    const tr = (text: string): string => lookup(text) ?? text;
    return {
      title: tr(content.title),
      summary: tr(content.summary),
      folder: folderMap[content.folder] ?? tr(content.folder),
      toolsRequired: content.toolsRequired.map(tr),
      safetyWarnings: content.safetyWarnings.map(tr),
      steps: content.steps.map((s) => ({
        title: tr(s.title),
        instruction: tr(s.instruction),
        warningText: s.warningText === null ? null : tr(s.warningText),
        whereToTap: s.whereToTap ? tr(s.whereToTap) : null,
        whenToTap: s.whenToTap ? tr(s.whenToTap) : null,
        whatToSay: s.whatToSay ? tr(s.whatToSay) : null,
      })),
    };
  }
}
