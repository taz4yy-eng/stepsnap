import type { SopDetail, SopStep } from "../../domain/sop.js";

const FONTS =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap">';

const ICON = {
  check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  arrowLeft: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  arrowRight: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  alert: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  share: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>',
};

const CSS = [
  ":root{--bg:#F6F4EF;--surface:#FFFFFF;--ink:#141413;--muted:#57534E;--body:#3F3C38;--hairline:#EAE6DE;--accent:#D94E1F;--accent-hover:#BE4117;--accent-soft:#FFF3EE;--warn:#9A3412;--warn-bg:#FEF3C7;--ok:#15803D;--radius:24px;--shadow:0 1px 2px rgba(20,20,19,.04),0 10px 30px rgba(20,20,19,.06);--font:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}",
  "*,*::before,*::after{box-sizing:border-box}",
  "body{margin:0;min-height:100dvh;background:var(--bg);color:var(--ink);font:500 16px/1.55 var(--font);-webkit-font-smoothing:antialiased}",
  ":focus-visible{outline:2.5px solid var(--accent);outline-offset:3px;border-radius:12px}",
  ".shell{max-width:720px;margin:0 auto;padding:20px 18px 56px}",
  ".topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px}",
  ".brand{display:inline-flex;align-items:center;gap:9px;text-decoration:none;color:var(--ink);font-weight:800;font-size:15px;letter-spacing:-.02em}",
  ".brand-dot{width:28px;height:28px;border-radius:9px;background:var(--ink);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800}",
  ".seg{display:inline-flex;background:rgba(20,20,19,.06);padding:4px;border-radius:999px;gap:2px}",
  ".seg button{appearance:none;border:0;background:transparent;color:var(--muted);font:700 13px/1 var(--font);padding:8px 13px;border-radius:999px;cursor:pointer;transition:background-color .16s ease-out,color .16s ease-out}",
  ".seg button[aria-pressed='true']{background:var(--surface);color:var(--ink);box-shadow:0 1px 3px rgba(20,20,19,.08)}",
  ".hero{margin-bottom:20px}",
  ".meta-row{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}",
  ".pill{font-size:12.5px;font-weight:700;color:var(--muted);background:rgba(20,20,19,.05);padding:6px 12px;border-radius:999px}",
  ".pill-accent{color:var(--accent);background:var(--accent-soft)}",
  "h1{margin:0 0 8px;font-size:clamp(24px,4.5vw,32px);line-height:1.15;font-weight:800;letter-spacing:-.025em}",
  ".summary{margin:0;font-size:16px;line-height:1.55;color:var(--muted)}",
  ".progress-wrap{display:flex;align-items:center;gap:12px;margin:16px 0 20px}",
  ".progress-track{flex:1;height:5px;border-radius:999px;background:var(--hairline);overflow:hidden}",
  ".progress-fill{height:100%;border-radius:999px;background:var(--accent);width:0;transition:width .24s ease-out}",
  ".progress-label{font-size:13px;font-weight:700;color:var(--muted);white-space:nowrap}",
  ".info-strip{background:var(--surface);border:1px solid rgba(20,20,19,.06);border-radius:20px;padding:16px 18px;margin-bottom:18px;display:flex;flex-direction:column;gap:12px;box-shadow:0 1px 2px rgba(20,20,19,.04)}",
  ".info-label{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 6px}",
  ".chips{display:flex;flex-wrap:wrap;gap:6px}",
  ".chip{background:var(--bg);color:var(--body);font-size:13.5px;font-weight:600;padding:6px 11px;border-radius:999px}",
  ".warn-list{margin:0;padding-left:18px;color:var(--warn);font-size:14px;font-weight:600}",
  ".steps{display:flex;flex-direction:column;gap:16px}",
  ".step-card{background:var(--surface);border:1px solid rgba(20,20,19,.06);border-radius:var(--radius);box-shadow:var(--shadow);padding:20px;display:flex;flex-direction:column;gap:14px;transition:opacity .18s ease-out}",
  ".step-card[data-done='true']{opacity:.78}",
  ".step-top{display:flex;align-items:center;justify-content:space-between;gap:10px}",
  ".step-num{font-size:12.5px;font-weight:800;color:var(--accent);background:var(--accent-soft);padding:6px 12px;border-radius:999px}",
  ".check-btn{appearance:none;border:0;background:var(--bg);color:var(--ink);font:700 13px/1 var(--font);padding:8px 13px;border-radius:999px;min-height:36px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;transition:background-color .16s ease-out,color .16s ease-out}",
  ".check-btn[aria-pressed='true']{background:var(--ok);color:#fff}",
  ".photo-wrap{position:relative;border-radius:16px;overflow:hidden;background:var(--bg)}",
  ".photo-wrap img{display:block;width:100%;max-height:320px;object-fit:cover}",
  ".tap-badge{position:absolute;top:12px;left:12px;width:32px;height:32px;border-radius:999px;background:var(--accent);color:#fff;font-size:14px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(217,78,31,.38)}",
  ".step-title{margin:0;font-size:21px;line-height:1.22;font-weight:800;letter-spacing:-.02em}",
  ".step-inst{margin:0;font-size:16.5px;line-height:1.58;color:var(--body)}",
  ".cues{display:flex;flex-direction:column;gap:8px}",
  ".cue{background:var(--bg);border-radius:14px;padding:10px 13px;font-size:14px;line-height:1.45;color:var(--body);display:flex;gap:8px;align-items:baseline}",
  ".cue-say{background:var(--accent-soft)}",
  ".cue-k{font-weight:800;color:var(--ink);white-space:nowrap;font-size:13px}",
  ".cue-say .cue-k{color:var(--accent)}",
  ".warn-pill{background:var(--warn-bg);color:var(--warn);border-radius:14px;padding:10px 13px;font-size:14px;font-weight:700;display:flex;align-items:flex-start;gap:8px}",
  ".single-nav{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}",
  ".btn-back{appearance:none;border:0;background:transparent;color:var(--muted);font:700 15px/1 var(--font);padding:13px 14px;border-radius:999px;min-height:48px;display:inline-flex;align-items:center;gap:6px;cursor:pointer}",
  ".btn-back:disabled{opacity:.3;cursor:default}",
  ".btn-next{appearance:none;border:0;background:var(--accent);color:#fff;font:700 15.5px/1 var(--font);padding:14px 22px;border-radius:999px;min-height:50px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;box-shadow:0 6px 18px rgba(217,78,31,.24)}",
  ".btn-next:hover{background:var(--accent-hover)}",
  ".foot{margin-top:28px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;color:var(--muted);font-size:13.5px}",
  ".share-btn{appearance:none;border:0;background:var(--surface);color:var(--ink);box-shadow:0 1px 2px rgba(20,20,19,.06),0 0 0 1px rgba(20,20,19,.06);font:700 13.5px/1 var(--font);padding:10px 15px;border-radius:999px;display:inline-flex;align-items:center;gap:7px;cursor:pointer}",
  "[hidden]{display:none!important}",
].join("");

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderStep(step: SopStep, total: number, isBg: boolean, index: number): string {
  const cues: string[] = [];
  if (step.whereToTap) {
    cues.push('<div class="cue"><span class="cue-k">' + (isBg ? "Къде натискаш:" : "Where to tap:") + "</span><span>" + escapeHtml(step.whereToTap) + "</span></div>");
  }
  if (step.whenToTap) {
    cues.push('<div class="cue"><span class="cue-k">' + (isBg ? "Кога:" : "When:") + "</span><span>" + escapeHtml(step.whenToTap) + "</span></div>");
  }
  if (step.whatToSay) {
    cues.push('<div class="cue cue-say"><span class="cue-k">' + (isBg ? "Какво казваш:" : "What to say:") + "</span><span>" + escapeHtml(step.whatToSay) + "</span></div>");
  }
  return (
    '<article class="step-card" data-step-idx="' + index + '" data-step-id="' + escapeHtml(step.id) + '" data-done="false">' +
    '<div class="step-top"><span class="step-num">' + (isBg ? "Стъпка " + step.order + " от " + total : "Step " + step.order + " of " + total) + '</span>' +
    '<button type="button" class="check-btn" data-toggle-done aria-pressed="false">' + ICON.check + "<span>" + (isBg ? "Готово" : "Done") + "</span></button></div>" +
    (step.imageUrl
      ? '<div class="photo-wrap"><img src="' + escapeHtml(step.imageUrl) + '" alt="' + escapeHtml(step.title) + '" loading="lazy"><span class="tap-badge">' + step.order + "</span></div>"
      : "") +
    '<h2 class="step-title">' + escapeHtml(step.title) + "</h2>" +
    '<p class="step-inst">' + escapeHtml(step.instruction) + "</p>" +
    (cues.length ? '<div class="cues">' + cues.join("") + "</div>" : "") +
    (step.warningText
      ? '<div class="warn-pill">' + ICON.alert + "<span>" + escapeHtml(step.warningText) + "</span></div>"
      : "") +
    "</article>"
  );
}

