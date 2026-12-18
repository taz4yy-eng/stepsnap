import type { AiGuideStep, AiGuideTapZone, AiGuideView } from "../../domain/ai-guide.js";
import { CATALOG_STRINGS } from "./catalog-i18n.js";
import { LANG_LABELS, UI_STRINGS, fmt, resolveUiLang, type UiLang } from "./i18n.js";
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

const ICON = {
  volume: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  copy: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  mic: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
  spark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>',
  share: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>',
  tip: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
};

const GUIDE_CSS = [
  ".back-link{display:inline-flex;align-items:center;gap:6px;text-decoration:none;color:var(--muted);font:700 13.5px/1 var(--font);padding:6px 0 10px;transition:color .16s ease-out}",
  ".back-link:hover{color:var(--ink)}",
  ".icon-note{margin:6px 0 0;font-size:12px;line-height:1.45;color:var(--muted);text-align:center;max-width:34ch}",
  ".done-saved{margin:0 0 16px;font-size:13px;font-weight:700;color:var(--mint-ink)}",
  ".done-actions{display:flex;flex-direction:column;gap:10px}",
  ".done-secondary{appearance:none;border:1px solid var(--hairline);background:var(--elevated);color:var(--ink);text-decoration:none;font:700 14.5px/1 var(--font);padding:14px 18px;min-height:48px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer}",
  ".done-secondary:hover{border-color:var(--accent)}",
  ".shell{max-width:680px;margin:0 auto;padding:16px 16px 64px}",
  ".hero{margin-bottom:14px}",
  ".badge-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}",
  ".guide-pill{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mint-ink);background:var(--mint-wash);padding:6px 12px;border-radius:999px}",
  ".guide-pill-dot{width:7px;height:7px;border-radius:999px;background:var(--mint)}",
  ".share-btn{appearance:none;border:1px solid var(--hairline);background:var(--surface);color:var(--ink);font:700 13px/1 var(--font);padding:9px 13px;min-height:36px;border-radius:999px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;transition:background-color .16s ease-out,border-color .16s ease-out}",
  ".share-btn:hover{background:var(--elevated);border-color:var(--accent)}",
  "h1{margin:0 0 10px;font-size:clamp(25px,5.2vw,34px);line-height:1.14;font-weight:800;letter-spacing:-.03em}",
  ".subtitle{margin:0;font-size:16px;line-height:1.56;color:var(--muted)}",
  ".note-card{margin-top:10px;padding:11px 14px;border-radius:16px;background:var(--accent-wash);border:1px solid color-mix(in srgb,var(--accent) 28%,transparent);font-size:14px;line-height:1.48;color:var(--ink);font-weight:600}",
  ".can-do{margin-top:10px;padding:11px 14px;border-radius:16px;background:var(--surface);border:1px solid var(--hairline);font-size:13.5px;line-height:1.48;color:var(--muted)}",
  ".can-do strong{display:block;font-size:11.5px;letter-spacing:.07em;text-transform:uppercase;color:var(--mint-ink);margin-bottom:4px}",
  ".progress-wrap{display:flex;align-items:center;gap:12px;margin:14px 0 14px}",
  ".progress-label{font-size:13.5px;font-weight:800;color:var(--ink);white-space:nowrap}",
  ".progress-track{flex:1;height:6px;border-radius:999px;background:var(--elevated);overflow:hidden}",
  ".progress-fill{height:100%;border-radius:999px;background:var(--mint);transition:width .24s ease-out}",
  ".step-card{background:var(--surface);border:1px solid var(--hairline);border-radius:26px;padding:20px;box-shadow:var(--shadow)}",
  ".stage-box{background:var(--elevated);border:1px solid var(--hairline);border-radius:20px;padding:14px 12px 12px;margin-bottom:18px;display:flex;flex-direction:column;align-items:center;gap:8px}",
  ".stage-hint{font-size:12.5px;font-weight:700;color:var(--muted);text-align:center}",
  ".step-title{margin:0 0 10px;font-size:22px;line-height:1.22;font-weight:800;letter-spacing:-.025em;color:var(--ink)}",
  ".step-instr{margin:0 0 16px;font-size:16.5px;line-height:1.58;color:var(--muted)}",
  ".cues{display:grid;gap:8px;margin-bottom:16px}",
  ".cue{display:flex;align-items:baseline;gap:10px;background:var(--elevated);border:1px solid var(--hairline);border-radius:14px;padding:11px 14px;font-size:14.5px;line-height:1.45;color:var(--ink)}",
  ".cue-k{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--mint-ink);min-width:56px;flex-shrink:0}",
  ".phrase-box{background:var(--accent-wash);border:1px solid color-mix(in srgb,var(--accent) 30%,transparent);border-radius:18px;padding:15px 16px;margin-bottom:16px}",
  ".phrase-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px}",
  ".phrase-label{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.07em;color:var(--accent)}",
  ".phrase-text{margin:0;font-size:16px;line-height:1.52;font-weight:700;color:var(--ink)}",
  ".mini-btn{appearance:none;border:1px solid var(--hairline);background:var(--surface);color:var(--ink);font:700 12.5px/1 var(--font);padding:8px 11px;min-height:34px;border-radius:999px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;transition:background-color .15s ease-out,border-color .15s ease-out}",
  ".mini-btn:hover{background:var(--elevated);border-color:var(--accent)}",
  ".tip-row{display:flex;align-items:flex-start;gap:9px;font-size:14px;line-height:1.5;color:var(--muted);padding:10px 12px;border-radius:14px;background:var(--elevated);margin-bottom:18px}",
  ".tip-row svg{flex-shrink:0;margin-top:2px;color:var(--mint-ink)}",
  ".step-actions{display:flex;flex-wrap:wrap;gap:10px}",
  ".btn-listen{appearance:none;border:1px solid var(--hairline);background:var(--elevated);color:var(--ink);font:700 14.5px/1 var(--font);padding:13px 16px;min-height:48px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:background-color .16s ease-out,border-color .16s ease-out}",
  ".btn-listen:hover,.btn-listen[aria-pressed='true']{border-color:var(--mint);color:var(--mint-ink)}",
  ".btn-practice{flex:1;min-width:180px;appearance:none;border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);background:var(--accent-wash);color:var(--ink);font:800 14.5px/1 var(--font);padding:13px 18px;min-height:48px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:background-color .16s ease-out,border-color .16s ease-out}",
  ".btn-practice:hover{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 22%,transparent)}",
  ".nav-bar{display:flex;align-items:center;gap:10px;margin-top:18px}",
  ".btn-back{appearance:none;border:1px solid var(--hairline);background:var(--surface);color:var(--ink);font:700 15.5px/1 var(--font);padding:15px 18px;min-height:54px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;transition:background-color .16s ease-out}",
  ".btn-back:hover:not(:disabled){background:var(--elevated)}",
  ".btn-back:disabled{opacity:.42;cursor:not-allowed}",
  ".btn-next{flex:1;appearance:none;border:0;background:var(--accent);color:#FFFFFF;font:800 16px/1 var(--font);padding:15px 22px;min-height:54px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:background-color .16s ease-out}",
  ".btn-next:hover{background:var(--accent-hover)}",
  ".done-card{background:var(--surface);border:1px solid var(--mint);border-radius:26px;padding:28px 22px;text-align:center;box-shadow:var(--shadow)}",
  ".done-icon{width:52px;height:52px;border-radius:999px;background:var(--mint-wash);color:var(--mint-ink);display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px}",
  ".done-card h2{margin:0 0 8px;font-size:24px;font-weight:800}",
  ".done-card p{margin:0 0 20px;color:var(--muted);font-size:16px}",
  ".sheet-backdrop{position:fixed;inset:0;background:rgba(5,7,10,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:none;align-items:flex-end;justify-content:center;padding:12px;z-index:55}",
  ".sheet-backdrop[data-open='true']{display:flex}",
  ".sheet{width:100%;max-width:560px;background:var(--surface);border:1px solid var(--hairline);border-radius:26px;padding:22px;box-shadow:0 24px 70px rgba(0,0,0,.5);max-height:88dvh;overflow:auto}",
  ".sheet-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:6px}",
  ".sheet-title{margin:0;font-size:20px;font-weight:800;letter-spacing:-.02em}",
  ".icon-close{appearance:none;border:1px solid var(--hairline);background:var(--elevated);color:var(--ink);width:38px;height:38px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}",
  ".sheet-sub{margin:0 0 14px;font-size:14.5px;color:var(--muted)}",
  ".practice-input{width:100%;min-height:96px;resize:vertical;border-radius:16px;border:1px solid var(--hairline);background:var(--elevated);color:var(--ink);font:500 16px/1.5 var(--font);padding:13px 14px;margin-bottom:12px}",
  ".practice-input:focus{outline:none;border-color:var(--accent)}",
  ".sheet-controls{display:flex;align-items:center;gap:10px}",
  ".mic-btn{appearance:none;border:1px solid var(--hairline);background:var(--elevated);color:var(--ink);font:700 14.5px/1 var(--font);padding:14px 16px;min-height:52px;border-radius:999px;display:inline-flex;align-items:center;gap:7px;cursor:pointer}",
  ".mic-btn[aria-pressed='true']{border-color:var(--mint);color:var(--mint-ink);background:var(--mint-wash)}",
  ".reply-box{margin-top:16px;padding:16px;border-radius:18px;background:var(--elevated);border:1px solid var(--hairline)}",
  ".reply-text{margin:0 0 10px;font-size:15.5px;line-height:1.58;color:var(--ink)}",
  ".reply-tip{margin:0;font-size:14px;line-height:1.5;color:var(--mint-ink);font-weight:700}",
  "@keyframes tap-pulse{0%,100%{opacity:.95;transform:scale(1)}50%{opacity:.35;transform:scale(1.22)}}",
  ".tap-ring{transform-box:fill-box;transform-origin:center;animation:tap-pulse 1.8s ease-in-out infinite}",
].join("");

