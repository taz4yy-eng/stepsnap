import type { AiGuideView } from "../../domain/ai-guide.js";
import type { SopSummary } from "../../domain/sop.js";
import { escapeHtml } from "./viewer.js";

export type SiteLang = "en" | "bg";

export function siteLang(value: unknown): SiteLang {
  return value === "bg" ? "bg" : "en";
}

const FONTS =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap">';

export const SITE_CSP =
  "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'";

const ARROW_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';

const BASE_CSS = [
  ":root{--paper:#F6F4EF;--surface:#FFFFFF;--border:rgba(20,20,19,.07);--hairline:#EAE6DE;--ink:#141413;--muted:#57534E;--body:#3F3C38;--accent:#D94E1F;--accent-press:#BE4117;--accent-soft:#FFF3EE;--radius:24px;--shadow:0 1px 2px rgba(20,20,19,.04),0 10px 30px rgba(20,20,19,.06);--sans:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;--mono:ui-monospace,SFMono-Regular,Menlo,monospace}",
  "*,*::before,*::after{box-sizing:border-box}",
  "html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}",
  "body{margin:0;background:var(--paper);color:var(--ink);font:500 16px/1.6 var(--sans);-webkit-font-smoothing:antialiased}",
  ":focus-visible{outline:2.5px solid var(--accent);outline-offset:3px;border-radius:12px}",
  ".skip{position:absolute;left:-999px;top:8px;background:var(--ink);color:#fff;padding:8px 12px;border-radius:10px}",
  ".skip:focus{left:8px;z-index:10}",
  "a{color:var(--accent-press)}",
  ".wrap{max-width:1040px;margin:0 auto;padding:0 20px}",
  ".topbar{background:var(--paper);border-bottom:1px solid var(--hairline)}",
  ".topbar-in{display:flex;align-items:center;justify-content:space-between;gap:14px;padding-top:16px;padding-bottom:16px}",
  ".brand{display:inline-flex;align-items:center;gap:9px;font-weight:800;font-size:16px;letter-spacing:-.02em;text-decoration:none;color:var(--ink)}",
  ".brand-mark{width:30px;height:30px;border-radius:9px;background:var(--ink);color:#fff;font:800 12px/30px var(--sans);text-align:center}",
  ".nav{display:flex;align-items:center;gap:18px}",
  ".nav a{color:var(--muted);text-decoration:none;font-weight:700;font-size:14.5px;min-height:40px;display:inline-flex;align-items:center}",
  ".nav a:hover{color:var(--ink)}",
  ".lang{display:inline-flex;background:rgba(20,20,19,.06);padding:3px;border-radius:999px}",
  ".lang a{font:700 12px/1 var(--sans);padding:8px 11px;border-radius:999px;color:var(--muted);text-decoration:none}",
  ".lang a[aria-current='true']{background:var(--surface);color:var(--ink);box-shadow:0 1px 2px rgba(20,20,19,.08)}",
  ".hero{padding:52px 0 40px}",
  ".eyebrow{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin:0 0 12px}",
  "h1{font-size:clamp(32px,5.5vw,52px);line-height:1.08;letter-spacing:-.03em;margin:0 0 16px;font-weight:800;max-width:18ch}",
  "h2{font-size:clamp(24px,3.8vw,32px);line-height:1.15;letter-spacing:-.025em;margin:0 0 10px;font-weight:800}",
  ".lead{color:var(--muted);font-size:18px;line-height:1.55;margin:0 0 26px;max-width:54ch}",
  ".cta-row{display:flex;flex-wrap:wrap;gap:12px}",
  ".btn{appearance:none;border:0;background:var(--surface);color:var(--ink);box-shadow:0 1px 2px rgba(20,20,19,.05),0 0 0 1px var(--border);font:700 15px/1 var(--sans);padding:15px 22px;border-radius:999px;min-height:50px;display:inline-flex;align-items:center;gap:8px;text-decoration:none;transition:transform .16s ease-out,background-color .16s ease-out}",
  ".btn:hover{background:#FCFBF8}",
  ".btn:active{transform:scale(.98)}",
  ".btn-primary{background:var(--accent);color:#fff;box-shadow:0 8px 20px rgba(217,78,31,.24)}",
  ".btn-primary:hover{background:var(--accent-press)}",
  "section{padding:48px 0;border-top:1px solid var(--hairline)}",
  ".sec-head{margin-bottom:24px}",
  ".grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}",
  ".card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);padding:22px;display:flex;flex-direction:column;gap:12px;text-decoration:none;color:var(--ink);transition:transform .18s ease-out,box-shadow .18s ease-out}",
  ".card:hover{transform:translateY(-2px);box-shadow:0 4px 10px rgba(20,20,19,.06),0 18px 38px rgba(20,20,19,.09)}",
  ".card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px}",
  ".badge{font-size:12px;font-weight:800;color:var(--accent);background:var(--accent-soft);padding:5px 11px;border-radius:999px}",
  ".dur{font-size:12.5px;font-weight:700;color:var(--muted)}",
  ".card h3{margin:0;font-size:19px;line-height:1.25;font-weight:800;letter-spacing:-.015em}",
  ".card p{margin:0;font-size:14.5px;line-height:1.5;color:var(--muted);flex:1}",
  ".card-go{display:inline-flex;align-items:center;gap:5px;font-size:14px;font-weight:800;color:var(--accent);margin-top:4px}",
  "footer{padding:36px 0 48px;border-top:1px solid var(--hairline);color:var(--muted);font-size:14px}",
  ".foot-in{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}",
  ".foot-links{display:flex;gap:16px}",
  ".foot-links a{color:var(--muted);text-decoration:none;font-weight:600}",
  ".foot-links a:hover{color:var(--ink)}",
  "@media(max-width:640px){.nav a.hide-sm{display:none}.hero{padding:36px 0 28px}section{padding:36px 0}}",
].join("");

