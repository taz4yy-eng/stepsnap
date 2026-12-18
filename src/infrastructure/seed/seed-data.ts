import type { CaptureMode, SopStep } from "../../domain/sop.js";

export interface SeedSop {
  title: string;
  summary: string;
  folder: string;
  captureMode: CaptureMode;
  language: string;
  estimatedMinutes: number;
  toolsRequired: string[];
  safetyWarnings: string[];
  steps: Array<Omit<SopStep, "id" | "order" | "imageUrl"> & { image: string }>;
}

export const SEED_SOPS: SeedSop[] = [
  {
    title: "Сутрешно пускане на професионална еспресо машина",
    summary: "Подготовка на еспресо машината за първите поръчки: проверка, загряване, промиване и контролно еспресо.",
    folder: "Бар и кухня",
    captureMode: "camera",
    language: "bg",
    estimatedMinutes: 12,
    toolsRequired: ["Сляпа цедка", "Четка за група", "Препарат за кафе машини", "Кана за мляко", "Чиста микрофибърна кърпа"],
    safetyWarnings: [
      "Групата и парната дюза достигат над 90 °C — не ги докосвай с голи ръце.",
      "Използвай само препарат, одобрен за еспресо машини.",
    ],
    steps: [
      { title: "Провери водата и захранването", instruction: "Увери се, че машината е свързана към водата или резервоарът е пълен поне до половината. Провери дали щепселът е включен и няма теч под машината.", timestampSec: 3, isSafetyCritical: false, warningText: null, image: "espresso-1.png" },
      { title: "Включи машината и я остави да загрее", instruction: "Натисни бутона за захранване. Изчакай 15–20 минути, докато манометърът на котела покаже 1–1,2 bar и лампата за готовност спре да мига.", timestampSec: 17, isSafetyCritical: false, warningText: null, image: "espresso-2.png" },
      { title: "Промий групите", instruction: "Пусни водата през всяка група за 5 секунди без ръкохватка. Така се измиват остатъци от кафе и групата се темперира.", timestampSec: 31, isSafetyCritical: false, warningText: null, image: "espresso-3.png" },
      { title: "Направи обратно промиване", instruction: "Постави сляпата цедка с 2 г препарат в ръкохватката, закрепи я и пусни помпата 5 пъти по 10 секунди. След това изплакни 5 пъти само с вода.", timestampSec: 45, isSafetyCritical: true, warningText: "Гореща вода под налягане — дръж ръкохватката здраво заключена.", image: "espresso-4.png" },
      { title: "Смели и подготви дозата", instruction: "Смели 18 г кафе директно в сухата ръкохватка. Разпредели равномерно и темперирай с натиск около 15 кг.", timestampSec: 59, isSafetyCritical: false, warningText: null, image: "espresso-5.png" },
      { title: "Направи контролно еспресо", instruction: "Закрепи ръкохватката и стартирай екстракцията. Целта е 36 г в чашата за 25–30 секунди. Ако е по-бързо, смели по-ситно; ако е по-бавно — по-едро.", timestampSec: 73, isSafetyCritical: false, warningText: null, image: "espresso-6.png" },
      { title: "Провери парата и почисти дюзата", instruction: "Отвори парния кран за 2 секунди, за да излезе кондензът. След пробно разпенване на мляко избърши дюзата с влажна кърпа и я продухай отново.", timestampSec: 87, isSafetyCritical: true, warningText: "Парата причинява изгаряния — насочи дюзата към тавичката.", image: "espresso-7.png" },
    ],
  },
  {
    title: "Опаковане и етикетиране на куриерска пратка",
    summary: "Стандартен процес за опаковане на поръчка: проверка на артикулите, защита, запечатване, етикет и предаване на куриера.",
    folder: "Склад и логистика",
    captureMode: "voice_photos",
    language: "bg",
    estimatedMinutes: 6,
    toolsRequired: ["Кашон с подходящ размер", "Опаковъчно тиксо", "Въздушно фолио или хартия", "Скенер за баркод", "Принтер за етикети"],
    safetyWarnings: [
      "Режи с макетния нож винаги в посока обратна на тялото.",
      "Чупливи артикули се опаковат двойно и се маркират „Чупливо“.",
    ],
    steps: [
      { title: "Сканирай поръчката", instruction: "Сканирай баркода на поръчката в системата и сравни списъка с артикулите на масата. Провери количество, размер и цвят.", timestampSec: 2, isSafetyCritical: false, warningText: null, image: "parcel-1.png" },
      { title: "Избери подходящ кашон", instruction: "Избери кашон, в който артикулите се събират с 2–3 см място за пълнеж от всяка страна. Сгъни дъното и го залепи с тиксо на кръст.", timestampSec: 16, isSafetyCritical: false, warningText: null, image: "parcel-2.png" },
      { title: "Защити съдържанието", instruction: "Увий чупливите артикули с два слоя въздушно фолио. Постави пълнеж на дъното, подреди артикулите и запълни празните места отгоре.", timestampSec: 30, isSafetyCritical: false, warningText: null, image: "parcel-3.png" },
      { title: "Постави товарителницата вътре", instruction: "Сгъни товарителницата и я постави в прозрачен джоб или най-отгоре, така че клиентът да я види веднага при отваряне.", timestampSec: 44, isSafetyCritical: false, warningText: null, image: "parcel-4.png" },
      { title: "Запечатай кашона", instruction: "Затвори капаците и залепи централния шев с една лента тиксо, която продължава поне 5 см по страните. Подсили ръбовете при тежки пратки.", timestampSec: 58, isSafetyCritical: false, warningText: null, image: "parcel-5.png" },
      { title: "Залепи етикета за доставка", instruction: "Отпечатай етикета и го залепи на най-голямата равна страна, без да покриваш шевове. Баркодът трябва да е гладък и четим.", timestampSec: 72, isSafetyCritical: true, warningText: "Провери дали името и адресът на етикета съвпадат с поръчката.", image: "parcel-6.png" },
      { title: "Предай пратката в зоната за куриер", instruction: "Сканирай етикета за изпращане и постави пратката в зоната на съответния куриер, подредена с етикета нагоре.", timestampSec: 86, isSafetyCritical: false, warningText: null, image: "parcel-7.png" },
    ],
  },
];