function tapZoneCoords(zone: AiGuideTapZone): { cx: number; cy: number; show: boolean } {
  switch (zone) {
    case "open-app":
      return { cx: 110, cy: 62, show: true };
    case "camera":
      return { cx: 56, cy: 114, show: true };
    case "upload":
      return { cx: 56, cy: 114, show: true };
    case "input":
      return { cx: 108, cy: 114, show: true };
    case "mic":
      return { cx: 146, cy: 114, show: true };
    case "send":
      return { cx: 164, cy: 114, show: true };
    default:
      return { cx: 110, cy: 70, show: false };
  }
}

export function renderTapStageSvg(zone: AiGuideTapZone, label: string): string {
  const { cx, cy, show } = tapZoneCoords(zone);
  const inner =
    zone === "open-app"
      ? '<rect x="88" y="40" width="44" height="44" rx="14" fill="#152238" stroke="#5B8CFF" stroke-width="1.6"/>' +
        '<path d="M110 52l2.4 7.2 7.2 2.4-7.2 2.4-2.4 7.2-2.4-7.2-7.2-2.4 7.2-2.4 2.4-7.2Z" fill="#5B8CFF"/>'
      : '<rect x="46" y="34" width="84" height="14" rx="7" fill="#1C222B"/>' +
        '<rect x="76" y="56" width="96" height="18" rx="9" fill="#152238" stroke="#5B8CFF" stroke-opacity="0.4"/>' +
        '<rect x="44" y="100" width="132" height="28" rx="14" fill="#14181E" stroke="#2A313C"/>' +
        '<circle cx="56" cy="114" r="6" fill="#2A313C"/>' +
        '<rect x="70" y="111" width="56" height="6" rx="3" fill="#2A313C"/>' +
        '<circle cx="146" cy="114" r="5" fill="#2A313C"/>' +
        '<circle cx="164" cy="114" r="6" fill="#5B8CFF" fill-opacity="0.45"/>';

  const ring = show
    ? '<circle class="tap-ring" cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="17" fill="#3EE0B0" fill-opacity="0.2" stroke="#3EE0B0" stroke-width="2.2"/>' +
      '<circle cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="7" fill="#3EE0B0"/>'
    : "";

  return (
    '<svg width="220" height="148" viewBox="0 0 220 148" fill="none" role="img" aria-label="' +
    escapeHtml(label) +
    '">' +
    '<rect x="30" y="6" width="160" height="136" rx="24" fill="#0B0D10" stroke="#2A313C" stroke-width="1.6"/>' +
    '<rect x="92" y="15" width="36" height="4" rx="2" fill="#2A313C"/>' +
    inner +
    ring +
    "</svg>"
  );
}

