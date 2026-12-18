import type { AiGuideView } from "../../domain/ai-guide.js";
import type { SopSummary } from "../../domain/sop.js";
import { escapeHtml } from "./viewer.js";

export type SiteLang = "en" | "bg";

export function siteLang(value: unknown): SiteLang {
  return value === "bg" ? "bg" : "en";
}

const FONTS =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">';

export const SITE_CSP =
  "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'";

const BASE_CSS = [
  ":root{--paper:#F7F5F0;--surface:#FFFFFF;--border:#E4E2DC;--ink:#18181B;--muted:#52525B;--accent:#D94E1F;--accent-press:#B83E15;--success:#15803D;--warn:#B45309;--warn-bg:#FEF3C7;--sans:'Plus Jakarta Sans',sans-serif;--mono:'JetBrains Mono',ui-monospace,monospace}",
  "*,*::before,*::after{box-sizing:border-box}",
  "html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}",
  "body{margin:0;background-color:var(--paper);color:var(--ink);font:400 16px/1.55 var(--sans);background-image:linear-gradient(rgba(228,226,220,.55) 1px,transparent 1px);background-size:100% 32px}",
  ":focus-visible{outline:3px solid var(--accent);outline-offset:2px;border-radius:4px}",
  ".skip{position:absolute;left:-999px;top:8px;background:var(--ink);color:#fff;padding:8px 12px}",
  ".skip:focus{left:8px;z-index:10}",
  "a{color:var(--accent-press)}",
  ".wrap{max-width:1080px;margin:0 auto;padding:0 16px}",
  ".topbar{position:sticky;top:0;z-index:5;background:var(--paper);border-bottom:1px solid var(--border)}",
  ".topbar-in{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;padding-bottom:12px}",
  ".brand{display:flex;align-items:center;gap:8px;font-weight:800;letter-spacing:-.01em;text-decoration:none;color:var(--ink)}",
  ".brand-mark{width:26px;height:26px;border-radius:5px;background:var(--ink);color:#fff;font:700 11px/26px var(--mono);text-align:center}",
  ".nav{display:flex;align-items:center;gap:16px}",
  ".nav a{color:var(--ink);text-decoration:none;font-weight:600;font-size:14px;min-height:40px;display:inline-flex;align-items:center}",
  ".nav a:hover{text-decoration:underline;text-underline-offset:4px}",
  ".lang{display:inline-flex;border:1px solid var(--ink);border-radius:6px;overflow:hidden;background:var(--surface)}",
  ".lang a{font:700 12px/1 var(--mono);padding:0 10px;min-height:36px;color:var(--ink)}",
  ".lang a[aria-current='true']{background:var(--ink);color:#fff;text-decoration:none}",
  ".lang a+a{border-left:1px solid var(--ink)}",
  ".btn{appearance:none;border:1px solid var(--ink);background:var(--surface);color:var(--ink);font:600 15px/1 var(--sans);padding:12px 16px;border-radius:6px;min-height:44px;display:inline-flex;align-items:center;gap:8px;text-decoration:none;transition:transform 160ms ease-out,background-color 160ms ease-out}",
  ".btn:hover{background:#EFECE5}",
  ".btn:active{transform:translateY(1px)}",
  ".btn-primary{background:var(--accent);border-color:var(--accent);color:#fff}",
  ".btn-primary:hover{background:var(--accent-press)}",
  ".eyebrow{font:700 12px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin:0 0 12px}",
  "h1{font-size:clamp(32px,6vw,56px);line-height:1.05;letter-spacing:-.03em;margin:0 0 16px;font-weight:800}",
  "h2{font-size:clamp(24px,4vw,34px);line-height:1.15;letter-spacing:-.02em;margin:0 0 12px;font-weight:800}",
  ".lead{color:var(--muted);font-size:18px;margin:0 0 24px;max-width:56ch}",
  "section{padding:56px 0;border-top:1px solid var(--border)}",
  ".site-footer{border-top:1px solid var(--border);padding:24px 0 32px;font:500 12px/1.6 var(--mono);color:var(--muted)}",
  ".site-footer .wrap{display:flex;flex-wrap:wrap;gap:8px 20px;justify-content:space-between}",
  ".site-footer a{color:var(--muted)}",
  "@media (max-width:560px){.nav .hide-sm{display:none}}",
  "@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}",
].join("");