export interface ShellInput {
  lang: SiteLang;
  path: string;
  title: string;
  description: string;
  supportEmail: string;
  css?: string;
  extraCss?: string;
  body: string;
}

export function renderShell(input: ShellInput): string {
  const isBg = input.lang === "bg";
  const qs = isBg ? "?lang=bg" : "";
  return (
    '<!doctype html><html lang="' + input.lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" + escapeHtml(input.title) + "</title>" +
    '<meta name="description" content="' + escapeHtml(input.description) + '">' +
    FONTS + "<style>" + BASE_CSS + (input.css ?? "") + (input.extraCss ?? "") + "</style></head><body>" +
    '<a class="skip" href="#main">' + (isBg ? "Към съдържанието" : "Skip to content") + "</a>" +
    '<header class="topbar"><div class="wrap topbar-in">' +
    '<a class="brand" href="/' + qs + '"><span class="brand-mark">SS</span><span>StepSnap</span></a>' +
    '<nav class="nav" aria-label="Primary">' +
    '<a class="hide-sm" href="/' + qs + '#learn-ai">' + (isBg ? "Научи AI" : "Learn AI") + "</a>" +
    '<a class="hide-sm" href="/' + qs + '#sops">' + (isBg ? "Процеси (SOP)" : "SOP Guides") + "</a>" +
    '<span class="lang" aria-label="Language">' +
    '<a href="' + input.path + '?lang=bg" aria-current="' + (isBg ? "true" : "false") + '">BG</a>' +
    '<a href="' + input.path + '" aria-current="' + (!isBg ? "true" : "false") + '">EN</a>' +
    "</span></nav></div></header>" +
    '<main id="main">' + input.body + "</main>" +
    '<footer><div class="wrap foot-in"><span>StepSnap</span><div class="foot-links">' +
    '<a href="/privacy' + qs + '">' + (isBg ? "Поверителност" : "Privacy") + "</a>" +
    '<a href="/terms' + qs + '">' + (isBg ? "Условия" : "Terms") + "</a>" +
    '<a href="mailto:' + escapeHtml(input.supportEmail) + '">' + escapeHtml(input.supportEmail) + "</a>" +
    "</div></div></footer></body></html>"
  );
}

const CATEGORY_LABEL: Record<string, { bg: string; en: string }> = {
  voice: { bg: "Първи стъпки", en: "First steps" },
  photo: { bg: "Снимка", en: "Photo" },
  writing: { bg: "Работа в сайт", en: "Web & writing" },
  safety: { bg: "Безопасност", en: "Safety" },
  custom: { bg: "От близък", en: "Family guide" },
};