function renderStepHtml(step: AiGuideStep, lang: UiLang): string {
  const g = UI_STRINGS[lang].guide;
  const stage = renderTapStageSvg(step.tapZone, g.tapToHighlight);
  const cues =
    step.whereToTap || step.whenToTap
      ? '<div class="cues">' +
        (step.whereToTap
          ? '<div class="cue"><span class="cue-k">' +
            escapeHtml(g.whereLabel) +
            "</span><span>" +
            escapeHtml(step.whereToTap) +
            "</span></div>"
          : "") +
        (step.whenToTap
          ? '<div class="cue"><span class="cue-k">' +
            escapeHtml(g.whenLabel) +
            "</span><span>" +
            escapeHtml(step.whenToTap) +
            "</span></div>"
          : "") +
        "</div>"
      : "";
  const phrase = step.sayOrType
    ? '<div class="phrase-box"><div class="phrase-top"><span class="phrase-label">' +
      escapeHtml(g.sayOrTypeLabel) +
      '</span><button type="button" class="mini-btn" id="btn-copy">' +
      ICON.copy +
      "<span>" +
      escapeHtml(g.copy) +
      '</span></button></div><p class="phrase-text" id="phrase-text">' +
      escapeHtml(step.sayOrType) +
      "</p></div>"
    : "";
  const tip = step.tip
    ? '<div class="tip-row">' + ICON.tip + "<span>" + escapeHtml(step.tip) + "</span></div>"
    : "";

  return (
    '<div class="stage-box" id="stage-box">' +
    stage +
    (step.buttonHint ? '<span class="stage-hint">' + escapeHtml(step.buttonHint) + "</span>" : "") +
    '<p class="icon-note">' + escapeHtml(CATALOG_STRINGS[lang].lesson.iconNote) + "</p>" +
    "</div>" +
    '<h2 class="step-title" id="step-title">' +
    escapeHtml(step.title) +
    '</h2><p class="step-instr" id="step-instr">' +
    escapeHtml(step.instruction) +
    "</p>" +
    cues +
    phrase +
    tip +
    '<div class="step-actions">' +
    '<button type="button" class="btn-listen" id="btn-listen" aria-pressed="false">' +
    ICON.volume +
    "<span>" +
    escapeHtml(g.listen) +
    "</span></button>" +
    '<button type="button" class="btn-practice" id="btn-open-practice">' +
    ICON.spark +
    "<span>" +
    escapeHtml(g.practiceCta) +
    "</span></button></div>"
  );
}

