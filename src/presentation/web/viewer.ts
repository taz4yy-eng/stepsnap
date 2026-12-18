import type { SopDetail, SopStep } from "../../domain/sop.js";
import { UI_STRINGS, fmt, resolveUiLang, type UiLang } from "./i18n.js";
import {
  FONTS,
  THEME_CSS,
  THEME_ICONS,
  chromeClientScript,
  escapeHtml,
  langHref,
  renderTopbar,
  safeJson,
  themeBootstrapScript,
} from "./theme.js";

export { escapeHtml };

const ICON = {
  alert: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  share: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>',
};

const VIEWER_CSS = [
  ".shell{max-width:720px;margin:0 auto;padding:22px 16px 64px}",
  ".subbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px}",
  ".seg{display:inline-flex;background:var(--surface);border:1px solid var(--hairline);padding:4px;border-radius:999px;gap:2px}",
  ".seg button{appearance:none;border:0;background:transparent;color:var(--muted);font:700 13px/1 var(--font);padding:8px 14px;border-radius:999px;cursor:pointer;transition:background-color .16s ease-out,color .16s ease-out}",
  ".seg button[aria-pressed='true']{background:var(--accent);color:#FFFFFF}",
  ".share-btn{appearance:none;border:1px solid var(--hairline);background:var(--surface);color:var(--ink);font:700 13px/1 var(--font);padding:9px 13px;border-radius:999px;display:inline-flex;align-items:center;gap:6px;cursor:pointer}",
  ".share-btn:hover{background:var(--elevated);border-color:var(--accent)}",
  ".hero{margin-bottom:18px}",
  ".meta-row{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}",
  ".pill{font-size:12px;font-weight:800;color:var(--muted);background:var(--surface);border:1px solid var(--hairline);padding:5px 11px;border-radius:999px}",
  ".pill-mint{color:var(--mint-ink);background:var(--mint-wash);border-color:transparent}",
  "h1{margin:0 0 8px;font-size:clamp(24px,4.8vw,33px);line-height:1.14;font-weight:800;letter-spacing:-.03em}",
  ".summary{margin:0;font-size:16px;line-height:1.55;color:var(--muted)}",
  ".lang-note{margin-top:12px;padding:10px 14px;border-radius:14px;background:var(--elevated);border:1px solid var(--hairline);font-size:13px;color:var(--muted)}",
  ".warn-box{margin:16px 0;padding:14px 16px;border-radius:18px;background:var(--warn-bg);border:1px solid color-mix(in srgb,var(--warn) 35%,transparent);color:var(--warn);font-size:14px;line-height:1.5}",
  ".warn-box strong{display:flex;align-items:center;gap:7px;margin-bottom:4px;font-size:13px;text-transform:uppercase;letter-spacing:.05em}",
  ".tools-row{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}",
  ".progress-wrap{display:flex;align-items:center;gap:12px;margin:18px 0}",
  ".progress-label{font-size:13.5px;font-weight:800;white-space:nowrap}",
  ".progress-track{flex:1;height:6px;border-radius:999px;background:var(--elevated);overflow:hidden}",
  ".progress-fill{height:100%;border-radius:999px;background:var(--mint);transition:width .24s ease-out}",
  ".step-card{background:var(--surface);border:1px solid var(--hairline);border-radius:24px;padding:20px;box-shadow:var(--shadow);margin-bottom:14px}",
  ".img-wrap{position:relative;border-radius:16px;overflow:hidden;border:1px solid var(--hairline);background:var(--elevated);margin-bottom:16px}",
  ".img-wrap img{display:block;width:100%;height:auto;max-height:360px;object-fit:cover}",
  ".img-num{position:absolute;top:12px;left:12px;width:34px;height:34px;border-radius:999px;background:var(--mint);color:#0B0D10;font:800 14px/34px var(--font);text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.35)}",
  ".step-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:10px}",
  ".step-title{margin:0;font-size:20px;line-height:1.25;font-weight:800;letter-spacing:-.02em}",
  ".step-instr{margin:0 0 14px;font-size:16px;line-height:1.58;color:var(--muted)}",
  ".cues{display:grid;gap:8px;margin-bottom:14px}",
  ".cue{display:flex;align-items:baseline;gap:10px;background:var(--elevated);border:1px solid var(--hairline);border-radius:14px;padding:10px 13px;font-size:14px;line-height:1.45}",
  ".cue-k{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--mint-ink);min-width:56px;flex-shrink:0}",
  ".done-btn{appearance:none;border:1px solid var(--hairline);background:var(--elevated);color:var(--ink);font:700 14px/1 var(--font);padding:12px 16px;min-height:44px;border-radius:999px;display:inline-flex;align-items:center;gap:7px;cursor:pointer;transition:background-color .16s ease-out,border-color .16s ease-out}",
  ".done-btn[aria-pressed='true']{background:var(--mint-wash);border-color:var(--mint);color:var(--mint-ink)}",
  ".nav-bar{display:flex;align-items:center;gap:10px;margin-top:16px}",
  ".btn-back{appearance:none;border:1px solid var(--hairline);background:var(--surface);color:var(--ink);font:700 15px/1 var(--font);padding:14px 18px;min-height:52px;border-radius:999px;display:inline-flex;align-items:center;gap:7px;cursor:pointer}",
  ".btn-back:disabled{opacity:.42;cursor:not-allowed}",
  ".btn-next{flex:1;appearance:none;border:0;background:var(--accent);color:#FFFFFF;font:800 15.5px/1 var(--font);padding:14px 20px;min-height:52px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}",
  ".btn-next:hover{background:var(--accent-hover)}",
  ".done-banner{padding:14px 16px;border-radius:16px;background:var(--mint-wash);border:1px solid var(--mint);color:var(--mint-ink);font-weight:800;font-size:14.5px;margin-bottom:14px}",
  ".nf{max-width:520px;margin:72px auto;padding:28px;text-align:center;background:var(--surface);border:1px solid var(--hairline);border-radius:26px;box-shadow:var(--shadow)}",
  ".nf h1{margin:0 0 10px}",
  ".nf p{margin:0 0 22px;color:var(--muted)}",
  ".nf a{display:inline-flex;align-items:center;justify-content:center;background:var(--accent);color:#fff;text-decoration:none;font-weight:800;padding:14px 22px;border-radius:999px}",
].join("");