interface ShellInput {
  lang: SiteLang;
  title: string;
  description: string;
  path: string;
  body: string;
  css: string;
  supportEmail: string;
}

function langSwitch(lang: SiteLang, path: string): string {
  const link = (code: SiteLang, label: string) =>
    '<a href="' + path + (code === "bg" ? "?lang=bg" : "") + '" lang="' + code + '" hreflang="' + code + '"' + (lang === code ? ' aria-current="true"' : "") + ">" + label + "</a>";
  return '<div class="lang" role="group" aria-label="Language / Език">' + link("en", "EN") + link("bg", "BG") + "</div>";
}

export function renderShell(input: ShellInput): string {
  const e = escapeHtml;
  const bg = input.lang === "bg";
  const q = bg ? "?lang=bg" : "";
  return (
    '<!doctype html><html lang="' + input.lang + '"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
    '<meta name="theme-color" content="#F7F5F0"><meta name="description" content="' + e(input.description) + '">' +
    "<title>" + e(input.title) + "</title>" + FONTS +
    "<style>" + BASE_CSS + input.css + "</style></head><body>" +
    '<a class="skip" href="#main">' + (bg ? "Към съдържанието" : "Skip to content") + "</a>" +
    '<header class="topbar"><div class="wrap topbar-in">' +
    '<a class="brand" href="/' + q + '"><span class="brand-mark" aria-hidden="true">SS</span><span>StepSnap</span></a>' +
    '<nav class="nav" aria-label="' + (bg ? "Основна навигация" : "Main") + '">' +
    '<a class="hide-sm" href="/' + q + '#learn-ai">' + (bg ? "Научи AI" : "Learn AI") + "</a>" +
    '<a class="hide-sm" href="/' + q + '#demos">' + (bg ? "Демо" : "Live demos") + "</a>" +
    '<a class="hide-sm" href="/' + q + '#pricing">' + (bg ? "Цени" : "Pricing") + "</a>" +
    langSwitch(input.lang, input.path) +
    "</nav></div></header>" +
    '<main id="main">' + input.body + "</main>" +
    '<footer class="site-footer"><div class="wrap"><span>StepSnap · ' + new Date().getFullYear() + "</span>" +
    '<span><a href="/privacy' + q + '">' + (bg ? "Поверителност" : "Privacy") + '</a> · <a href="/terms' + q + '">' + (bg ? "Условия" : "Terms") + '</a> · <a href="mailto:' + e(input.supportEmail) + '">' + e(input.supportEmail) + "</a></span>" +
    "</div></footer></body></html>"
  );
}

