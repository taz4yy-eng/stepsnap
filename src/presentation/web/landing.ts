import type { AiCourseSummary, AiGuideView } from "../../domain/ai-guide.js";
import type { SopSummary } from "../../domain/sop.js";
import { CATALOG_STRINGS } from "./catalog-i18n.js";
import { UI_STRINGS, fmt, resolveUiLang, type UiLang } from "./i18n.js";
import {
  FONTS,
  SITE_CSP,
  THEME_CSS,
  THEME_ICONS,
  chromeClientScript,
  escapeHtml,
  langHref,
  renderTopbar,
  renderTutorialModal,
  safeJson,
  themeBootstrapScript,
} from "./theme.js";

export { SITE_CSP };
export type SiteLang = UiLang;

export function siteLang(value: unknown): UiLang {
  return resolveUiLang(value, "bg");
}

const LANDING_CSS = [
  ".wrap{max-width:1040px;margin:0 auto;padding:0 18px}",
  ".hero{padding:32px 0 38px;display:grid;grid-template-columns:1.15fr .85fr;gap:32px;align-items:center}",
  ".eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--mint-ink);background:var(--mint-wash);padding:6px 12px;border-radius:999px;margin:0 0 14px}",
  ".eyebrow-dot{width:7px;height:7px;border-radius:999px;background:var(--mint)}",
  "h1{font-size:clamp(30px,5.2vw,46px);line-height:1.09;letter-spacing:-.032em;margin:0 0 14px;font-weight:800;max-width:16ch}",
  "h2{font-size:clamp(22px,3.6vw,30px);line-height:1.16;letter-spacing:-.025em;margin:0 0 8px;font-weight:800}",
  ".lead{color:var(--muted);font-size:16.5px;line-height:1.58;margin:0 0 22px;max-width:48ch}",
  ".cta-row{display:flex;flex-wrap:wrap;align-items:center;gap:12px}",
  ".btn-primary{appearance:none;border:0;background:var(--accent);color:#FFFFFF;text-decoration:none;font:800 15.5px/1 var(--font);padding:16px 24px;min-height:52px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:9px;cursor:pointer;transition:background-color .16s ease-out,transform .16s ease-out}",
  ".btn-primary:hover{background:var(--accent-hover);transform:translateY(-1px)}",
  ".btn-ghost{appearance:none;border:1px solid var(--hairline);background:var(--surface);color:var(--ink);text-decoration:none;font:700 15px/1 var(--font);padding:15px 20px;min-height:52px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:background-color .16s ease-out,border-color .16s ease-out}",
  ".btn-ghost:hover{background:var(--elevated);border-color:var(--accent)}",
  ".hero-stage{background:var(--surface);border:1px solid var(--hairline);border-radius:28px;padding:22px;box-shadow:var(--shadow)}",
  ".stage-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:14px}",
  ".stage-step{font-size:12.5px;font-weight:800;color:var(--mint-ink)}",
  ".stage-bar{height:5px;border-radius:999px;background:var(--elevated);overflow:hidden;margin-bottom:16px}",
  ".stage-bar-fill{width:66%;height:100%;background:var(--mint);border-radius:999px}",
  ".stage-phone{border-radius:20px;background:var(--elevated);border:1px solid var(--hairline);padding:16px 12px;display:flex;justify-content:center}",
  ".stage-caption{margin:14px 0 0;font-size:14px;color:var(--muted);line-height:1.5}",
  ".section{padding:34px 0;border-top:1px solid var(--hairline)}",
  ".sec-head{margin-bottom:20px;max-width:58ch}",
  ".sec-eyebrow{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);margin:0 0 8px}",
  ".sec-lead{margin:0;color:var(--muted);font-size:15.5px;line-height:1.55}",
  ".grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}",
  ".card{display:flex;flex-direction:column;justify-content:space-between;gap:14px;background:var(--surface);border:1px solid var(--hairline);border-radius:var(--radius);padding:20px;text-decoration:none;color:var(--ink);box-shadow:var(--shadow);transition:border-color .16s ease-out,transform .16s ease-out,background-color .16s ease-out}",
  ".card:hover{border-color:var(--accent);transform:translateY(-2px)}",
  ".card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12.5px;font-weight:700;color:var(--muted)}",
  ".card-pill{display:inline-flex;align-items:center;gap:6px;color:var(--mint-ink);background:var(--mint-wash);padding:5px 10px;border-radius:999px;font-size:12px;font-weight:800}",
  ".card-prog{display:none;align-items:center;gap:5px;color:var(--mint-ink);font-size:12px;font-weight:800}",
  ".card-prog[data-show='true']{display:inline-flex}",
  ".course-name{margin:0 0 6px;font-size:21px;line-height:1.22;font-weight:800;letter-spacing:-.025em;color:var(--ink)}",
  ".card-title{margin:0 0 6px;font-size:18px;line-height:1.28;font-weight:800;letter-spacing:-.02em;color:var(--ink)}",
  ".card-sub{margin:0;font-size:14.5px;line-height:1.52;color:var(--muted)}",
  ".course-best{margin:10px 0 0;font-size:13px;line-height:1.45;color:var(--ink);background:var(--elevated);border:1px solid var(--hairline);border-radius:12px;padding:8px 11px}",
  ".card-foot{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:800;color:var(--accent)}",
  ".tool-card{display:flex;flex-direction:column;justify-content:space-between;gap:12px;background:var(--surface);border:1px solid var(--hairline);border-radius:var(--radius);padding:20px;text-decoration:none;color:var(--ink);box-shadow:var(--shadow);transition:border-color .16s ease-out,transform .16s ease-out}",
  ".tool-card:hover{border-color:var(--mint);transform:translateY(-2px)}",
  ".tool-icon{width:40px;height:40px;border-radius:13px;background:var(--accent-wash);color:var(--accent);display:inline-flex;align-items:center;justify-content:center}",
  ".tool-icon.mint{background:var(--mint-wash);color:var(--mint-ink)}",
  ".family-box{background:var(--surface);border:1px solid var(--hairline);border-radius:26px;padding:26px 24px;box-shadow:var(--shadow);display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:center}",
  ".family-list{list-style:none;margin:0;padding:0;display:grid;gap:12px}",
  ".family-list li{display:flex;align-items:flex-start;gap:10px;font-size:15px;line-height:1.5;color:var(--ink)}",
  ".family-check{width:24px;height:24px;border-radius:999px;background:var(--mint-wash);color:var(--mint-ink);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px}",
  ".sop-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}",
  ".sop-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;border-radius:18px;background:var(--surface);border:1px solid var(--hairline);text-decoration:none;color:var(--ink);transition:border-color .16s ease-out}",
  ".sop-row:hover{border-color:var(--accent)}",
  ".sop-name{font-weight:700;font-size:15.5px;margin:0 0 3px}",
  ".sop-meta{font-size:13px;color:var(--muted)}",
  ".foot{border-top:1px solid var(--hairline);padding:26px 0 42px;color:var(--muted);font-size:13.5px}",
  ".foot-in{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}",
  ".foot-links{display:flex;flex-wrap:wrap;gap:16px}",
  ".foot a{color:var(--muted);text-decoration:none}",
  ".foot a:hover{color:var(--ink)}",
  ".foot-disclaimer{margin:0;font-size:12.5px;line-height:1.55;color:var(--muted);opacity:.88}",
  "@media (max-width:860px){.hero{grid-template-columns:1fr;padding:24px 0 28px;gap:22px}.family-box{grid-template-columns:1fr}}",
  "@media (max-width:680px){.grid-2,.sop-list{grid-template-columns:1fr}.cta-row .btn-primary,.cta-row .btn-ghost{width:100%}}",
].join("");

