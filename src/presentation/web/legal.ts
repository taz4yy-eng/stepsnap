import { renderShell, type SiteLang } from "./landing.js";
import { escapeHtml } from "./viewer.js";

const LEGAL_CSS = [
  ".legal{max-width:760px;padding-top:40px;padding-bottom:64px}",
  ".legal h1{font-size:clamp(30px,5vw,42px)}",
  ".legal .updated{font:500 12px/1 var(--mono);color:var(--muted);margin:0 0 28px}",
  ".legal h2{font-size:21px;margin:32px 0 8px;letter-spacing:-.01em}",
  ".legal p,.legal li{color:var(--ink)}",
  ".legal ul{padding-left:20px;margin:8px 0 12px}",
  ".legal li+li{margin-top:6px}",
  ".legal .summary-box{background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--accent);border-radius:8px;padding:16px}",
].join("");

type Section = [heading: string, html: string];

interface LegalDoc {
  title: string;
  description: string;
  updated: string;
  sections: Section[];
}

const UPDATED = "17 December 2026";

function privacy(lang: SiteLang, rawEmail: string): LegalDoc {
  const email = escapeHtml(rawEmail);
  const mail = '<a href="mailto:' + email + '">' + email + "</a>";
  if (lang === "bg") {
    return {
      title: "Политика за поверителност · StepSnap",
      description: "Как StepSnap обработва записите, снимките и данните ти.",
      updated: "Последна актуализация: 17 декември 2026",
      sections: [
        ["Накратко", '<div class="summary-box"><p>StepSnap събира само това, което записваш или въвеждаш, за да създаде ръководствата ти. Не продаваме данни, не показваме реклами и не използваме рекламни или проследяващи SDK-та.</p></div>'],
        ["Кой отговаря", "<p>StepSnap („ние“) предоставя Android приложението StepSnap и уеб страниците за преглед на ръководства. За въпроси за поверителността пиши на " + mail + ".</p>"],
        ["Какви данни обработваме", "<ul><li><strong>Съдържание, което създаваш:</strong> видео от камерата, запис на екрана, аудио записи на гласа ти, снимки, бележки, заглавия и текстът на ръководствата, които редактираш.</li><li><strong>Изпълнение на чеклисти:</strong> кои стъпки са отметнати, продължителност и незадължително име на изпълнителя, ако го въведеш.</li><li><strong>Технически данни:</strong> стандартни сървърни логове (IP адрес, час, заявен адрес) за сигурност и работа на услугата.</li><li><strong>Покупки:</strong> абонаментите се обработват от Google Play. Не получаваме и не съхраняваме данни за платежната ти карта.</li></ul>"],
        ["Разрешения на Android", "<ul><li><strong>Камера:</strong> за заснемане на видео и снимки на процеса. Използва се само докато записваш.</li><li><strong>Микрофон / аудио:</strong> за запис на гласовите ти обяснения по време на видео или аудио запис.</li><li><strong>Запис на екрана (MediaProjection):</strong> за запис на действията на екрана на телефона, когато избереш режим „Запис на екрана“. Android показва системно потвърждение преди всеки запис и известие, докато записът тече.</li><li><strong>Снимки / медия:</strong> StepSnap пази записите в собствената си памет на приложението и не изисква достъп до цялата ти галерия.</li><li><strong>Известия:</strong> за показване на известие по време на запис на екрана.</li><li><strong>Интернет:</strong> за качване на записите за обработка и синхронизация.</li></ul><p>Можеш да отнемеш всяко разрешение по всяко време от Настройки → Приложения → StepSnap → Разрешения.</p>"],
        ["Локално и офлайн съхранение", "<p>Ръководствата и записите се пазят локално на устройството ти, за да работиш офлайн. Данните на приложението са изключени от архивиране в облака на Android. Изтриването на приложението или на данните му премахва локалните копия.</p>"],
        ["AI обработка", "<p>За да създаде ръководство, сървърът на StepSnap обработва записа: извлича кадри, транскрибира гласа и генерира стъпките. Когато е активиран, използваме Google Gemini API като обработващ доставчик; тогава съдържанието на записа се изпраща до Google за тази обработка. Не използваме твоето съдържание за обучение на собствени AI модели. Преводът на ръководства работи по същия начин.</p>"],
        ["Споделяне", "<p>Всяко ръководство има линк за споделяне. Всеки, който има линка или сканира QR стикера, може да го прегледа. Не публикувай в ръководства лични данни, пароли или поверителна информация, която не искаш да е видима за хората с линка.</p>"],
        ["С кого споделяме данни", "<p>Само с доставчици, които са ни нужни, за да работи услугата: хостинг доставчик за сървъра, Google (Gemini API за AI обработка, когато е активиран, и Google Play за плащания). Не продаваме лични данни.</p>"],
        ["Съхранение и изтриване", "<p>Пазим ръководствата, докато не ги изтриеш. Можеш да изтриеш ръководство от приложението; изтриването премахва ръководството, преводите му, записите за изпълнение и свързаните изображения от сървъра. За изтриване на всички данни, свързани с теб, пиши на " + mail + " и ще отговорим в рамките на 30 дни.</p>"],
        ["Сигурност", "<p>Преносът между приложението и сървъра използва HTTPS в продукция. Достъпът до сървъра е ограничен, а данните се пазят на постоянен диск при хостинг доставчика.</p>"],
        ["Деца", "<p>StepSnap е предназначен за бизнес употреба и не е насочен към деца под 13 години.</p>"],
        ["Промени", "<p>При съществени промени ще обновим датата на тази страница.</p>"],
        ["Контакт", "<p>" + mail + "</p>"],
      ],
    };
  }
  return {
    title: "Privacy Policy · StepSnap",
    description: "How StepSnap handles your recordings, photos and data.",
    updated: "Last updated: " + UPDATED,
    sections: [
      ["Summary", '<div class="summary-box"><p>StepSnap collects only what you record or type in order to create your guides. We do not sell data, show ads, or use advertising or tracking SDKs.</p></div>'],
      ["Who is responsible", "<p>StepSnap (&quot;we&quot;, &quot;us&quot;) provides the StepSnap Android app and the web pages used to view guides. For privacy questions, contact " + mail + ".</p>"],
      ["Data we process", "<ul><li><strong>Content you create:</strong> camera video, screen recordings, audio recordings of your voice, photos, notes, titles, and the guide text you edit.</li><li><strong>Checklist runs:</strong> which steps were ticked, duration, and an optional name of the person who completed the checklist if entered.</li><li><strong>Technical data:</strong> standard server logs (IP address, time, requested URL) used for security and operating the service.</li><li><strong>Purchases:</strong> subscriptions are processed by Google Play. We do not receive or store your payment card details.</li></ul>"],
      ["Android permissions", "<ul><li><strong>Camera:</strong> to film the process and take step photos. Used only while you record.</li><li><strong>Microphone / audio:</strong> to record your spoken explanation during video or audio recording.</li><li><strong>Screen recording (MediaProjection):</strong> to record what happens on your phone screen when you choose screen recording mode. Android shows a system confirmation before each recording and a notification while it runs.</li><li><strong>Photos / media:</strong> StepSnap stores recordings in its own app storage and does not request access to your whole photo gallery.</li><li><strong>Notifications:</strong> to show a notification while a screen recording is running.</li><li><strong>Internet:</strong> to upload recordings for processing and to sync.</li></ul><p>You can revoke any permission at any time in Settings → Apps → StepSnap → Permissions.</p>"],
      ["Local and offline storage", "<p>Guides and recordings are stored locally on your device so you can work offline. App data is excluded from Android cloud backup. Uninstalling the app or clearing its data removes the local copies.</p>"],
      ["AI processing", "<p>To create a guide, the StepSnap server processes your recording: it extracts frames, transcribes your voice and generates the steps. When enabled, we use the Google Gemini API as a processing provider; in that case the recording content is sent to Google for this processing. We do not use your content to train our own AI models. Guide translation works the same way.</p>"],
      ["Sharing", "<p>Each guide has a share link. Anyone who has the link or scans the QR sticker can view it. Do not put personal data, passwords or confidential information in guides that you do not want people with the link to see.</p>"],
      ["Who we share data with", "<p>Only with providers we need to run the service: our hosting provider for the server, and Google (Gemini API for AI processing when enabled, and Google Play for payments). We do not sell personal data.</p>"],
      ["Retention and deletion", "<p>We keep guides until you delete them. You can delete a guide from the app; deletion removes the guide, its translations, checklist runs and related images from the server. To request deletion of all data related to you, email " + mail + " and we will respond within 30 days.</p>"],
      ["Security", "<p>Traffic between the app and the server uses HTTPS in production. Server access is restricted and data is stored on a persistent disk at the hosting provider.</p>"],
      ["Children", "<p>StepSnap is intended for business use and is not directed at children under 13.</p>"],
      ["Changes", "<p>If we make material changes, we will update the date on this page.</p>"],
      ["Contact", "<p>" + mail + "</p>"],
    ],
  };
}