const LANDING_CSS = [
  ".hero{padding:48px 0 56px;border-top:0}",
  ".hero-grid{display:grid;gap:40px;align-items:center}",
  ".hero-actions{display:flex;flex-wrap:wrap;gap:12px;align-items:center}",
  ".hero-note{font:500 12px/1.5 var(--mono);color:var(--muted);margin:16px 0 0}",
  ".preview{position:relative;display:grid;gap:12px}",
  ".card{background:var(--surface);border:1px solid var(--border);border-radius:8px;box-shadow:4px 4px 0 var(--border);overflow:hidden}",
  ".card-row{display:grid;grid-template-columns:52px 1fr;gap:12px;padding:14px 16px 14px 12px;align-items:start}",
  ".card-row+.card-row{border-top:1px solid var(--border)}",
  ".no{font:700 22px/1 var(--mono);letter-spacing:-.04em}",
  ".card h3{margin:0 0 4px;font-size:16px;line-height:1.3}",
  ".card p{margin:0;color:var(--muted);font-size:14.5px}",
  ".card .warn{display:inline-block;margin-top:8px;background:var(--warn-bg);color:#7C3A06;border-radius:6px;padding:6px 10px;font-size:13.5px}",
  ".card .warn strong{color:var(--warn)}",
  ".tick{display:inline-flex;align-items:center;gap:8px;margin-top:8px;font:700 12px/1 var(--mono);color:var(--success)}",
  ".tick i{width:20px;height:20px;border-radius:4px;background:var(--success);display:grid;place-items:center}",
  ".tick svg{width:12px;height:12px;stroke:#fff;stroke-width:3;fill:none}",
  ".sticker-mini{justify-self:end;display:grid;grid-template-columns:64px 1fr;gap:12px;align-items:center;background:var(--surface);border:2px dashed var(--muted);border-radius:10px;padding:10px 14px;max-width:320px}",
  ".sticker-mini svg{width:64px;height:64px}",
  ".sticker-mini b{display:block;font:700 11px/1 var(--mono);letter-spacing:.14em;color:var(--accent);margin-bottom:6px}",
  ".sticker-mini span{font-size:13.5px;color:var(--muted)}",
  ".steps-grid{list-style:none;margin:28px 0 0;padding:0;display:grid;gap:16px}",
  ".how{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:20px;border-top:4px solid var(--ink)}",
  ".how .no{color:var(--accent);display:block;margin-bottom:12px}",
  ".how h3{margin:0 0 6px;font-size:19px}",
  ".how p{margin:0;color:var(--muted)}",
  ".demos{list-style:none;margin:28px 0 0;padding:0;display:grid;gap:16px}",
  ".demo{display:grid;grid-template-columns:56px 1fr;background:var(--surface);border:1px solid var(--border);border-radius:8px;box-shadow:3px 3px 0 var(--border);color:var(--ink);text-decoration:none;overflow:hidden;transition:transform 160ms ease-out,box-shadow 160ms ease-out}",
  ".demo:hover{transform:translate(-1px,-1px);box-shadow:5px 5px 0 var(--border)}",
  ".demo .no{background:var(--ink);color:#fff;display:grid;place-items:center;font-size:20px}",
  ".demo-body{padding:16px}",
  ".demo h3{margin:0 0 6px;font-size:18px;line-height:1.3}",
  ".demo p{margin:0 0 10px;color:var(--muted);font-size:15px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
  ".demo-meta{font:500 12px/1.4 var(--mono);color:var(--muted)}",
  ".demo-meta b{color:var(--accent-press)}",
  ".uses{list-style:none;margin:24px 0 0;padding:0;display:grid;gap:0;border-top:1px solid var(--border)}",
  ".uses li{display:grid;grid-template-columns:1fr;gap:4px;padding:16px 0;border-bottom:1px solid var(--border)}",
  ".uses b{font-size:17px}",
  ".uses span{color:var(--muted)}",
  ".plans{display:grid;gap:16px;margin-top:28px;align-items:stretch}",
  ".plan{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:24px;display:flex;flex-direction:column;gap:12px}",
  ".plan.featured{border:2px solid var(--accent);box-shadow:4px 4px 0 #F0CDBF}",
  ".plan-name{font:700 12px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}",
  ".plan.featured .plan-name{color:var(--accent)}",
  ".price{font:800 36px/1 var(--sans);letter-spacing:-.02em}",
  ".price small{font:500 14px/1 var(--mono);color:var(--muted);letter-spacing:0}",
  ".plan ul{list-style:none;margin:4px 0 0;padding:0;display:grid;gap:8px}",
  ".plan li{display:flex;gap:10px;align-items:flex-start}",
  ".plan li::before{content:'';flex:none;width:8px;height:8px;margin-top:8px;background:var(--ink);border-radius:1px}",
  ".plan .for{color:var(--muted);margin:0}",
  ".billing-note{margin:20px 0 0;font-size:14px;color:var(--muted)}",
  ".faq{margin-top:24px;display:grid;gap:0;border-top:1px solid var(--border)}",
  ".faq details{border-bottom:1px solid var(--border);padding:14px 0}",
  ".faq summary{cursor:pointer;font-weight:700;font-size:17px;min-height:32px}",
  ".faq p{margin:10px 0 0;color:var(--muted);max-width:70ch}",
  ".cta-band{background:var(--ink);color:#fff;border-top:3px solid var(--accent);padding:40px 0}",
  ".cta-band h2{margin-bottom:8px}",
  ".cta-band p{color:#D4D4D8;margin:0 0 20px;max-width:56ch}",
  ".learn{background:#FBE9E1}",
  ".guides{list-style:none;margin:28px 0 0;padding:0;display:grid;gap:16px}",
  ".guide{display:grid;grid-template-columns:64px 1fr;background:var(--surface);border:2px solid var(--ink);border-radius:10px;box-shadow:4px 4px 0 var(--ink);color:var(--ink);text-decoration:none;overflow:hidden;transition:transform 160ms ease-out,box-shadow 160ms ease-out}",
  ".guide:hover{transform:translate(-1px,-1px);box-shadow:6px 6px 0 var(--ink)}",
  ".guide-icon{background:var(--accent);color:#fff;display:grid;place-items:center}",
  ".guide-icon svg{width:32px;height:32px;stroke:#fff;stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}",
  ".guide-body{padding:16px 18px}",
  ".guide-cat{font:700 12px/1 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--accent-press)}",
  ".guide h3{margin:8px 0 6px;font-size:20px;line-height:1.25}",
  ".guide p{margin:0 0 10px;color:var(--muted);font-size:16px}",
  ".guide-meta{font:500 13px/1.4 var(--mono);color:var(--muted)}",
  ".guide-meta b{color:var(--accent-press)}",
  ".learn-points{list-style:none;margin:20px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px 20px;font-weight:600}",
  ".learn-points li::before{content:'✓ ';color:var(--success);font-weight:800}",
  "@media (min-width:720px){.guides{grid-template-columns:1fr 1fr}}",
  "@media (min-width:720px){.hero{padding-top:72px}.hero-grid{grid-template-columns:1.1fr .9fr;gap:56px}.steps-grid{grid-template-columns:repeat(3,1fr)}.demos{grid-template-columns:1fr 1fr}.plans{grid-template-columns:repeat(3,1fr)}.uses li{grid-template-columns:260px 1fr;gap:24px}}",
].join("");