export interface GuideCourseContext {
  courseName: string;
  courseHref: string;
  nextLessonHref?: string;
}

export function renderAiGuide(
  guide: AiGuideView,
  langInput?: UiLang,
  courseContext?: GuideCourseContext,
): string {
  const lang = langInput ?? resolveUiLang(guide.language, "bg");
  const s = UI_STRINGS[lang];
  const g = s.guide;
  const total = Math.max(1, guide.steps.length);
  const firstStep = guide.steps[0];
  const pct = Math.round((1 / total) * 100);

  const c = CATALOG_STRINGS[lang];
  const clientData = {
    guideId: guide.id,
    shareToken: guide.shareToken,
    lang,
    bcp47: LANG_LABELS[lang].bcp47,
    shareUrl: guide.shareUrl + "?lang=" + lang,
    title: guide.title,
    steps: guide.steps.map((st) => ({
      stepNumber: st.stepNumber,
      title: st.title,
      instruction: st.instruction,
      sayOrType: st.sayOrType,
      html: renderStepHtml(st, lang),
    })),
    i18n: g,
  };

  const script =
    "(function(){" +
    "var D=" +
    safeJson(clientData) +
    ";" +
    "var idx=0,speaking=false,recog=null;" +
    "var card=document.getElementById('step-card');" +
    "var doneCard=document.getElementById('done-card');" +
    "var navBar=document.getElementById('nav-bar');" +
    "var pLabel=document.getElementById('progress-label');" +
    "var pFill=document.getElementById('progress-fill');" +
    "var btnBack=document.getElementById('btn-back');" +
    "var btnNext=document.getElementById('btn-next');" +
    "var btnShare=document.getElementById('btn-share');" +
    "var btnRestart=document.getElementById('btn-restart');" +
    "var backdrop=document.getElementById('sheet-backdrop');" +
    "var sheetClose=document.getElementById('sheet-close');" +
    "var pInput=document.getElementById('practice-input');" +
    "var pMic=document.getElementById('practice-mic');" +
    "var pSend=document.getElementById('practice-send');" +
    "var replyBox=document.getElementById('reply-box');" +
    "var replyText=document.getElementById('reply-text');" +
    "var replyTip=document.getElementById('reply-tip');" +
    "function stopSpeak(){try{if(window.speechSynthesis)window.speechSynthesis.cancel();}catch(e){}speaking=false;var b=document.getElementById('btn-listen');if(b){b.setAttribute('aria-pressed','false');b.querySelector('span').textContent=D.i18n.listen;}}" +
    "function renderStep(){" +
    "stopSpeak();" +
    "var st=D.steps[idx];if(!st)return;" +
    "card.hidden=false;doneCard.hidden=true;navBar.hidden=false;" +
    "var n=idx+1,t=D.steps.length;" +
    "pLabel.textContent=D.i18n.stepOf.replace('{n}',n).replace('{t}',t);" +
    "pFill.style.width=Math.round((n/t)*100)+'%';" +
    "btnBack.disabled=idx===0;" +
    "btnNext.querySelector('span').textContent=idx===t-1?D.i18n.finish:D.i18n.next;" +
    "card.innerHTML=st.html;" +
    "bindStepActions(st);" +
    "}" +
    "function bindStepActions(st){" +
    "var copyBtn=document.getElementById('btn-copy');" +
    "if(copyBtn&&st.sayOrType){copyBtn.addEventListener('click',function(){try{navigator.clipboard.writeText(st.sayOrType);}catch(e){}copyBtn.querySelector('span').textContent=D.i18n.copied;setTimeout(function(){copyBtn.querySelector('span').textContent=D.i18n.copy;},1600);});}" +
    "var listenBtn=document.getElementById('btn-listen');" +
    "if(listenBtn){listenBtn.addEventListener('click',function(){" +
    "if(speaking){stopSpeak();return;}" +
    "if(!window.speechSynthesis)return;" +
    "var txt=st.title+'. '+st.instruction+(st.sayOrType?'. '+st.sayOrType:'');" +
    "var u=new SpeechSynthesisUtterance(txt);u.lang=D.bcp47;u.rate=0.92;" +
    "u.onend=stopSpeak;u.onerror=stopSpeak;" +
    "speaking=true;listenBtn.setAttribute('aria-pressed','true');listenBtn.querySelector('span').textContent=D.i18n.stopListening;" +
    "window.speechSynthesis.cancel();window.speechSynthesis.speak(u);" +
    "});}" +
    "var openBtn=document.getElementById('btn-open-practice');" +
    "if(openBtn){openBtn.addEventListener('click',function(){openSheet(st.sayOrType||'');});}" +
    "}" +
    "function openSheet(prefill){" +
    "stopSpeak();" +
    "if(prefill&&!pInput.value.trim())pInput.value=prefill;" +
    "backdrop.setAttribute('data-open','true');backdrop.setAttribute('aria-hidden','false');pInput.focus();" +
    "}" +
    "function closeSheet(){" +
    "if(recog){try{recog.stop();}catch(e){}recog=null;pMic.setAttribute('aria-pressed','false');pMic.querySelector('span').textContent=D.i18n.speak;}" +
    "backdrop.setAttribute('data-open','false');backdrop.setAttribute('aria-hidden','true');" +
    "}" +
    "if(D.steps[0])bindStepActions(D.steps[0]);" +
    "btnBack.addEventListener('click',function(){if(idx>0){idx-=1;renderStep();}});" +
    "function markDone(){try{var raw=JSON.parse(localStorage.getItem('stepsnap-done-lessons')||'[]');var list=Array.isArray(raw)?raw:[];if(list.indexOf(D.shareToken)===-1){list.push(D.shareToken);localStorage.setItem('stepsnap-done-lessons',JSON.stringify(list));}}catch(e){}}btnNext.addEventListener('click',function(){if(idx<D.steps.length-1){idx+=1;renderStep();}else{stopSpeak();markDone();card.hidden=true;navBar.hidden=true;doneCard.hidden=false;pFill.style.width='100%';}});" +
    "if(btnRestart){btnRestart.addEventListener('click',function(){idx=0;renderStep();});}" +
    "if(btnShare){btnShare.addEventListener('click',function(){if(navigator.share){navigator.share({title:D.title,url:D.shareUrl}).catch(function(){});return;}try{navigator.clipboard.writeText(D.shareUrl);}catch(e){}btnShare.querySelector('span').textContent=D.i18n.shared;setTimeout(function(){btnShare.querySelector('span').textContent=D.i18n.share;},1800);});}" +
    "sheetClose.addEventListener('click',closeSheet);" +
    "backdrop.addEventListener('click',function(e){if(e.target===backdrop)closeSheet();});" +
    "document.addEventListener('keydown',function(e){if(e.key==='Escape'&&backdrop.getAttribute('data-open')==='true')closeSheet();});" +
    "pMic.addEventListener('click',function(){" +
    "var SR=window.SpeechRecognition||window.webkitSpeechRecognition;" +
    "if(!SR){replyBox.hidden=false;replyText.textContent=D.i18n.speechUnsupported;replyTip.textContent='';return;}" +
    "if(recog){recog.stop();recog=null;pMic.setAttribute('aria-pressed','false');pMic.querySelector('span').textContent=D.i18n.speak;return;}" +
    "recog=new SR();recog.lang=D.bcp47;recog.interimResults=false;" +
    "pMic.setAttribute('aria-pressed','true');pMic.querySelector('span').textContent=D.i18n.listening;" +
    "recog.onresult=function(ev){var t=ev.results&&ev.results[0]&&ev.results[0][0]?ev.results[0][0].transcript:'';if(t)pInput.value=(pInput.value?pInput.value+' ':'')+t;};" +
    "recog.onend=function(){recog=null;pMic.setAttribute('aria-pressed','false');pMic.querySelector('span').textContent=D.i18n.speak;};" +
    "recog.onerror=function(){recog=null;pMic.setAttribute('aria-pressed','false');pMic.querySelector('span').textContent=D.i18n.speak;};" +
    "recog.start();" +
    "});" +
    "pSend.addEventListener('click',function(){" +
    "var q=pInput.value.trim();" +
    "if(!q){replyBox.hidden=false;replyText.textContent=D.i18n.emptyPrompt;replyTip.textContent='';return;}" +
    "pSend.disabled=true;pSend.querySelector('span').textContent=D.i18n.thinking;" +
    "fetch('/api/v1/ai-guides/practice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:q,guideId:D.guideId,stepNumber:idx+1,language:D.lang})})" +
    ".then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j};});})" +
    ".then(function(res){replyBox.hidden=false;if(res.ok&&res.j.reply){replyText.textContent=res.j.reply;replyTip.textContent=res.j.coachingTip||'';}else{replyText.textContent=(res.j&&res.j.error&&res.j.error.message)||D.i18n.serverUnavailable;replyTip.textContent='';}})" +
    ".catch(function(){replyBox.hidden=false;replyText.textContent=D.i18n.serverUnavailable;replyTip.textContent='';})" +
    ".finally(function(){pSend.disabled=false;pSend.querySelector('span').textContent=D.i18n.askAi;});" +
    "});" +
    "})();";

  return (
    '<!doctype html><html lang="' +
    lang +
    '" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" +
    escapeHtml(guide.title) +
    " · StepSnap</title>" +
    FONTS +
    "<script>" +
    themeBootstrapScript(lang) +
    "</script>" +
    "<style>" +
    THEME_CSS +
    GUIDE_CSS +
    "</style></head><body>" +
    '<a class="skip" href="#main">' +
    escapeHtml(s.skipToContent) +
    "</a>" +
    renderTopbar({ lang, path: "/g/" + guide.shareToken, showHowItWorks: true, narrow: true }) +
    '<main class="shell" id="main">' +
    '<a class="back-link" href="' + escapeHtml(courseContext ? courseContext.courseHref : langHref("/", lang)) + '">' + THEME_ICONS.arrowLeft + "<span>" + escapeHtml(courseContext ? fmt(c.lesson.backToCourse, { name: courseContext.courseName }) : c.lesson.backToCatalog) + "</span></a>" +
    '<section class="hero">' +
    '<div class="badge-row"><span class="guide-pill"><span class="guide-pill-dot" aria-hidden="true"></span>' +
    escapeHtml(g.badge) +
    '</span><button type="button" class="share-btn" id="btn-share">' +
    ICON.share +
    "<span>" +
    escapeHtml(g.share) +
    "</span></button></div>" +
    "<h1>" +
    escapeHtml(guide.title) +
    '</h1><p class="subtitle">' +
    escapeHtml(guide.subtitle) +
    "</p>" +
    (guide.personalNote ? '<div class="note-card">' + escapeHtml(guide.personalNote) + "</div>" : "") +
    (guide.whatAiCanDo
      ? '<div class="can-do"><strong>' + escapeHtml(g.whatAiCanDo) + "</strong>" + escapeHtml(guide.whatAiCanDo) + "</div>"
      : "") +
    "</section>" +
    '<div class="progress-wrap" aria-label="' +
    escapeHtml(g.progressLabel) +
    '"><span class="progress-label" id="progress-label">' +
    escapeHtml(fmt(g.stepOf, { n: 1, t: total })) +
    '</span><div class="progress-track"><div class="progress-fill" id="progress-fill" style="width:' +
    pct +
    '%"></div></div></div>' +
    '<article class="step-card" id="step-card">' +
    (firstStep ? renderStepHtml(firstStep, lang) : "") +
    "</article>" +
    '<section class="done-card" id="done-card" hidden><div class="done-icon">' +
    THEME_ICONS.check +
    "</div><h2>" +
    escapeHtml(g.doneTitle) +
    "</h2><p>" +
    escapeHtml(g.doneBody) +
    '</p><p class="done-saved">' + escapeHtml(c.lesson.markDoneSaved) + '</p><div class="done-actions">' +
    (courseContext?.nextLessonHref ? '<a class="btn-next" style="text-decoration:none" href="' + escapeHtml(courseContext.nextLessonHref) + '"><span>' + escapeHtml(c.lesson.nextLesson) + "</span>" + THEME_ICONS.arrowRight + "</a>" : "") +
    (courseContext ? '<a class="done-secondary" href="' + escapeHtml(courseContext.courseHref) + '">' + escapeHtml(fmt(c.lesson.backToCourse, { name: courseContext.courseName })) + "</a>" : "") +
    '<button type="button" class="' + (courseContext?.nextLessonHref ? "done-secondary" : "btn-next") + '" id="btn-restart">' +
    escapeHtml(g.restart) +
    "</button></div></section>" +
    '<nav class="nav-bar" id="nav-bar" aria-label="' +
    escapeHtml(g.progressLabel) +
    '"><button type="button" class="btn-back" id="btn-back" disabled>' +
    THEME_ICONS.arrowLeft +
    "<span>" +
    escapeHtml(g.back) +
    '</span></button><button type="button" class="btn-next" id="btn-next"><span>' +
    escapeHtml(total === 1 ? g.finish : g.next) +
    "</span>" +
    THEME_ICONS.arrowRight +
    "</button></nav>" +
    "</main>" +
    '<div class="sheet-backdrop" id="sheet-backdrop" data-open="false" aria-hidden="true">' +
    '<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">' +
    '<div class="sheet-head"><h2 class="sheet-title" id="sheet-title">' +
    escapeHtml(g.sheetTitle) +
    '</h2><button type="button" class="icon-close" id="sheet-close" aria-label="' +
    escapeHtml(g.close) +
    '">' +
    THEME_ICONS.close +
    '</button></div><p class="sheet-sub">' +
    escapeHtml(g.sheetSub) +
    '</p><textarea id="practice-input" class="practice-input" placeholder="' +
    escapeHtml(g.sheetPlaceholder) +
    '"></textarea><div class="sheet-controls"><button type="button" class="mic-btn" id="practice-mic" aria-pressed="false">' +
    ICON.mic +
    "<span>" +
    escapeHtml(g.speak) +
    '</span></button><button type="button" class="btn-next" id="practice-send"><span>' +
    escapeHtml(g.askAi) +
    "</span>" +
    THEME_ICONS.arrowRight +
    '</button></div><div class="reply-box" id="reply-box" hidden><p class="reply-text" id="reply-text"></p><p class="reply-tip" id="reply-tip"></p></div></div></div>' +
    renderTutorialModal(lang, true) +
    "<script>" +
    chromeClientScript() +
    "</script><script>" +
    script +
    "</script></body></html>"
  );
}