export function renderLanding(sops: SopSummary[], lang: SiteLang, supportEmail: string, guides: AiGuideView[] = []): string {
  const isBg = lang === "bg";
  const guideCards = guides
    .map((g) => {
      const cat = CATEGORY_LABEL[g.category] ?? { bg: "Урок", en: "Guide" };
      return (
        '<a class="card" href="/g/' + escapeHtml(g.shareToken) + '">' +
        '<div class="card-meta"><span class="badge">' + escapeHtml(isBg ? cat.bg : cat.en) + '</span><span class="dur">' + g.estimatedMinutes + (isBg ? " мин" : " min") + "</span></div>" +
        "<h3>" + escapeHtml(g.title) + "</h3>" +
        "<p>" + escapeHtml(g.whatAiCanDo || g.subtitle) + "</p>" +
        '<span class="card-go">' + (isBg ? "Отвори урока" : "Open guide") + ARROW_SVG + "</span>" +
        "</a>"
      );
    })
    .join("");

  const sopCards = sops
    .slice(0, 6)
    .map((s) => {
      return (
        '<a class="card" href="/s/' + escapeHtml(s.shareToken) + '">' +
        '<div class="card-meta"><span class="badge">' + escapeHtml(s.folder) + '</span><span class="dur">' + s.stepCount + (isBg ? " стъпки" : " steps") + "</span></div>" +
        "<h3>" + escapeHtml(s.title) + "</h3>" +
        "<p>" + escapeHtml(s.summary) + "</p>" +
        '<span class="card-go">' + (isBg ? "Отвори процеса" : "Open SOP") + ARROW_SVG + "</span>" +
        "</a>"
      );
    })
    .join("");

  const body =
    '<div class="wrap hero">' +
    '<p class="eyebrow">' + (isBg ? "StepSnap — Научи AI и Процеси" : "StepSnap — Learn AI & Visual SOPs") + "</p>" +
    "<h1>" + (isBg ? "Покажи веднъж. Разбира се веднага." : "Show it once. Understood right away.") + "</h1>" +
    '<p class="lead">' +
    (isBg
      ? "Спокойни уроци стъпка по стъпка за хора, които за пръв път ползват AI, и ясни визуални инструкции за всеки работен процес."
      : "Calm, step-by-step guides for people trying AI for the first time, plus unmistakable visual SOPs for everyday operations.") +
    "</p>" +
    '<div class="cta-row"><a class="btn btn-primary" href="#learn-ai">' + (isBg ? "Започни с Научи AI" : "Start Learn AI") + ARROW_SVG + '</a><a class="btn" href="#sops">' + (isBg ? "Виж процесите (SOP)" : "Browse SOPs") + "</a></div>" +
    "</div>" +
    '<section id="learn-ai"><div class="wrap"><div class="sec-head">' +
    '<p class="eyebrow">' + (isBg ? "Научи AI" : "Learn AI") + "</p>" +
    "<h2>" + (isBg ? "Първи стъпки с AI — без страх и без жаргон" : "First steps with AI — calm and jargon-free") + "</h2>" +
    '<p class="lead" style="margin-bottom:0">' + (isBg ? "Всеки урок показва точно къде да натиснеш, кога да натиснеш и какво да кажеш, с вградена тренировка." : "Every lesson shows exactly where to tap, when to tap, and what to say, with built-in practice.") + "</p>" +
    '</div><div class="grid">' + guideCards + "</div></div></section>" +
    '<section id="sops"><div class="wrap"><div class="sec-head">' +
    '<p class="eyebrow">' + (isBg ? "Процеси (SOP)" : "Visual SOPs") + "</p>" +
    "<h2>" + (isBg ? "Ясни стъпки за всяка задача" : "Clear steps for every workflow") + "</h2>" +
    '<p class="lead" style="margin-bottom:0">' + (isBg ? "Отваря се в браузър без регистрация — с режим „1 стъпка“ и точни указания." : "Opens in any browser without login — with 1-step focus mode and clear tap cues.") + "</p>" +
    '</div><div class="grid">' + sopCards + "</div></div></section>";

  return renderShell({
    lang,
    path: "/",
    title: isBg ? "StepSnap — Научи AI и визуални процеси" : "StepSnap — Learn AI & Visual SOPs",
    description: isBg
      ? "Спокойни уроци за AI стъпка по стъпка и визуални инструкции (SOP)."
      : "Calm step-by-step AI beginner guides and visual SOPs.",
    supportEmail,
    body,
  });
}