const QR_SVG =
  '<svg viewBox="0 0 29 29" aria-hidden="true" shape-rendering="crispEdges"><rect width="29" height="29" fill="#fff"/>' +
  '<path fill="#18181B" d="M1 1h7v7H1zm2 2v3h3V3zM21 1h7v7h-7zm2 2v3h3V3zM1 21h7v7H1zm2 2v3h3v-3zM10 1h2v2h-2zM14 1h3v1h-3zM18 2h1v3h-1zM11 4h3v2h-3zM15 3h2v3h-2zM10 7h2v2h-2zM13 7h4v1h-4zM1 10h2v2H1zM4 11h3v1H4zM8 10h2v3H8zM11 10h1v1h-1zM13 10h3v2h-3zM17 10h2v1h-2zM20 10h3v2h-3zM24 10h1v3h-1zM26 10h2v1h-2zM2 13h3v1H2zM6 13h1v3H6zM9 14h2v1H9zM12 13h2v2h-2zM15 13h1v3h-1zM17 13h3v1h-3zM21 13h2v2h-2zM24 14h3v1h-3zM1 16h1v2H1zM3 15h2v3H3zM8 16h3v1H8zM12 16h1v2h-1zM14 17h3v1h-3zM18 15h1v3h-1zM20 16h2v1h-2zM23 16h1v2h-1zM25 15h3v2h-3zM10 19h2v2h-2zM13 19h3v1h-3zM17 19h2v2h-2zM20 19h3v1h-3zM24 19h2v3h-2zM27 19h1v1h-1zM10 22h1v3h-1zM12 21h3v2h-3zM16 22h2v1h-2zM19 21h1v3h-1zM21 22h2v2h-2zM26 22h2v1h-2zM11 25h3v2h-3zM15 24h1v3h-1zM17 25h3v1h-3zM21 25h2v2h-2zM24 26h4v1h-4zM10 27h2v1h-2z"/></svg>';

const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

const GUIDE_ICONS: Record<AiGuideView["category"], string> = {
  voice: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  photo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  writing: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
  safety: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M12 8v5M12 16v.5"/></svg>',
  custom: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v12H9l-4 4z"/></svg>',
};