function terms(lang: SiteLang, rawEmail: string): LegalDoc {
  const email = escapeHtml(rawEmail);
  const mail = '<a href="mailto:' + email + '">' + email + "</a>";
  if (lang === "bg") {
    return {
      title: "Условия за ползване · StepSnap",
      description: "Условия за ползване на StepSnap, абонаменти и допустимо съдържание.",
      updated: "Последна актуализация: 17 декември 2026",
      sections: [
        ["Приемане", "<p>Като използваш приложението StepSnap или уеб страниците му, приемаш тези условия. Ако не си съгласен, не използвай услугата.</p>"],
        ["Услугата", "<p>StepSnap превръща записи на процеси в структурирани ръководства (SOP) с чеклист, PDF, QR стикер и линк за споделяне. AI генерираното съдържание може да съдържа грешки — прегледай и коригирай всяко ръководство, преди да го използваш за обучение или работа.</p>"],
        ["Безплатен план и абонаменти", "<ul><li><strong>Free:</strong> до 5 ръководства.</li><li><strong>Pro:</strong> $14 на месец или $99 на година — неограничени ръководства, PDF и QR стикери, превод на 20+ езика.</li><li><strong>Team:</strong> $39 на месец — обща библиотека и проследяване на изпълнението.</li></ul><p>Платените абонаменти се купуват и подновяват автоматично чрез Google Play Billing, освен ако не ги откажеш поне 24 часа преди края на текущия период. Управляваш или отказваш абонамента в Google Play → Плащания и абонаменти → Абонаменти. Възстановяванията на суми се уреждат съгласно правилата на Google Play. Цените може да включват местни данъци и да се различават по държави.</p>"],
        ["Твоето съдържание", "<p>Запазваш всички права върху записите и ръководствата, които създаваш. Даваш ни само ограничено разрешение да ги съхраняваме и обработваме, за да ти предоставим услугата, включително чрез AI доставчици. Отговаряш за това да имаш право да записваш хора, екрани и обекти и да спазваш правилата на работното си място.</p>"],
        ["Допустимо използване", "<p>Не използвай StepSnap за незаконно съдържание, за тайно записване на хора без необходимото съгласие или правно основание, за нарушаване на чужди права, за зловреден софтуер или за опити да нарушиш сигурността или наличността на услугата.</p>"],
        ["Безопасност", "<p>Ръководствата не заместват официални инструкции на производители, обучения по безопасност или законови изисквания. При работа с машини, химикали, храни или електричество следвай приложимите правила за безопасност.</p>"],
        ["Наличност", "<p>Стремим се услугата да работи надеждно, но може да има прекъсвания за поддръжка или по причини извън нашия контрол.</p>"],
        ["Отговорност", "<p>В максималната степен, позволена от закона, StepSnap не носи отговорност за косвени щети или загуби, произтичащи от използването на ръководства или от прекъсвания на услугата. Нищо в тези условия не ограничава права, които законът ти дава като потребител.</p>"],
        ["Прекратяване", "<p>Можеш да спреш да използваш StepSnap по всяко време. Можем да ограничим достъпа при сериозно нарушение на тези условия.</p>"],
        ["Промени", "<p>При съществени промени ще обновим датата на тази страница.</p>"],
        ["Контакт", "<p>" + mail + "</p>"],
      ],
    };
  }
  return {
    title: "Terms of Service · StepSnap",
    description: "Terms of use for StepSnap, subscriptions and acceptable content.",
    updated: "Last updated: " + UPDATED,
    sections: [
      ["Acceptance", "<p>By using the StepSnap app or its web pages, you agree to these terms. If you do not agree, do not use the service.</p>"],
      ["The service", "<p>StepSnap turns recordings of processes into structured guides (SOPs) with a checklist, PDF, QR sticker and share link. AI-generated content can contain mistakes — review and correct every guide before using it for training or work.</p>"],
      ["Free plan and subscriptions", "<ul><li><strong>Free:</strong> up to 5 guides.</li><li><strong>Pro:</strong> $14 per month or $99 per year — unlimited guides, PDF and QR stickers, translation into 20+ languages.</li><li><strong>Team:</strong> $39 per month — shared library and completion tracking.</li></ul><p>Paid subscriptions are purchased and renew automatically through Google Play Billing unless cancelled at least 24 hours before the end of the current period. Manage or cancel your subscription in Google Play → Payments &amp; subscriptions → Subscriptions. Refunds are handled under Google Play's policies. Prices may include local taxes and differ by country.</p>"],
      ["Your content", "<p>You keep all rights to the recordings and guides you create. You grant us only a limited permission to store and process them to provide the service to you, including through AI providers. You are responsible for having the right to record people, screens and premises, and for following your workplace rules.</p>"],
      ["Acceptable use", "<p>Do not use StepSnap for unlawful content, to secretly record people without the required consent or legal basis, to infringe others' rights, to distribute malware, or to attempt to compromise the security or availability of the service.</p>"],
      ["Safety", "<p>Guides do not replace official manufacturer instructions, safety training or legal requirements. When working with machinery, chemicals, food or electricity, follow the applicable safety rules.</p>"],
      ["Availability", "<p>We aim to keep the service reliable, but it may be interrupted for maintenance or for reasons outside our control.</p>"],
      ["Liability", "<p>To the maximum extent permitted by law, StepSnap is not liable for indirect damages or losses arising from the use of guides or from service interruptions. Nothing in these terms limits rights the law gives you as a consumer.</p>"],
      ["Termination", "<p>You may stop using StepSnap at any time. We may restrict access for serious breaches of these terms.</p>"],
      ["Changes", "<p>If we make material changes, we will update the date on this page.</p>"],
      ["Contact", "<p>" + mail + "</p>"],
    ],
  };
}

function renderLegal(doc: LegalDoc, lang: SiteLang, path: string, supportEmail: string): string {
  const body =
    '<div class="wrap legal"><h1>' + doc.title.split(" · ")[0] + '</h1><p class="updated">' + doc.updated + "</p>" +
    doc.sections.map((s) => "<h2>" + s[0] + "</h2>" + s[1]).join("") +
    "</div>";
  return renderShell({ lang, title: doc.title, description: doc.description, path, body, css: LEGAL_CSS, supportEmail });
}

export function renderPrivacy(lang: SiteLang, supportEmail: string): string {
  return renderLegal(privacy(lang, supportEmail), lang, "/privacy", supportEmail);
}

export function renderTerms(lang: SiteLang, supportEmail: string): string {
  return renderLegal(terms(lang, supportEmail), lang, "/terms", supportEmail);
}
