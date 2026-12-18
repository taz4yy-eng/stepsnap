import type { AiCourseSummary } from "../../domain/ai-guide.js";
import { CATALOG_STRINGS } from "./catalog-i18n.js";
import { UI_STRINGS, fmt, type UiLang } from "./i18n.js";
import {
  FONTS,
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

const COURSE_CSS = [
  ".shell{max-width:720px;margin:0 auto;padding:18px 16px 56px}",
  ".back-link{display:inline-flex;align-items:center;gap:6px;text-decoration:none;color:var(--muted);font:700 14px/1 var(--font);padding:8px 0;margin-bottom:10px;transition:color .16s ease-out}",
  ".back-link:hover{color:var(--ink)}",
  ".course-hero{background:var(--surface);border:1px solid var(--hairline);border-radius:26px;padding:24px 20px;box-shadow:var(--shadow);margin-bottom:18px}",
  ".course-pill{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mint-ink);background:var(--mint-wash);padding:6px 12px;border-radius:999px;margin:0 0 12px}",
  ".course-pill-dot{width:7px;height:7px;border-radius:999px;background:var(--mint)}",
  ".course-hero h1{margin:0 0 8px;font-size:clamp(26px,5.6vw,34px);line-height:1.14;letter-spacing:-.03em;font-weight:800}",
  ".course-desc{margin:0 0 14px;color:var(--muted);font-size:15.5px;line-height:1.58}",
  ".best-for{font-size:13.5px;line-height:1.5;color:var(--ink);background:var(--elevated);border:1px solid var(--hairline);border-radius:14px;padding:11px 14px;margin-bottom:16px}",
  ".best-for strong{color:var(--mint-ink);font-weight:800;margin-right:6px}",
  ".prog-row{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:13px;font-weight:800;color:var(--muted);margin-bottom:8px}",
  ".prog-track{height:6px;border-radius:999px;background:var(--elevated);overflow:hidden;margin-bottom:18px}",
  ".prog-fill{height:100%;width:0%;background:var(--mint);border-radius:999px;transition:width .24s ease-out}",
  ".btn-primary{appearance:none;border:0;background:var(--accent);color:#FFFFFF;text-decoration:none;font:800 15.5px/1 var(--font);padding:16px 22px;min-height:52px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;cursor:pointer;transition:background-color .16s ease-out,transform .16s ease-out}",
  ".btn-primary:hover{background:var(--accent-hover);transform:translateY(-1px)}",
  ".lesson-list{display:grid;gap:12px;margin-bottom:26px}",
  ".lesson-card{display:grid;grid-template-columns:42px 1fr auto;gap:14px;align-items:center;background:var(--surface);border:1px solid var(--hairline);border-radius:22px;padding:18px 16px;text-decoration:none;color:var(--ink);box-shadow:var(--shadow);transition:border-color .16s ease-out,transform .16s ease-out}",
  ".lesson-card:hover{border-color:var(--accent);transform:translateY(-1px)}",
  ".lesson-card[data-done='true']{border-color:color-mix(in srgb,var(--mint) 40%,var(--hairline))}",
  ".lesson-num{width:42px;height:42px;border-radius:14px;background:var(--elevated);border:1px solid var(--hairline);color:var(--ink);display:flex;align-items:center;justify-content:center;font:800 15px/1 var(--font);flex-shrink:0}",
  ".lesson-card[data-done='true'] .lesson-num{background:var(--mint-wash);border-color:transparent;color:var(--mint-ink)}",
  ".lesson-body{min-width:0}",
  ".lesson-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px}",
  ".lesson-kicker{font-size:12px;font-weight:800;color:var(--muted);letter-spacing:.04em;text-transform:uppercase}",
  ".lesson-status{font-size:11.5px;font-weight:800;padding:3px 9px;border-radius:999px;display:none}",
  ".lesson-status[data-show='done']{display:inline-flex;background:var(--mint-wash);color:var(--mint-ink)}",
  ".lesson-status[data-show='next']{display:inline-flex;background:var(--accent-wash);color:var(--accent)}",
  ".lesson-title{margin:0 0 4px;font-size:16.5px;line-height:1.3;font-weight:800;letter-spacing:-.018em;color:var(--ink)}",
  ".lesson-sub{margin:0 0 6px;font-size:14px;line-height:1.48;color:var(--muted)}",
  ".lesson-meta{font-size:12.5px;font-weight:700;color:var(--muted)}",
  ".lesson-arrow{color:var(--muted);display:flex;align-items:center}",
  ".tools-strip{background:var(--surface);border:1px solid var(--hairline);border-radius:22px;padding:18px;margin-bottom:24px}",
  ".tools-strip h2{margin:0 0 12px;font-size:15px;font-weight:800;color:var(--muted);letter-spacing:.02em}",
  ".tools-links{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
  ".tool-link{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:13px 14px;border-radius:16px;background:var(--elevated);border:1px solid var(--hairline);text-decoration:none;color:var(--ink);font:700 14px/1.3 var(--font);transition:border-color .16s ease-out}",
  ".tool-link:hover{border-color:var(--accent)}",
  ".disclaimer{margin:0;font-size:12.5px;line-height:1.55;color:var(--muted);text-align:center;padding:8px 6px}",
  "@media (max-width:520px){.tools-links{grid-template-columns:1fr}.lesson-card{grid-template-columns:38px 1fr auto;padding:16px 14px;gap:12px}.lesson-num{width:38px;height:38px}}",
].join("");

export function renderCoursePage(course: AiCourseSummary, lang: UiLang): string {
  const s = UI_STRINGS[lang];
  const c = CATALOG_STRINGS[lang];
  const firstLesson = course.lessons[0];
  const firstHref = firstLesson ? langHref("/g/" + firstLesson.shareToken, lang) : langHref("/", lang);

  const cards = course.lessons
    .map(
      (lesson, idx) =>
        '<a class="lesson-card" data-token="' +
        escapeHtml(lesson.shareToken) +
        '" data-order="' +
        (idx + 1) +
        '" href="' +
        escapeHtml(langHref("/g/" + lesson.shareToken, lang)) +
        '">' +
        '<div class="lesson-num" data-num="' +
        (idx + 1) +
        '">' +
        (idx + 1) +
        "</div>" +
        '<div class="lesson-body">' +
        '<div class="lesson-top"><span class="lesson-kicker">' +
        escapeHtml(fmt(c.course.lessonPrefix, { n: idx + 1 })) +
        '</span><span class="lesson-status" data-status></span></div>' +
        '<h2 class="lesson-title">' +
        escapeHtml(lesson.title) +
        '</h2><p class="lesson-sub">' +
        escapeHtml(lesson.subtitle) +
        '</p><div class="lesson-meta">' +
        lesson.stepCount +
        " " +
        escapeHtml(c.course.stepsLabel) +
        " · " +
        lesson.estimatedMinutes +
        " " +
        escapeHtml(c.course.minLabel) +
        "</div></div>" +
        '<span class="lesson-arrow" aria-hidden="true">' +
        THEME_ICONS.arrowRight +
        "</span></a>",
    )
    .join("");

  const clientData = {
    lang,
    lessons: course.lessons.map((l, i) => ({
      token: l.shareToken,
      order: i + 1,
      href: langHref("/g/" + l.shareToken, lang),
    })),
    i18n: {
      progressDone: c.course.progressDone,
      startFirst: c.course.startFirst,
      continueLesson: c.course.continueLesson,
      allDoneCta: c.course.allDoneCta,
      statusDone: c.course.statusDone,
      statusNext: c.course.statusNext,
      checkSvg: THEME_ICONS.check,
    },
  };

  const script =
    "(function(){" +
    "var D=" +
    safeJson(clientData) +
    ";" +
    "var done={};try{var raw=JSON.parse(localStorage.getItem('stepsnap-done-lessons')||'[]');if(Array.isArray(raw))raw.forEach(function(t){done[t]=true;});}catch(e){}" +
    "var total=D.lessons.length;var doneCount=0;var nextLesson=null;" +
    "D.lessons.forEach(function(l){if(done[l.token])doneCount++;else if(!nextLesson)nextLesson=l;});" +
    "var progText=document.getElementById('course-prog-text');" +
    "var progFill=document.getElementById('course-prog-fill');" +
    "var cta=document.getElementById('course-cta');" +
    "var ctaLabel=document.getElementById('course-cta-label');" +
    "if(progText)progText.textContent=D.i18n.progressDone.replace('{d}',String(doneCount)).replace('{t}',String(total));" +
    "if(progFill)progFill.style.width=(total?Math.round((doneCount/total)*100):0)+'%';" +
    "if(cta&&ctaLabel){" +
    "if(doneCount===0){ctaLabel.textContent=D.i18n.startFirst;}" +
    "else if(nextLesson){cta.setAttribute('href',nextLesson.href);ctaLabel.textContent=D.i18n.continueLesson.replace('{n}',String(nextLesson.order));}" +
    "else{ctaLabel.textContent=D.i18n.allDoneCta;}" +
    "}" +
    "document.querySelectorAll('.lesson-card').forEach(function(card){" +
    "var tok=card.getAttribute('data-token');" +
    "var numEl=card.querySelector('.lesson-num');" +
    "var stEl=card.querySelector('[data-status]');" +
    "if(tok&&done[tok]){" +
    "card.setAttribute('data-done','true');" +
    "if(numEl)numEl.innerHTML=D.i18n.checkSvg;" +
    "if(stEl){stEl.textContent=D.i18n.statusDone;stEl.setAttribute('data-show','done');}" +
    "}else if(nextLesson&&tok===nextLesson.token&&doneCount>0){" +
    "if(stEl){stEl.textContent=D.i18n.statusNext;stEl.setAttribute('data-show','next');}" +
    "}" +
    "});" +
    "})();";

  return (
    '<!doctype html><html lang="' +
    lang +
    '" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" +
    escapeHtml(course.name) +
    " · StepSnap</title>" +
    '<meta name="description" content="' +
    escapeHtml(course.description) +
    '">' +
    FONTS +
    "<script>" +
    themeBootstrapScript(lang) +
    "</script><style>" +
    THEME_CSS +
    COURSE_CSS +
    "</style></head><body>" +
    '<a class="skip" href="#main">' +
    escapeHtml(s.skipToContent) +
    "</a>" +
    renderTopbar({ lang, path: "/learn/" + course.assistant, showHowItWorks: true, narrow: true }) +
    '<main class="shell" id="main">' +
    '<a class="back-link" href="' +
    escapeHtml(langHref("/", lang)) +
    '">' +
    THEME_ICONS.arrowLeft +
    "<span>" +
    escapeHtml(c.course.backToCatalog) +
    "</span></a>" +
    '<section class="course-hero">' +
    '<div class="course-pill"><span class="course-pill-dot" aria-hidden="true"></span>' +
    escapeHtml(fmt(c.lessonsCount, { n: course.lessonCount, m: course.totalMinutes })) +
    "</div>" +
    "<h1>" +
    escapeHtml(course.name) +
    '</h1><p class="course-desc">' +
    escapeHtml(course.description) +
    "</p>" +
    '<div class="best-for"><strong>' +
    escapeHtml(c.course.bestForLabel) +
    ":</strong>" +
    escapeHtml(course.bestFor) +
    "</div>" +
    '<div class="prog-row"><span id="course-prog-text">' +
    escapeHtml(fmt(c.course.progressDone, { d: 0, t: course.lessonCount })) +
    '</span></div><div class="prog-track"><div class="prog-fill" id="course-prog-fill"></div></div>' +
    '<a class="btn-primary" id="course-cta" href="' +
    escapeHtml(firstHref) +
    '"><span id="course-cta-label">' +
    escapeHtml(c.course.startFirst) +
    "</span>" +
    THEME_ICONS.arrowRight +
    "</a>" +
    "</section>" +
    '<section class="lesson-list" aria-label="' +
    escapeHtml(course.name) +
    '">' +
    cards +
    "</section>" +
    '<section class="tools-strip"><h2>' +
    escapeHtml(c.course.helpfulTools) +
    '</h2><div class="tools-links">' +
    '<a class="tool-link" href="' +
    escapeHtml(langHref("/phrases", lang)) +
    '"><span>' +
    escapeHtml(c.phrasesCardTitle) +
    "</span>" +
    THEME_ICONS.arrowRight +
    "</a>" +
    '<a class="tool-link" href="' +
    escapeHtml(langHref("/choose", lang)) +
    '"><span>' +
    escapeHtml(c.chooseCardTitle) +
    "</span>" +
    THEME_ICONS.arrowRight +
    "</a></div></section>" +
    '<p class="disclaimer">' +
    escapeHtml(c.disclaimer) +
    "</p>" +
    "</main>" +
    renderTutorialModal(lang, false) +
    "<script>" +
    chromeClientScript() +
    "</script><script>" +
    script +
    "</script></body></html>"
  );
}