const LEARN = {
  en: {
    eyebrow: "New · Learn AI",
    h: "Learn AI step by step, even if you have never used it",
    lead: "Simple lessons for beginners and older adults. Each lesson shows one step at a time in large letters, reads itself aloud, gives the exact phrase to say or type, and lets you try it with a built-in AI practice box.",
    points: ["Simple mode: one big step per screen", "Listen aloud", "Try it now with AI", "Share by link with family"],
    open: "Start lesson →",
    min: "min",
    steps: "steps",
    cats: { voice: "Voice", photo: "Photo", writing: "Writing", safety: "Safety", custom: "Lesson" },
  },
  bg: {
    eyebrow: "Ново · Научи AI",
    h: "Научи се да ползваш AI стъпка по стъпка, дори никога да не си го пробвал",
    lead: "Лесни уроци за начинаещи и по-възрастни хора. Всеки урок показва по една стъпка с големи букви, чете се на глас, дава точната фраза, която да кажеш или напишеш, и ти позволява да я пробваш с вградена AI тренировка.",
    points: ["Лесен режим: една голяма стъпка на екран", "Чуй на глас", "Пробвай сега с AI", "Сподели с линк на близък"],
    open: "Започни урока →",
    min: "мин",
    steps: "стъпки",
    cats: { voice: "Глас", photo: "Снимка", writing: "Писане", safety: "Безопасност", custom: "Урок" },
  },
} as const;