function renderStepCard(step: SopStep, lang: UiLang, hidden: boolean): string {
  const s = UI_STRINGS[lang].sop;
  const img = step.imageUrl
    ? '<div class="img-wrap"><img src="' +
      escapeHtml(step.imageUrl) +
      '" alt="' +
      escapeHtml(step.title) +
      '" loading="lazy"><span class="img-num">' +
      step.order +
      "</span></div>"
    : "";
  const cues =
    step.whereToTap || step.whenToTap || step.whatToSay
      ? '<div class="cues">' +
        (step.whereToTap
          ? '<div class="cue"><span class="cue-k">' + escapeHtml(s.whereLabel) + "</span><span>" + escapeHtml(step.whereToTap) + "</span></div>"
          : "") +
        (step.whenToTap
          ? '<div class="cue"><span class="cue-k">' + escapeHtml(s.whenLabel) + "</span><span>" + escapeHtml(step.whenToTap) + "</span></div>"
          : "") +
        (step.whatToSay
          ? '<div class="cue"><span class="cue-k">' + escapeHtml(s.sayLabel) + "</span><span>" + escapeHtml(step.whatToSay) + "</span></div>"
          : "") +
        "</div>"
      : "";
  const warn =
    step.isSafetyCritical && step.warningText
      ? '<div class="warn-box"><strong>' + ICON.alert + escapeHtml(s.safetyTitle) + "</strong>" + escapeHtml(step.warningText) + "</div>"
      : "";
  return (
    '<article class="step-card" data-step-index="' +
    (step.order - 1) +
    '"' +
    (hidden ? " hidden" : "") +
    ">" +
    img +
    '<div class="step-head"><h2 class="step-title">' +
    step.order +
    ". " +
    escapeHtml(step.title) +
    '</h2></div><p class="step-instr">' +
    escapeHtml(step.instruction) +
    "</p>" +
    cues +
    warn +
    '<button type="button" class="done-btn" data-done-step="' +
    escapeHtml(step.id) +
    '" aria-pressed="false">' +
    THEME_ICONS.check +
    "<span>" +
    escapeHtml(s.markDone) +
    "</span></button></article>"
  );
}

