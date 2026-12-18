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

const CHOOSE_CSS = [
  ".shell{max-width:680px;margin:0 auto;padding:18px 16px 56px}",
  ".back-link{display:inline-flex;align-items:center;gap:6px;text-decoration:none;color:var(--muted);font:700 14px/1 var(--font);padding:8px 0;margin-bottom:10px}",
  ".back-link:hover{color:var(--ink)}",
  ".hero{margin-bottom:18px}",
  ".eyebrow{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mint-ink);background:var(--mint-wash);padding:6px 12px;border-radius:999px;margin:0 0 12px}",
  ".hero h1{margin:0 0 8px;font-size:clamp(25px,5.6vw,34px);line-height:1.15;letter-spacing:-.03em;font-weight:800}",
  ".hero p{margin:0;color:var(--muted);font-size:15.5px;line-height:1.58}",
  ".card{background:var(--surface);border:1px solid var(--hairline);border-radius:26px;padding:22px 20px;box-shadow:var(--shadow);margin-bottom:22px}",
  ".prog-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}",
  ".prog-label{font-size:13px;font-weight:800;color:var(--mint-ink)}",
  ".prog-track{height:6px;border-radius:999px;background:var(--elevated);overflow:hidden;margin-bottom:20px}",
  ".prog-fill{height:100%;width:25%;background:var(--mint);border-radius:999px;transition:width .24s ease-out}",
  ".q-title{margin:0 0 16px;font-size:21px;line-height:1.28;font-weight:800;letter-spacing:-.02em}",
  ".opts{display:grid;gap:10px}",
  ".opt{appearance:none;width:100%;text-align:left;background:var(--elevated);border:1.5px solid var(--hairline);border-radius:18px;padding:16px 16px;cursor:pointer;color:var(--ink);font-family:var(--font);transition:border-color .16s ease-out,background-color .16s ease-out,transform .16s ease-out}",
  ".opt:hover{border-color:var(--accent);background:var(--accent-wash);transform:translateY(-1px)}",
  ".opt-label{display:block;font-size:16px;font-weight:800;line-height:1.35;margin-bottom:3px;color:var(--ink)}",
  ".opt-hint{display:block;font-size:13.5px;font-weight:500;line-height:1.45;color:var(--muted)}",
  ".q-foot{margin-top:16px;display:flex;justify-content:flex-start}",
  ".btn-back{appearance:none;border:1px solid var(--hairline);background:transparent;color:var(--muted);font:700 14px/1 var(--font);padding:10px 14px;border-radius:999px;display:inline-flex;align-items:center;gap:6px;cursor:pointer}",
  ".btn-back:hover{color:var(--ink);border-color:var(--accent)}",
  ".btn-back[hidden]{display:none}",
  ".res-badge{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mint-ink);background:var(--mint-wash);padding:6px 12px;border-radius:999px;margin-bottom:12px}",
  ".res-title{margin:0 0 10px;font-size:clamp(24px,5.4vw,30px);line-height:1.18;font-weight:800;letter-spacing:-.025em}",
  ".res-reason{margin:0 0 20px;font-size:16px;line-height:1.6;color:var(--muted)}",
  ".btn-primary{appearance:none;border:0;background:var(--accent);color:#FFFFFF;text-decoration:none;font:800 15.5px/1 var(--font);padding:16px 22px;min-height:52px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-bottom:10px;transition:background-color .16s ease-out}",
  ".btn-primary:hover{background:var(--accent-hover)}",
  ".res-links{display:flex;flex-wrap:wrap;gap:10px}",
  ".btn-ghost{flex:1;min-width:150px;appearance:none;border:1px solid var(--hairline);background:var(--elevated);color:var(--ink);text-decoration:none;font:700 14.5px/1 var(--font);padding:14px 16px;min-height:48px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}",
  ".btn-ghost:hover{border-color:var(--accent)}",
  ".disclaimer{margin:0;font-size:12.5px;line-height:1.55;color:var(--muted);text-align:center;padding:8px 6px}",
].join("");