const T = {
  en: {
    title: "StepSnap · Record a task once, get a step-by-step SOP with a QR sticker",
    description: "Record a 2-minute process on Android and get a structured step-by-step guide, interactive checklist, PDF and printable QR sticker.",
    eyebrow: "SOP recorder for Android",
    h1: "Show the task once. Every new hire gets the steps.",
    lead: "Record a 2-minute process on your Android phone while you explain it out loud. StepSnap turns it into a structured guide with numbered step cards, an interactive checklist, a printable PDF and a QR sticker you stick next to the workstation.",
    cta: "Open a live demo SOP",
    cta2: "See pricing",
    note: "No sign-up needed to try the demos · Works for shop-floor, kitchen, warehouse and office tasks",
    p1t: "Check water and power",
    p1d: "Make sure the tank is at least half full and the machine is plugged in.",
    p2t: "Backflush the group heads",
    p2d: "Lock in the blind filter with 2 g of detergent and run the pump 5 × 10 seconds.",
    p2w: "Hot water under pressure — keep the portafilter locked.",
    p3t: "Pull a test shot",
    done: "DONE",
    sticker: "QR STICKER",
    stickerText: "Scan to open this guide at the machine.",
    howEyebrow: "How it works",
    howH: "From recording to posted sticker in three steps",
    how: [
      ["Record", "Film the task with the camera and your voice, record the phone screen, or talk and snap quick photos in noisy places."],
      ["Get the SOP", "AI removes filler, picks a clear frame for each step, and writes the steps, required tools, safety warnings and a checklist."],
      ["Share and run", "Send a link, print the PDF, or stick the QR code where the job happens. Staff open it on any phone and tick off each step."],
    ],
    demoEyebrow: "Live demos",
    demoH: "Try a real guide right now",
    demoLead: "These are real SOPs served by this StepSnap server. Tick the steps, switch on run mode, and open the QR sticker.",
    demoOpen: "Open guide →",
    stepsWord: "steps",
    minWord: "min",
    demoEmpty: "No guides on this server yet. Create one from the StepSnap app and it will appear here.",
    useEyebrow: "Who it is for",
    useH: "Built for the people who train others by showing",
    uses: [
      ["Cafés and restaurants", "Opening, closing and machine cleaning routines that every shift follows the same way."],
      ["Warehouses and logistics", "Packing, receiving and returns steps, with a QR code on the packing bench."],
      ["Workshops and maintenance", "Machine set-up and safety checks, including caution notes on risky steps."],
      ["Offices and back office", "Screen-recorded steps for accounting, ERP and ordering software, translated for staff in 20+ languages."],
    ],
    priceEyebrow: "Pricing",
    priceH: "Start free. Pay when your team relies on it.",
    plans: [
      { name: "Free", price: "$0", per: "", for: "To try it on your own processes.", items: ["Up to 5 SOPs", "All 3 recording modes", "Interactive checklist", "Share link"] },
      { name: "Pro", price: "$14", per: "/mo", for: "For owners and managers documenting a whole operation. $99/yr billed yearly.", items: ["Unlimited SOPs", "PDF export and printable QR stickers", "Translation into 20+ languages", "Your own branding"] },
      { name: "Team", price: "$39", per: "/mo", for: "For teams that need to know the steps were followed.", items: ["Everything in Pro", "Shared SOP library for the team", "Checklist completion tracking"] },
    ],
    featured: "Most useful",
    billing: "Subscriptions are billed through Google Play and can be cancelled anytime in the Play Store.",
    faqEyebrow: "Questions",
    faqH: "Before you record",
    faq: [
      ["Does it work without internet?", "You can record and read saved guides offline. AI processing and syncing need a connection and finish when you are back online."],
      ["Can staff open a guide without installing the app?", "Yes. The QR code and share link open the guide in any phone browser, with the checklist included."],
      ["Which languages are supported?", "Record in your own language. Guides can be translated into 20+ languages for mixed teams."],
    ],
    bandH: "Your next new hire can learn the job without shadowing you.",
    bandP: "Open a demo guide to see exactly what your recordings turn into.",
  },
  bg: {
    title: "StepSnap · Запиши задачата веднъж и получи ръководство стъпка по стъпка с QR стикер",
    description: "Запиши 2-минутен процес с Android телефона и получи структурирано ръководство, интерактивен чеклист, PDF и QR стикер за печат.",
    eyebrow: "Запис на SOP за Android",
    h1: "Покажи задачата веднъж. Всеки нов човек получава стъпките.",
    lead: "Запиши 2-минутен процес с Android телефона, докато го обясняваш на глас. StepSnap го превръща в структурирано ръководство с номерирани стъпки-карти, интерактивен чеклист, PDF за печат и QR стикер, който залепваш до работното място.",
    cta: "Отвори демо ръководство",
    cta2: "Виж цените",
    note: "Без регистрация за демотата · За цех, кухня, склад и офис",
    p1t: "Провери водата и захранването",
    p1d: "Увери се, че резервоарът е поне наполовина пълен и машината е включена.",
    p2t: "Направи обратно промиване",
    p2d: "Заключи сляпата цедка с 2 г препарат и пусни помпата 5 пъти по 10 секунди.",
    p2w: "Гореща вода под налягане — дръж ръкохватката заключена.",
    p3t: "Направи пробно еспресо",
    done: "ГОТОВО",
    sticker: "QR СТИКЕР",
    stickerText: "Сканирай, за да отвориш ръководството до машината.",
    howEyebrow: "Как работи",
    howH: "От запис до залепен стикер в три стъпки",
    how: [
      ["Запиши", "Снимай задачата с камерата и гласа си, запиши екрана на телефона или говори и прави бързи снимки на шумни места."],
      ["Получи ръководството", "AI маха паузите, избира ясен кадър за всяка стъпка и написва стъпките, нужните инструменти, предупрежденията и чеклист."],
      ["Сподели и изпълни", "Прати линк, разпечатай PDF или залепи QR кода там, където се върши работата. Екипът го отваря на всеки телефон и отмята стъпките."],
    ],
    demoEyebrow: "Демо на живо",
    demoH: "Пробвай истинско ръководство сега",
    demoLead: "Това са реални ръководства от този StepSnap сървър. Отмятай стъпките, включи режим изпълнение и отвори QR стикера.",
    demoOpen: "Отвори ръководството →",
    stepsWord: "стъпки",
    minWord: "мин",
    demoEmpty: "На този сървър още няма ръководства. Създай едно от приложението StepSnap и то ще се появи тук.",
    useEyebrow: "За кого е",
    useH: "За хората, които обучават другите, като показват",
    uses: [
      ["Кафенета и ресторанти", "Отваряне, затваряне и почистване на машини — еднакво при всяка смяна."],
      ["Складове и логистика", "Опаковане, приемане и връщане на пратки, с QR код на масата за опаковане."],
      ["Работилници и поддръжка", "Настройка на машини и проверки за безопасност, с предупреждения при рисковите стъпки."],
      ["Офиси и администрация", "Записани от екрана стъпки за счетоводен, ERP и складов софтуер, преведени за екипа на 20+ езика."],
    ],
    priceEyebrow: "Цени",
    priceH: "Започни безплатно. Плащай, когато екипът разчита на него.",
    plans: [
      { name: "Free", price: "$0", per: "", for: "За да го пробваш върху своите процеси.", items: ["До 5 ръководства", "И трите режима на запис", "Интерактивен чеклист", "Линк за споделяне"] },
      { name: "Pro", price: "$14", per: "/мес", for: "За собственици и управители, които описват цялата работа. $99/год при годишно плащане.", items: ["Неограничени ръководства", "PDF експорт и QR стикери за печат", "Превод на 20+ езика", "Собствен брандинг"] },
      { name: "Team", price: "$39", per: "/мес", for: "За екипи, които искат да знаят, че стъпките са изпълнени.", items: ["Всичко от Pro", "Обща библиотека за екипа", "Проследяване на изпълнените чеклисти"] },
    ],
    featured: "Най-полезен",
    billing: "Абонаментите се плащат през Google Play и могат да се откажат по всяко време от Play Store.",
    faqEyebrow: "Въпроси",
    faqH: "Преди да запишеш",
    faq: [
      ["Работи ли без интернет?", "Можеш да записваш и да четеш запазени ръководства офлайн. AI обработката и синхронизацията изискват връзка и се довършват, когато си отново онлайн."],
      ["Може ли екипът да отвори ръководство без да инсталира приложението?", "Да. QR кодът и линкът отварят ръководството в браузъра на всеки телефон, заедно с чеклиста."],
      ["Кои езици се поддържат?", "Записвай на своя език. Ръководствата могат да се превеждат на 20+ езика за смесени екипи."],
    ],
    bandH: "Следващият нов служител може да научи работата, без да стои до теб.",
    bandP: "Отвори демо ръководство, за да видиш точно в какво се превръщат записите ти.",
  },
} as const;