export function renderViewer(sop: SopDetail, shareUrl: string, uiLangInput?: UiLang): string {
  const lang = uiLangInput ?? resolveUiLang(sop.language, "bg");
  const s = UI_STRINGS[lang];
  const v = s.sop;
  const total = Math.max(1, sop.steps.length);
  const contentDiffersFromUi = sop.language.toLowerCase().slice(0, 2) !== lang;

  const clientData = {
    total,
    shareUrl: shareUrl + "?lang=" + lang,
    title: sop.title,
    i18n: v,
  };

  const script =
    "(function(){" +
    "var D=" +
    safeJson(clientData) +
    ";" +
    "var mode='focus',idx=0,done=new Set();" +
    "var cards=Array.from(document.querySelectorAll('[data-step-index]'));" +
    "var btnFocus=document.getElementById('mode-focus');" +
    "var btnList=document.getElementById('mode-list');" +
    "var navBar=document.getElementById('nav-bar');" +
    "var btnBack=document.getElementById('btn-back');" +
    "var btnNext=document.getElementById('btn-next');" +
    "var pLabel=document.getElementById('progress-label');" +
    "var pFill=document.getElementById('progress-fill');" +
    "var doneBanner=document.getElementById('done-banner');" +
    "var btnShare=document.getElementById('btn-share');" +
    "function sync(){" +
    "btnFocus.setAttribute('aria-pressed',mode==='focus'?'true':'false');" +
    "btnList.setAttribute('aria-pressed',mode==='list'?'true':'false');" +
    "cards.forEach(function(c,i){c.hidden=mode==='focus'&&i!==idx;});" +
    "navBar.hidden=mode!=='focus';" +
    "btnBack.disabled=idx===0;" +
    "btnNext.querySelector('span').textContent=idx===cards.length-1?D.i18n.finish:D.i18n.next;" +
    "pLabel.textContent=mode==='focus'?D.i18n.stepOf.replace('{n}',idx+1).replace('{t}',D.total):D.i18n.doneCount.replace('{d}',done.size).replace('{t}',D.total);" +
    "var pct=mode==='focus'?Math.round(((idx+1)/D.total)*100):Math.round((done.size/D.total)*100);" +
    "pFill.style.width=pct+'%';" +
    "doneBanner.hidden=done.size<D.total;" +
    "}" +
    "btnFocus.addEventListener('click',function(){mode='focus';sync();});" +
    "btnList.addEventListener('click',function(){mode='list';sync();});" +
    "btnBack.addEventListener('click',function(){if(idx>0){idx-=1;sync();}});" +
    "btnNext.addEventListener('click',function(){if(idx<cards.length-1){idx+=1;sync();}});" +
    "document.querySelectorAll('[data-done-step]').forEach(function(b){b.addEventListener('click',function(){" +
    "var id=b.getAttribute('data-done-step');" +
    "if(done.has(id)){done.delete(id);b.setAttribute('aria-pressed','false');b.querySelector('span').textContent=D.i18n.markDone;}" +
    "else{done.add(id);b.setAttribute('aria-pressed','true');b.querySelector('span').textContent=D.i18n.markedDone;}" +
    "sync();" +
    "});});" +
    "if(btnShare){btnShare.addEventListener('click',function(){if(navigator.share){navigator.share({title:D.title,url:D.shareUrl}).catch(function(){});return;}try{navigator.clipboard.writeText(D.shareUrl);}catch(e){}btnShare.querySelector('span').textContent=D.i18n.shared;setTimeout(function(){btnShare.querySelector('span').textContent=D.i18n.share;},1800);});}" +
    "sync();" +
    "})();";

  return (
    '<!doctype html><html lang="' +
    lang +
    '" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" +
    escapeHtml(sop.title) +
    " · StepSnap</title>" +
    FONTS +
    "<script>" +
    themeBootstrapScript(lang) +
    "</script>" +
    "<style>" +
    THEME_CSS +
    VIEWER_CSS +
    "</style></head><body>" +
    '<a class="skip" href="#main">' +
    escapeHtml(s.skipToContent) +
    "</a>" +
    renderTopbar({ lang, path: "/s/" + sop.shareToken, showHowItWorks: false, narrow: true }) +
    '<main class="shell" id="main">' +
    '<div class="subbar">' +
    '<div class="seg" role="group"><button type="button" id="mode-focus" aria-pressed="true">' +
    escapeHtml(v.focusMode) +
    '</button><button type="button" id="mode-list" aria-pressed="false">' +
    escapeHtml(v.listMode) +
    "</button></div>" +
    '<button type="button" class="share-btn" id="btn-share">' +
    ICON.share +
    "<span>" +
    escapeHtml(v.share) +
    "</span></button></div>" +
    '<section class="hero">' +
    '<div class="meta-row"><span class="pill pill-mint">' +
    escapeHtml(sop.folder) +
    '</span><span class="pill">' +
    escapeHtml(sop.steps.length + " " + v.stepsCount) +
    '</span><span class="pill">' +
    escapeHtml(sop.estimatedMinutes + " " + v.minLabel) +
    "</span></div>" +
    "<h1>" +
    escapeHtml(sop.title) +
    '</h1><p class="summary">' +
    escapeHtml(sop.summary) +
    "</p>" +
    (contentDiffersFromUi ? '<div class="lang-note">' + escapeHtml(v.chromeOnlyNote) + "</div>" : "") +
    (sop.safetyWarnings.length > 0
      ? '<div class="warn-box"><strong>' +
        ICON.alert +
        escapeHtml(v.safetyTitle) +
        "</strong>" +
        sop.safetyWarnings.map((w) => "<div>" + escapeHtml(w) + "</div>").join("") +
        "</div>"
      : "") +
    (sop.toolsRequired.length > 0
      ? '<div class="tools-row">' + sop.toolsRequired.map((t) => '<span class="pill">' + escapeHtml(t) + "</span>").join("") + "</div>"
      : "") +
    "</section>" +
    '<div class="progress-wrap"><span class="progress-label" id="progress-label">' +
    escapeHtml(fmt(v.stepOf, { n: 1, t: total })) +
    '</span><div class="progress-track"><div class="progress-fill" id="progress-fill" style="width:' +
    Math.round((1 / total) * 100) +
    '%"></div></div></div>' +
    '<div class="done-banner" id="done-banner" hidden>' +
    escapeHtml(v.doneBanner) +
    "</div>" +
    sop.steps.map((st, i) => renderStepCard(st, lang, i > 0)).join("") +
    '<nav class="nav-bar" id="nav-bar"><button type="button" class="btn-back" id="btn-back" disabled>' +
    THEME_ICONS.arrowLeft +
    "<span>" +
    escapeHtml(v.back) +
    '</span></button><button type="button" class="btn-next" id="btn-next"><span>' +
    escapeHtml(total === 1 ? v.finish : v.next) +
    "</span>" +
    THEME_ICONS.arrowRight +
    "</button></nav>" +
    "</main>" +
    "<script>" +
    chromeClientScript() +
    "</script><script>" +
    script +
    "</script></body></html>"
  );
}

export function renderNotFound(lang: UiLang = "bg"): string {
  const s = UI_STRINGS[lang];
  return (
    '<!doctype html><html lang="' +
    lang +
    '" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" +
    escapeHtml(s.notFoundTitle) +
    " · StepSnap</title>" +
    FONTS +
    "<script>" +
    themeBootstrapScript(lang) +
    "</script>" +
    "<style>" +
    THEME_CSS +
    VIEWER_CSS +
    "</style></head><body>" +
    renderTopbar({ lang, path: "/", showHowItWorks: false, narrow: true }) +
    '<main class="nf"><h1>' +
    escapeHtml(s.notFoundTitle) +
    "</h1><p>" +
    escapeHtml(s.notFoundBody) +
    '</p><a href="' +
    escapeHtml(langHref("/", lang)) +
    '">' +
    escapeHtml(s.backHome) +
    "</a></main><script>" +
    chromeClientScript() +
    "</script></body></html>"
  );
}