export function renderChoosePage(courses: AiCourseSummary[], lang: UiLang): string {
  const s = UI_STRINGS[lang];
  const c = CATALOG_STRINGS[lang];
  const ch = c.choose;
  const firstQ = ch.questions[0]!;

  const courseLookup: Record<string, { name: string; firstLessonUrl: string; courseUrl: string }> = {};
  for (const course of courses) {
    const first = course.lessons[0];
    courseLookup[course.assistant] = {
      name: course.name,
      firstLessonUrl: first ? langHref("/g/" + first.shareToken, lang) : langHref("/learn/" + course.assistant, lang),
      courseUrl: langHref("/learn/" + course.assistant, lang),
    };
  }

  const clientData = {
    questions: ch.questions,
    reasons: ch.reasons,
    courses: courseLookup,
    i18n: {
      questionOf: ch.questionOf,
      resultTitle: ch.resultTitle,
    },
  };

  const firstOptsHtml = firstQ.options
    .map(
      (o, i) =>
        '<button type="button" class="opt" data-idx="' +
        i +
        '"><span class="opt-label">' +
        escapeHtml(o.label) +
        '</span><span class="opt-hint">' +
        escapeHtml(o.hint) +
        "</span></button>",
    )
    .join("");

  const script =
    "(function(){" +
    "var D=" +
    safeJson(clientData) +
    ";" +
    "var step=0;var picks=[];" +
    "var qCard=document.getElementById('q-card');" +
    "var rCard=document.getElementById('r-card');" +
    "var progLabel=document.getElementById('q-prog-label');" +
    "var progFill=document.getElementById('q-prog-fill');" +
    "var qTitle=document.getElementById('q-title');" +
    "var optsEl=document.getElementById('q-opts');" +
    "var backBtn=document.getElementById('q-back');" +
    "function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML;}" +
    "function renderQ(){" +
    "var q=D.questions[step];var total=D.questions.length;" +
    "qCard.hidden=false;rCard.hidden=true;" +
    "progLabel.textContent=D.i18n.questionOf.replace('{n}',String(step+1)).replace('{t}',String(total));" +
    "progFill.style.width=Math.round(((step+1)/total)*100)+'%';" +
    "qTitle.textContent=q.question;" +
    "optsEl.innerHTML=q.options.map(function(o,i){return '<button type=\"button\" class=\"opt\" data-idx=\"'+i+'\"><span class=\"opt-label\">'+esc(o.label)+'</span><span class=\"opt-hint\">'+esc(o.hint)+'</span></button>';}).join('');" +
    "backBtn.hidden=step===0;" +
    "}" +
    "function showResult(){" +
    "var counts={chatgpt:0,gemini:0,claude:0,grok:0};" +
    "picks.forEach(function(p,i){counts[p]=(counts[p]||0)+(i===0?2:1);});" +
    "var winner='chatgpt';var best=-1;" +
    "['chatgpt','gemini','claude','grok'].forEach(function(k){if(counts[k]>best){best=counts[k];winner=k;}});" +
    "var info=D.courses[winner]||D.courses.chatgpt;" +
    "qCard.hidden=true;rCard.hidden=false;" +
    "document.getElementById('res-title').textContent=D.i18n.resultTitle.replace('{name}',info.name);" +
    "document.getElementById('res-reason').textContent=D.reasons[winner];" +
    "document.getElementById('res-lesson').setAttribute('href',info.firstLessonUrl);" +
    "document.getElementById('res-course').setAttribute('href',info.courseUrl);" +
    "}" +
    "optsEl.addEventListener('click',function(e){" +
    "var btn=e.target.closest('.opt');if(!btn)return;" +
    "var idx=Number(btn.getAttribute('data-idx'));" +
    "var opt=D.questions[step].options[idx];if(!opt)return;" +
    "picks[step]=opt.pick;" +
    "if(step+1<D.questions.length){step++;renderQ();}else{showResult();}" +
    "});" +
    "backBtn.addEventListener('click',function(){if(step>0){step--;renderQ();}});" +
    "document.getElementById('res-restart').addEventListener('click',function(){step=0;picks=[];renderQ();});" +
    "})();";

  return (
    '<!doctype html><html lang="' +
    lang +
    '" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" +
    escapeHtml(ch.pageTitle) +
    "</title>" +
    FONTS +
    "<script>" +
    themeBootstrapScript(lang) +
    "</script><style>" +
    THEME_CSS +
    CHOOSE_CSS +
    "</style></head><body>" +
    '<a class="skip" href="#main">' +
    escapeHtml(s.skipToContent) +
    "</a>" +
    renderTopbar({ lang, path: "/choose", showHowItWorks: true, narrow: true }) +
    '<main class="shell" id="main">' +
    '<a class="back-link" href="' +
    escapeHtml(langHref("/", lang)) +
    '">' +
    THEME_ICONS.arrowLeft +
    "<span>" +
    escapeHtml(c.course.backToCatalog) +
    "</span></a>" +
    '<section class="hero"><div class="eyebrow">' +
    escapeHtml(ch.eyebrow) +
    "</div><h1>" +
    escapeHtml(ch.h1) +
    "</h1><p>" +
    escapeHtml(ch.lead) +
    "</p></section>" +
    '<section class="card" id="q-card">' +
    '<div class="prog-row"><span class="prog-label" id="q-prog-label">' +
    escapeHtml(fmt(ch.questionOf, { n: 1, t: ch.questions.length })) +
    '</span></div><div class="prog-track"><div class="prog-fill" id="q-prog-fill"></div></div>' +
    '<h2 class="q-title" id="q-title">' +
    escapeHtml(firstQ.question) +
    '</h2><div class="opts" id="q-opts">' +
    firstOptsHtml +
    '</div><div class="q-foot"><button type="button" class="btn-back" id="q-back" hidden>' +
    THEME_ICONS.arrowLeft +
    "<span>" +
    escapeHtml(ch.back) +
    "</span></button></div></section>" +
    '<section class="card" id="r-card" hidden>' +
    '<div class="res-badge">' +
    escapeHtml(ch.resultEyebrow) +
    '</div><h2 class="res-title" id="res-title"></h2><p class="res-reason" id="res-reason"></p>' +
    '<a class="btn-primary" id="res-lesson" href="' +
    escapeHtml(langHref("/", lang)) +
    '"><span>' +
    escapeHtml(ch.startFirstLesson) +
    "</span>" +
    THEME_ICONS.arrowRight +
    '</a><div class="res-links"><a class="btn-ghost" id="res-course" href="' +
    escapeHtml(langHref("/", lang)) +
    '">' +
    escapeHtml(ch.openFullCourse) +
    '</a><button type="button" class="btn-ghost" id="res-restart">' +
    escapeHtml(ch.startOver) +
    "</button></div></section>" +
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