const ICON_COMPASS =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>';
const ICON_BOOK =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>';

function heroPhoneSvg(): string {
  return (
    '<svg width="210" height="156" viewBox="0 0 210 156" fill="none" aria-hidden="true">' +
    '<rect x="28" y="8" width="154" height="140" rx="26" fill="#0B0D10" stroke="#2A313C" stroke-width="1.6"/>' +
    '<rect x="86" y="18" width="38" height="4" rx="2" fill="#2A313C"/>' +
    '<rect x="44" y="36" width="114" height="12" rx="6" fill="#1C222B"/>' +
    '<rect x="44" y="56" width="84" height="10" rx="5" fill="#1C222B"/>' +
    '<rect x="42" y="108" width="126" height="26" rx="13" fill="#14181E" stroke="#2A313C"/>' +
    '<rect x="54" y="118" width="54" height="6" rx="3" fill="#2A313C"/>' +
    '<circle cx="136" cy="121" r="14" fill="#3EE0B0" fill-opacity="0.22" stroke="#3EE0B0" stroke-width="2"/>' +
    '<circle cx="136" cy="121" r="5" fill="#3EE0B0"/>' +
    '<circle cx="156" cy="121" r="6" fill="#5B8CFF"/>' +
    "</svg>"
  );
}

export function renderLanding(
  sops: SopSummary[],
  lang: UiLang,
  supportEmail: string,
  guides: AiGuideView[] = [],
  courses: AiCourseSummary[] = [],
): string {
  const s = UI_STRINGS[lang];
  const l = s.landing;
  const c = CATALOG_STRINGS[lang];
  const customGuides = guides.filter((g) => !g.isBuiltIn);
  const langCountLabel = lang === "bg" ? "5 езика" : lang === "es" ? "5 idiomas" : lang === "it" ? "5 lingue" : lang === "fr" ? "5 langues" : "5 languages";

  const courseCards = courses
    .map(
      (course) =>
        '<a class="card" data-course="' +
        escapeHtml(course.assistant) +
        '" href="' +
        escapeHtml(langHref("/learn/" + course.assistant, lang)) +
        '"><div>' +
        '<div class="card-meta"><span class="card-pill">' +
        escapeHtml(fmt(c.lessonsCount, { n: course.lessonCount, m: course.totalMinutes })) +
        '</span><span class="card-prog" data-course-prog="' +
        escapeHtml(course.assistant) +
        '"></span></div>' +
        '<h3 class="course-name">' +
        escapeHtml(course.name) +
        '</h3><p class="card-sub">' +
        escapeHtml(course.tagline) +
        '</p><div class="course-best">' +
        escapeHtml(course.bestFor) +
        "</div></div>" +
        '<span class="card-foot">' +
        escapeHtml(c.openCourse) +
        THEME_ICONS.arrowRight +
        "</span></a>",
    )
    .join("");

  const customCards = customGuides
    .map(
      (g) =>
        '<a class="card" href="' +
        escapeHtml(langHref("/g/" + g.shareToken, lang)) +
        '"><div><div class="card-meta"><span class="card-pill">' +
        g.steps.length +
        " " +
        escapeHtml(l.stepsLabel) +
        "</span><span>" +
        g.estimatedMinutes +
        " " +
        escapeHtml(l.minLabel) +
        '</span></div><h3 class="card-title">' +
        escapeHtml(g.title) +
        '</h3><p class="card-sub">' +
        escapeHtml(g.subtitle) +
        '</p></div><span class="card-foot">' +
        escapeHtml(l.openGuide) +
        THEME_ICONS.arrowRight +
        "</span></a>",
    )
    .join("");

  const sopRows = sops
    .slice(0, 4)
    .map(
      (sop) =>
        '<a class="sop-row" href="' +
        escapeHtml(langHref("/s/" + sop.shareToken, lang)) +
        '"><div><div class="sop-name">' +
        escapeHtml(sop.title) +
        '</div><div class="sop-meta">' +
        sop.stepCount +
        " " +
        escapeHtml(l.stepsLabel) +
        '</div></div><span class="card-foot">' +
        escapeHtml(l.openSop) +
        THEME_ICONS.arrowRight +
        "</span></a>",
    )
    .join("");

  const progressPayload = {
    courses: courses.map((course) => ({
      assistant: course.assistant,
      tokens: course.lessons.map((les) => les.shareToken),
    })),
    doneOf: c.doneOf,
  };

  const progressScript =
    "(function(){" +
    "var P=" +
    safeJson(progressPayload) +
    ";" +
    "try{" +
    "var raw=JSON.parse(localStorage.getItem('stepsnap-done-lessons')||'[]');" +
    "if(!Array.isArray(raw)||raw.length===0)return;" +
    "var set={};raw.forEach(function(t){set[t]=true;});" +
    "P.courses.forEach(function(co){" +
    "var d=0;co.tokens.forEach(function(t){if(set[t])d++;});" +
    "if(d>0){var el=document.querySelector('[data-course-prog=\"'+co.assistant+'\"]');if(el){el.textContent=P.doneOf.replace('{d}',String(d)).replace('{t}',String(co.tokens.length));el.setAttribute('data-show','true');}}" +
    "});" +
    "}catch(e){}" +
    "})();";

  return (
    '<!doctype html><html lang="' +
    lang +
    '" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" +
    escapeHtml(l.pageTitle) +
    '</title><meta name="description" content="' +
    escapeHtml(l.pageDesc) +
    '">' +
    FONTS +
    "<script>" +
    themeBootstrapScript(lang) +
    "</script><style>" +
    THEME_CSS +
    LANDING_CSS +
    "</style></head><body>" +
    '<a class="skip" href="#main">' +
    escapeHtml(s.skipToContent) +
    "</a>" +
    renderTopbar({ lang, path: "/", showHowItWorks: true }) +
    '<main class="wrap" id="main">' +
    '<section class="hero"><div>' +
    '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>' +
    escapeHtml(l.eyebrow) +
    "</div><h1>" +
    escapeHtml(l.h1) +
    '</h1><p class="lead">' +
    escapeHtml(l.lead) +
    '</p><div class="cta-row"><a class="btn-primary" href="#courses">' +
    escapeHtml(l.primaryCta) +
    THEME_ICONS.arrowRight +
    '</a><a class="btn-ghost" href="' +
    escapeHtml(langHref("/choose", lang)) +
    '">' +
    escapeHtml(c.chooseCardTitle) +
    "</a></div></div>" +
    '<div class="hero-stage"><div class="stage-top"><span class="stage-step">ChatGPT · Gemini · Claude · Grok</span><span class="card-pill" style="white-space:nowrap">' + escapeHtml(langCountLabel) + '</span></div><div class="stage-bar"><div class="stage-bar-fill"></div></div><div class="stage-phone">' +
    heroPhoneSvg() +
    '</div><p class="stage-caption">' +
    escapeHtml(c.coursesLead) +
    "</p></div></section>" +
    '<section class="section" id="courses"><div class="sec-head"><div class="sec-eyebrow">' +
    escapeHtml(c.coursesEyebrow) +
    "</div><h2>" +
    escapeHtml(c.coursesH2) +
    '</h2><p class="sec-lead">' +
    escapeHtml(c.coursesLead) +
    '</p></div><div class="grid-2">' +
    courseCards +
    "</div></section>" +
    '<section class="section" id="tools"><div class="sec-head"><div class="sec-eyebrow">' +
    escapeHtml(c.toolsEyebrow) +
    "</div><h2>" +
    escapeHtml(c.toolsH2) +
    '</h2><p class="sec-lead">' +
    escapeHtml(c.toolsLead) +
    '</p></div><div class="grid-2">' +
    '<a class="tool-card" href="' +
    escapeHtml(langHref("/choose", lang)) +
    '"><div><div class="tool-icon">' +
    ICON_COMPASS +
    '</div><h3 class="card-title" style="margin-top:12px">' +
    escapeHtml(c.chooseCardTitle) +
    '</h3><p class="card-sub">' +
    escapeHtml(c.chooseCardSub) +
    '</p></div><span class="card-foot">' +
    escapeHtml(c.chooseCardCta) +
    THEME_ICONS.arrowRight +
    "</span></a>" +
    '<a class="tool-card" href="' +
    escapeHtml(langHref("/phrases", lang)) +
    '"><div><div class="tool-icon mint">' +
    ICON_BOOK +
    '</div><h3 class="card-title" style="margin-top:12px">' +
    escapeHtml(c.phrasesCardTitle) +
    '</h3><p class="card-sub">' +
    escapeHtml(c.phrasesCardSub) +
    '</p></div><span class="card-foot">' +
    escapeHtml(c.phrasesCardCta) +
    THEME_ICONS.arrowRight +
    "</span></a>" +
    "</div></section>" +
    (customGuides.length > 0
      ? '<section class="section" id="my-lessons"><div class="sec-head"><div class="sec-eyebrow">' +
        escapeHtml(c.myLessonsEyebrow) +
        "</div><h2>" +
        escapeHtml(c.myLessonsH2) +
        '</h2><p class="sec-lead">' +
        escapeHtml(c.myLessonsLead) +
        '</p></div><div class="grid-2">' +
        customCards +
        "</div></section>"
      : "") +
    '<section class="section"><div class="family-box"><div><div class="sec-eyebrow">' +
    escapeHtml(l.familyEyebrow) +
    "</div><h2>" +
    escapeHtml(l.familyH2) +
    '</h2><p class="sec-lead">' +
    escapeHtml(l.familyBody) +
    '</p></div><ul class="family-list"><li><span class="family-check">' +
    THEME_ICONS.check +
    "</span><span>" +
    escapeHtml(l.familyPoint1) +
    '</span></li><li><span class="family-check">' +
    THEME_ICONS.check +
    "</span><span>" +
    escapeHtml(l.familyPoint2) +
    '</span></li><li><span class="family-check">' +
    THEME_ICONS.check +
    "</span><span>" +
    escapeHtml(l.familyPoint3) +
    "</span></li></ul></div></section>" +
    (sopRows
      ? '<section class="section" id="processes"><div class="sec-head"><div class="sec-eyebrow">' +
        escapeHtml(l.sopEyebrow) +
        "</div><h2>" +
        escapeHtml(l.sopH2) +
        '</h2><p class="sec-lead">' +
        escapeHtml(l.sopLead) +
        '</p></div><div class="sop-list">' +
        sopRows +
        "</div></section>"
      : "") +
    "</main>" +
    '<footer class="foot"><div class="wrap"><div class="foot-in"><span>' +
    escapeHtml(l.footerNote) +
    '</span><div class="foot-links"><a href="' +
    escapeHtml(langHref("/privacy", lang)) +
    '">' +
    escapeHtml(s.privacy) +
    '</a><a href="' +
    escapeHtml(langHref("/terms", lang)) +
    '">' +
    escapeHtml(s.terms) +
    '</a><a href="mailto:' +
    escapeHtml(supportEmail) +
    '">' +
    escapeHtml(s.contact) +
    "</a></div></div>" +
    '<p class="foot-disclaimer">' +
    escapeHtml(c.disclaimer) +
    "</p></div></footer>" +
    renderTutorialModal(lang, true) +
    "<script>" +
    chromeClientScript() +
    "</script><script>" +
    progressScript +
    "</script></body></html>"
  );
}