export function renderViewer(sop: SopDetail, shareLink: string): string {
  const isBg = sop.language.toLowerCase().startsWith("bg");
  const total = Math.max(1, sop.steps.length);
  const safeLink = JSON.stringify(shareLink).replace(/</g, "\\u003c");
  const script = [
    "(function(){",
    "var shareUrl=" + safeLink + ";",
    "var cards=Array.prototype.slice.call(document.querySelectorAll('.step-card'));",
    "var fill=document.getElementById('progress-fill'),label=document.getElementById('progress-label');",
    "var modeOne=document.getElementById('mode-one'),modeAll=document.getElementById('mode-all');",
    "var singleNav=document.getElementById('single-nav'),prevBtn=document.getElementById('prev-step'),nextBtn=document.getElementById('next-step');",
    "var isBg=" + (isBg ? "true" : "false") + ",singleMode=false,idx=0;",
    "function updateProgress(){var done=cards.filter(function(c){return c.getAttribute('data-done')==='true';}).length;var pct=Math.round((done/Math.max(1,cards.length))*100);if(fill)fill.style.width=pct+'%';if(label)label.textContent=done+' / '+cards.length+(isBg?' готови':' done');}",
    "function applyMode(){cards.forEach(function(c,i){c.hidden=singleMode&&i!==idx;});if(singleNav)singleNav.hidden=!singleMode;if(modeOne)modeOne.setAttribute('aria-pressed',singleMode?'true':'false');if(modeAll)modeAll.setAttribute('aria-pressed',singleMode?'false':'true');if(prevBtn)prevBtn.disabled=idx===0;if(nextBtn)nextBtn.disabled=idx>=cards.length-1;}",
    "if(modeOne)modeOne.addEventListener('click',function(){singleMode=true;applyMode();});",
    "if(modeAll)modeAll.addEventListener('click',function(){singleMode=false;applyMode();});",
    "if(prevBtn)prevBtn.addEventListener('click',function(){if(idx>0){idx--;applyMode();window.scrollTo({top:0,behavior:'smooth'});}});",
    "if(nextBtn)nextBtn.addEventListener('click',function(){if(idx<cards.length-1){idx++;applyMode();window.scrollTo({top:0,behavior:'smooth'});}});",
    "cards.forEach(function(card){var btn=card.querySelector('[data-toggle-done]');if(!btn)return;btn.addEventListener('click',function(){var next=card.getAttribute('data-done')!=='true';card.setAttribute('data-done',next?'true':'false');btn.setAttribute('aria-pressed',next?'true':'false');updateProgress();});});",
    "var shareBtn=document.getElementById('share-btn');if(shareBtn)shareBtn.addEventListener('click',function(){var span=shareBtn.querySelector('span');var orig=span.textContent;if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(shareUrl).then(function(){span.textContent=isBg?'Копирано':'Copied';setTimeout(function(){span.textContent=orig;},2000);}).catch(function(){});}});",
    "updateProgress();applyMode();",
    "})();",
  ].join("");

  return (
    '<!doctype html><html lang="' + escapeHtml(sop.language) + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" + escapeHtml(sop.title) + " — StepSnap</title>" +
    '<meta name="description" content="' + escapeHtml(sop.summary) + '">' +
    FONTS + "<style>" + CSS + "</style></head><body>" +
    '<main class="shell">' +
    '<header class="topbar">' +
    '<a class="brand" href="/' + (isBg ? "?lang=bg" : "") + '"><span class="brand-dot">SS</span><span>StepSnap</span></a>' +
    '<div class="seg" role="group" aria-label="' + (isBg ? "Изглед" : "View mode") + '">' +
    '<button type="button" id="mode-one" aria-pressed="false">' + (isBg ? "1 стъпка" : "1 step") + "</button>" +
    '<button type="button" id="mode-all" aria-pressed="true">' + (isBg ? "Всички стъпки" : "All steps") + "</button>" +
    "</div></header>" +
    '<section class="hero">' +
    '<div class="meta-row">' +
    '<span class="pill pill-accent">' + escapeHtml(sop.folder) + "</span>" +
    '<span class="pill">' + total + (isBg ? " стъпки" : " steps") + "</span>" +
    '<span class="pill">~' + sop.estimatedMinutes + (isBg ? " мин" : " min") + "</span>" +
    "</div>" +
    "<h1>" + escapeHtml(sop.title) + "</h1>" +
    (sop.summary ? '<p class="summary">' + escapeHtml(sop.summary) + "</p>" : "") +
    '<div class="progress-wrap"><div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div><span class="progress-label" id="progress-label">0 / ' + total + (isBg ? " готови" : " done") + "</span></div>" +
    "</section>" +
    (sop.toolsRequired.length || sop.safetyWarnings.length
      ? '<section class="info-strip">' +
        (sop.toolsRequired.length
          ? '<div><p class="info-label">' + (isBg ? "Какво ти трябва" : "Tools required") + '</p><div class="chips">' + sop.toolsRequired.map((t) => '<span class="chip">' + escapeHtml(t) + "</span>").join("") + "</div></div>"
          : "") +
        (sop.safetyWarnings.length
          ? '<div><p class="info-label">' + (isBg ? "Важно за безопасност" : "Safety notes") + '</p><ul class="warn-list">' + sop.safetyWarnings.map((w) => "<li>" + escapeHtml(w) + "</li>").join("") + "</ul></div>"
          : "") +
        "</section>"
      : "") +
    '<section class="steps">' + sop.steps.map((s, i) => renderStep(s, total, isBg, i)).join("") + "</section>" +
    '<nav class="single-nav" id="single-nav" hidden><button type="button" class="btn-back" id="prev-step">' + ICON.arrowLeft + "<span>" + (isBg ? "Назад" : "Back") + '</span></button><button type="button" class="btn-next" id="next-step"><span>' + (isBg ? "Напред" : "Next") + "</span>" + ICON.arrowRight + "</button></nav>" +
    '<footer class="foot"><span>StepSnap</span><button type="button" class="share-btn" id="share-btn">' + ICON.share + "<span>" + (isBg ? "Копирай линка" : "Copy link") + "</span></button></footer>" +
    "</main><script>" + script + "</script></body></html>"
  );
}

export function renderNotFound(): string {
  return (
    '<!doctype html><html lang="bg"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Не е намерено — StepSnap</title>' +
    FONTS + "<style>" + CSS + "</style></head><body>" +
    '<main class="shell" style="text-align:center;padding-top:80px"><h1>Страницата не е намерена</h1><p class="summary" style="margin:12px auto 24px">Линкът може да е стар или изтрит.</p><a class="btn-next" href="/?lang=bg" style="text-decoration:none">Към началото</a></main></body></html>'
  );
}