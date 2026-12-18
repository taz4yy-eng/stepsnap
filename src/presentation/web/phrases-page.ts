import type { AiPhraseGroup } from "../../domain/ai-guide.js";
import { CATALOG_STRINGS } from "./catalog-i18n.js";
import { UI_STRINGS, type UiLang } from "./i18n.js";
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

const ICON_COPY =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';

const PHRASES_CSS = [
  ".shell{max-width:760px;margin:0 auto;padding:18px 16px 56px}",
  ".back-link{display:inline-flex;align-items:center;gap:6px;text-decoration:none;color:var(--muted);font:700 14px/1 var(--font);padding:8px 0;margin-bottom:10px}",
  ".back-link:hover{color:var(--ink)}",
  ".hero{margin-bottom:18px}",
  ".eyebrow{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mint-ink);background:var(--mint-wash);padding:6px 12px;border-radius:999px;margin:0 0 12px}",
  ".hero h1{margin:0 0 8px;font-size:clamp(26px,5.6vw,34px);line-height:1.15;letter-spacing:-.03em;font-weight:800}",
  ".hero p{margin:0;color:var(--muted);font-size:15.5px;line-height:1.58}",
  ".filters{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}",
  ".filter-btn{appearance:none;border:1px solid var(--hairline);background:var(--surface);color:var(--muted);font:700 13.5px/1 var(--font);padding:10px 14px;min-height:40px;border-radius:999px;cursor:pointer;transition:background-color .16s ease-out,border-color .16s ease-out,color .16s ease-out}",
  ".filter-btn:hover{border-color:var(--accent);color:var(--ink)}",
  ".filter-btn[data-active='true']{background:var(--accent);border-color:var(--accent);color:#FFFFFF}",
  ".group{margin-bottom:24px}",
  ".group[hidden]{display:none}",
  ".group-head{margin-bottom:12px}",
  ".group-head h2{margin:0 0 4px;font-size:20px;line-height:1.25;font-weight:800;letter-spacing:-.02em}",
  ".group-head p{margin:0;font-size:14px;color:var(--muted);line-height:1.5}",
  ".phrase-list{display:grid;gap:10px}",
  ".phrase-card{background:var(--surface);border:1px solid var(--hairline);border-radius:20px;padding:16px 18px;box-shadow:var(--shadow)}",
  ".phrase-text{margin:0 0 10px;font-size:16px;line-height:1.52;font-weight:700;color:var(--ink)}",
  ".phrase-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}",
  ".phrase-when{font-size:13px;color:var(--muted);line-height:1.45;flex:1;min-width:180px}",
  ".phrase-when strong{color:var(--mint-ink);font-weight:800;margin-right:5px}",
  ".copy-btn{appearance:none;border:1px solid var(--hairline);background:var(--elevated);color:var(--ink);font:700 13.5px/1 var(--font);padding:10px 14px;min-height:40px;border-radius:999px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;white-space:nowrap;transition:background-color .16s ease-out,border-color .16s ease-out,color .16s ease-out}",
  ".copy-btn:hover{border-color:var(--accent)}",
  ".copy-btn[data-copied='true']{background:var(--mint-wash);border-color:transparent;color:var(--mint-ink)}",
  ".disclaimer{margin:16px 0 0;font-size:12.5px;line-height:1.55;color:var(--muted);text-align:center;padding:8px 6px}",
].join("");

export function renderPhrasesPage(groups: AiPhraseGroup[], lang: UiLang): string {
  const s = UI_STRINGS[lang];
  const c = CATALOG_STRINGS[lang];
  const p = c.phrases;

  const filterButtons =
    '<button type="button" class="filter-btn" data-group="all" data-active="true">' +
    escapeHtml(p.allFilter) +
    "</button>" +
    groups
      .map(
        (g) =>
          '<button type="button" class="filter-btn" data-group="' +
          escapeHtml(g.id) +
          '" data-active="false">' +
          escapeHtml(g.title) +
          "</button>",
      )
      .join("");

  const sections = groups
    .map(
      (g) =>
        '<section class="group" data-group-section="' +
        escapeHtml(g.id) +
        '"><div class="group-head"><h2>' +
        escapeHtml(g.title) +
        "</h2><p>" +
        escapeHtml(g.subtitle) +
        '</p></div><div class="phrase-list">' +
        g.phrases
          .map(
            (item) =>
              '<article class="phrase-card"><p class="phrase-text">“' +
              escapeHtml(item.text) +
              '”</p><div class="phrase-foot"><div class="phrase-when"><strong>' +
              escapeHtml(p.whenLabel) +
              "</strong>" +
              escapeHtml(item.whenToUse) +
              '</div><button type="button" class="copy-btn" data-copy="' +
              escapeHtml(item.text) +
              '">' +
              ICON_COPY +
              "<span>" +
              escapeHtml(p.copy) +
              "</span></button></div></article>",
          )
          .join("") +
        "</div></section>",
    )
    .join("");

  const script =
    "(function(){" +
    "var COPY=" +
    safeJson(p.copy) +
    ";var COPIED=" +
    safeJson(p.copied) +
    ";" +
    "document.querySelectorAll('.filter-btn').forEach(function(btn){" +
    "btn.addEventListener('click',function(){" +
    "var target=btn.getAttribute('data-group');" +
    "document.querySelectorAll('.filter-btn').forEach(function(b){b.setAttribute('data-active',b===btn?'true':'false');});" +
    "document.querySelectorAll('.group').forEach(function(sec){" +
    "sec.hidden=target!=='all'&&sec.getAttribute('data-group-section')!==target;" +
    "});" +
    "});" +
    "});" +
    "document.querySelectorAll('.copy-btn').forEach(function(btn){" +
    "btn.addEventListener('click',function(){" +
    "var text=btn.getAttribute('data-copy')||'';" +
    "var done=function(){var sp=btn.querySelector('span');if(sp)sp.textContent=COPIED;btn.setAttribute('data-copied','true');setTimeout(function(){if(sp)sp.textContent=COPY;btn.removeAttribute('data-copied');},1600);};" +
    "if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(done);}" +
    "else{try{var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();}catch(e){}done();}" +
    "});" +
    "});" +
    "})();";

  return (
    '<!doctype html><html lang="' +
    lang +
    '" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" +
    escapeHtml(p.pageTitle) +
    "</title>" +
    FONTS +
    "<script>" +
    themeBootstrapScript(lang) +
    "</script><style>" +
    THEME_CSS +
    PHRASES_CSS +
    "</style></head><body>" +
    '<a class="skip" href="#main">' +
    escapeHtml(s.skipToContent) +
    "</a>" +
    renderTopbar({ lang, path: "/phrases", showHowItWorks: true, narrow: true }) +
    '<main class="shell" id="main">' +
    '<a class="back-link" href="' +
    escapeHtml(langHref("/", lang)) +
    '">' +
    THEME_ICONS.arrowLeft +
    "<span>" +
    escapeHtml(c.course.backToCatalog) +
    "</span></a>" +
    '<section class="hero"><div class="eyebrow">' +
    escapeHtml(p.eyebrow) +
    "</div><h1>" +
    escapeHtml(p.h1) +
    "</h1><p>" +
    escapeHtml(p.lead) +
    "</p></section>" +
    '<div class="filters" role="tablist">' +
    filterButtons +
    "</div>" +
    sections +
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