export function renderLanding(sops: SopSummary[], lang: SiteLang, supportEmail: string, guides: AiGuideView[] = []): string {
  const t = T[lang];
  const e = escapeHtml;
  const q = lang === "bg" ? "?lang=bg" : "";
  const first = sops[0];
  const demoHref = first ? "/s/" + encodeURIComponent(first.shareToken) : "#demos";

  const demos = sops.length
    ? '<ul class="demos">' +
      sops
        .map(
          (s, i) =>
            '<li><a class="demo" href="/s/' + e(s.shareToken) + '"><span class="no" aria-hidden="true">' + String(i + 1).padStart(2, "0") + '</span><span class="demo-body">' +
            "<h3>" + e(s.title) + "</h3><p>" + e(s.summary) + "</p>" +
            '<span class="demo-meta">' + e(s.folder) + " · " + s.stepCount + " " + t.stepsWord + " · " + s.estimatedMinutes + " " + t.minWord + " · <b>" + t.demoOpen + "</b></span>" +
            "</span></a></li>",
        )
        .join("") +
      "</ul>"
    : '<p class="lead" style="margin-top:24px">' + t.demoEmpty + "</p>";

  const learn = LEARN[lang];
  const learnSection = guides.length
    ? '<section class="learn" id="learn-ai" aria-labelledby="learn-h"><div class="wrap"><p class="eyebrow">' + learn.eyebrow + '</p><h2 id="learn-h">' + learn.h + '</h2><p class="lead">' + learn.lead + "</p>" +
      '<ul class="learn-points">' + learn.points.map((p) => "<li>" + p + "</li>").join("") + "</ul>" +
      '<ul class="guides">' +
      guides
        .map(
          (g) =>
            '<li><a class="guide" href="/g/' + e(g.shareToken) + '"><span class="guide-icon">' + GUIDE_ICONS[g.category] + '</span><span class="guide-body">' +
            '<span class="guide-cat">' + learn.cats[g.category] + "</span>" +
            "<h3>" + e(g.title) + "</h3><p>" + e(g.subtitle) + "</p>" +
            '<span class="guide-meta">' + g.steps.length + " " + learn.steps + " · " + g.estimatedMinutes + " " + learn.min + " · <b>" + learn.open + "</b></span>" +
            "</span></a></li>",
        )
        .join("") +
      "</ul></div></section>"
    : "";

  const body =
    '<section class="hero"><div class="wrap hero-grid"><div>' +
    '<p class="eyebrow">' + t.eyebrow + "</p><h1>" + t.h1 + '</h1><p class="lead">' + t.lead + "</p>" +
    '<div class="hero-actions"><a class="btn btn-primary" href="' + e(demoHref) + '">' + t.cta + '</a><a class="btn" href="#pricing">' + t.cta2 + "</a></div>" +
    '<p class="hero-note">' + t.note + "</p></div>" +
    '<div class="preview" aria-hidden="true"><div class="card">' +
    '<div class="card-row"><div class="no">01</div><div><h3>' + t.p1t + "</h3><p>" + t.p1d + '</p><span class="tick"><i>' + CHECK + "</i>" + t.done + "</span></div></div>" +
    '<div class="card-row"><div class="no">02</div><div><h3>' + t.p2t + "</h3><p>" + t.p2d + '</p><span class="warn"><strong>⚠</strong> ' + t.p2w + "</span></div></div>" +
    '<div class="card-row"><div class="no">03</div><div><h3>' + t.p3t + "</h3></div></div>" +
    '</div><div class="sticker-mini">' + QR_SVG + "<div><b>" + t.sticker + "</b><span>" + t.stickerText + "</span></div></div></div>" +
    "</div></section>" +

    learnSection +

    '<section aria-labelledby="how-h"><div class="wrap"><p class="eyebrow">' + t.howEyebrow + '</p><h2 id="how-h">' + t.howH + "</h2>" +
    '<ol class="steps-grid">' +
    t.how.map((h, i) => '<li class="how"><span class="no">' + String(i + 1).padStart(2, "0") + "</span><h3>" + h[0] + "</h3><p>" + h[1] + "</p></li>").join("") +
    "</ol></div></section>" +

    '<section id="demos" aria-labelledby="demos-h"><div class="wrap"><p class="eyebrow">' + t.demoEyebrow + '</p><h2 id="demos-h">' + t.demoH + '</h2><p class="lead">' + t.demoLead + "</p>" +
    demos + "</div></section>" +

    '<section aria-labelledby="use-h"><div class="wrap"><p class="eyebrow">' + t.useEyebrow + '</p><h2 id="use-h">' + t.useH + "</h2>" +
    '<ul class="uses">' + t.uses.map((u) => "<li><b>" + u[0] + "</b><span>" + u[1] + "</span></li>").join("") + "</ul></div></section>" +

    '<section id="pricing" aria-labelledby="pricing-h"><div class="wrap"><p class="eyebrow">' + t.priceEyebrow + '</p><h2 id="pricing-h">' + t.priceH + "</h2>" +
    '<div class="plans">' +
    t.plans
      .map((p) => {
        const featured = p.name === "Pro";
        return '<div class="plan' + (featured ? " featured" : "") + '"><span class="plan-name">' + p.name + (featured ? " · " + t.featured : "") + "</span>" +
          '<div class="price">' + p.price + (p.per ? " <small>" + p.per + "</small>" : "") + '</div><p class="for">' + p.for + "</p><ul>" +
          p.items.map((x) => "<li>" + x + "</li>").join("") + "</ul></div>";
      })
      .join("") +
    '</div><p class="billing-note">' + t.billing + "</p></div></section>" +

    '<section aria-labelledby="faq-h"><div class="wrap"><p class="eyebrow">' + t.faqEyebrow + '</p><h2 id="faq-h">' + t.faqH + '</h2><div class="faq">' +
    t.faq.map((f) => "<details><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>").join("") +
    "</div></div></section>" +

    '<section class="cta-band"><div class="wrap"><h2>' + t.bandH + "</h2><p>" + t.bandP + '</p><a class="btn btn-primary" href="' + e(demoHref) + '">' + t.cta + "</a></div></section>";

  return renderShell({ lang, title: t.title, description: t.description, path: "/", body, css: LANDING_CSS, supportEmail });
}