export interface ShellOptions {
  lang: UiLang;
  title: string;
  description: string;
  path: string;
  body: string;
  css?: string;
  supportEmail: string;
  showHowItWorks?: boolean;
  autoTutorial?: boolean;
}

export function renderShell(opts: ShellOptions): string {
  const s = UI_STRINGS[opts.lang];
  return (
    '<!doctype html><html lang="' +
    opts.lang +
    '" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" +
    escapeHtml(opts.title) +
    "</title>" +
    '<meta name="description" content="' +
    escapeHtml(opts.description) +
    '">' +
    FONTS +
    "<script>" +
    themeBootstrapScript(opts.lang) +
    "</script><style>" +
    THEME_CSS +
    ".wrap{max-width:1040px;margin:0 auto;padding:0 18px}.footer{border-top:1px solid var(--hairline);padding:24px 0 40px;color:var(--muted);font-size:13.5px}.footer-in{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}.footer-links{display:flex;flex-wrap:wrap;gap:16px}.footer a{color:var(--muted);text-decoration:none}" +
    (opts.css ?? "") +
    "</style></head><body>" +
    '<a class="skip" href="#main">' +
    escapeHtml(s.skipToContent) +
    "</a>" +
    renderTopbar({ lang: opts.lang, path: opts.path, showHowItWorks: opts.showHowItWorks }) +
    '<main id="main">' +
    opts.body +
    "</main>" +
    '<footer class="footer"><div class="wrap footer-in"><span>' +
    escapeHtml(s.landing.footerNote) +
    '</span><div class="footer-links"><a href="' +
    escapeHtml(langHref("/privacy", opts.lang)) +
    '">' +
    escapeHtml(s.privacy) +
    '</a><a href="' +
    escapeHtml(langHref("/terms", opts.lang)) +
    '">' +
    escapeHtml(s.terms) +
    '</a><a href="mailto:' +
    escapeHtml(opts.supportEmail) +
    '">' +
    escapeHtml(s.contact) +
    "</a></div></div></footer>" +
    renderTutorialModal(opts.lang, Boolean(opts.autoTutorial)) +
    "<script>" +
    chromeClientScript() +
    "</script></body></html>"
  );
}
