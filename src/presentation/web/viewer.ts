import type { SopDetail } from "../../domain/sop.js";

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch] ?? ch);
}

interface ViewerLabels {
  steps: string;
  tools: string;
  safety: string;
  caution: string;
  minutes: string;
  progress: string;
  runMode: string;
  reset: string;
  print: string;
  sticker: string;
  stickerHint: string;
  downloadQr: string;
  done: string;
  of: string;
  skip: string;
}

const LABELS: Record<string, ViewerLabels> = {
  bg: {
    steps: "Стъпки",
    tools: "Какво ти трябва",
    safety: "Безопасност",
    caution: "Внимание",
    minutes: "мин",
    progress: "Изпълнени стъпки",
    runMode: "Режим изпълнение",
    reset: "Нулирай",
    print: "Печат",
    sticker: "QR стикер",
    stickerHint: "Изрежи по пунктира и залепи до работното място. Сканирай с телефона, за да отвориш ръководството.",
    downloadQr: "Изтегли QR",
    done: "Всички стъпки са изпълнени",
    of: "от",
    skip: "Към съдържанието",
  },
  en: {
    steps: "Steps",
    tools: "What you need",
    safety: "Safety",
    caution: "Caution",
    minutes: "min",
    progress: "Steps completed",
    runMode: "Run mode",
    reset: "Reset",
    print: "Print",
    sticker: "QR sticker",
    stickerHint: "Cut along the dashed line and stick it next to the workstation. Scan with a phone to open this guide.",
    downloadQr: "Download QR",
    done: "All steps completed",
    of: "of",
    skip: "Skip to content",
  },
};
const CSS = [
":root{--paper:#F7F5F0;--surface:#FFFFFF;--border:#E4E2DC;--ink:#18181B;--muted:#52525B;--accent:#D94E1F;--accent-press:#B83E15;--success:#15803D;--warn:#B45309;--warn-bg:#FEF3C7;--sans:'Plus Jakarta Sans',sans-serif;--mono:'JetBrains Mono',ui-monospace,monospace}",
"*,*::before,*::after{box-sizing:border-box}",
"html{-webkit-text-size-adjust:100%}",
"body{margin:0;background-color:var(--paper);color:var(--ink);font:400 16px/1.55 var(--sans);background-image:linear-gradient(rgba(228,226,220,.55) 1px,transparent 1px);background-size:100% 32px}",
":focus-visible{outline:3px solid var(--accent);outline-offset:2px;border-radius:4px}",
".skip{position:absolute;left:-999px;top:8px;background:var(--ink);color:#fff;padding:8px 12px}",
".skip:focus{left:8px;z-index:10}",
".topbar{position:sticky;top:0;z-index:5;background:var(--paper);border-bottom:1px solid var(--border)}",
".topbar-in{max-width:760px;margin:0 auto;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px}",
".brand{display:flex;align-items:center;gap:8px;font-weight:800;letter-spacing:-.01em;text-decoration:none;color:var(--ink)}",
".brand-mark{width:26px;height:26px;border-radius:5px;background:var(--ink);color:#fff;font:700 11px/26px var(--mono);text-align:center}",
".actions{display:flex;gap:8px;flex-wrap:wrap}",
".btn{appearance:none;border:1px solid var(--ink);background:var(--surface);color:var(--ink);font:600 14px/1 var(--sans);padding:10px 12px;border-radius:6px;cursor:pointer;min-height:40px;display:inline-flex;align-items:center;gap:6px;text-decoration:none;transition:transform 160ms ease-out,background-color 160ms ease-out}",
".btn:hover{background:#EFECE5}",
".btn:active{transform:translateY(1px)}",
".btn[aria-pressed='true'],.btn-primary{background:var(--accent);border-color:var(--accent);color:#fff}",
".btn[aria-pressed='true']:hover,.btn-primary:hover{background:var(--accent-press)}",
"main{max-width:760px;margin:0 auto;padding:24px 16px 128px}",
".eyebrow{font:700 12px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin:0 0 12px}",
"h1{font-size:clamp(28px,6vw,40px);line-height:1.1;letter-spacing:-.025em;margin:0 0 12px;font-weight:800}",
".summary{color:var(--muted);font-size:17px;margin:0 0 16px;max-width:60ch}",
".meta{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 24px;padding:0;list-style:none}",
".meta li{font:500 12px/1 var(--mono);border:1px solid var(--border);background:var(--surface);padding:7px 9px;border-radius:4px;color:var(--muted)}",
".panel{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:16px;margin:0 0 16px}",
".panel h2,.steps-head h2{font:700 12px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;margin:0 0 12px;color:var(--muted)}",
".tools{list-style:none;margin:0;padding:0;display:grid;gap:8px}",
".tools li{display:flex;gap:10px;align-items:flex-start}",
".tools li::before{content:'';flex:none;width:14px;height:14px;margin-top:5px;border:1.5px solid var(--ink);border-radius:2px}",
".safety{background:var(--warn-bg);border-color:#F1D58A;border-left:5px solid var(--warn)}",
".safety h2{color:var(--warn)}",
".safety ul{margin:0;padding-left:20px;color:#7C3A06;font-weight:500}",
".safety li+li{margin-top:6px}",
".steps-head{display:flex;justify-content:space-between;align-items:baseline;margin:28px 0 12px}",
".steps-head h2{margin:0}",
".count{font:500 12px/1 var(--mono);color:var(--muted)}",
"ol.steps{list-style:none;margin:0;padding:0;display:grid;gap:14px}",
".step{position:relative;background:var(--surface);border:1px solid var(--border);border-radius:8px;box-shadow:3px 3px 0 var(--border);overflow:hidden;transition:box-shadow 200ms ease-out}",
".step.critical{border-left:5px solid var(--warn)}",
".step-img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-bottom:1px solid var(--border);background:#EFECE5}",
".step-body{display:grid;grid-template-columns:52px 1fr;gap:12px;padding:16px 16px 12px 12px}",
".step-no{font:700 22px/1 var(--mono);color:var(--ink);letter-spacing:-.04em;padding-top:2px}",
".step h3{margin:0 0 6px;font-size:18px;line-height:1.3;letter-spacing:-.01em}",
".step p{margin:0;color:var(--muted)}",
".time{font:500 11px/1 var(--mono);color:#71717A;margin-left:8px;vertical-align:middle}",
".warn{margin-top:12px;background:var(--warn-bg);color:#7C3A06;border-radius:6px;padding:10px 12px;font-size:14.5px}",
".warn strong{color:var(--warn)}",
".check{margin-top:10px;display:inline-flex;align-items:center;gap:10px;cursor:pointer;font:700 13px/1 var(--mono);min-height:44px;padding-right:8px}",
".check input{position:absolute;opacity:0;width:1px;height:1px}",
".box{width:26px;height:26px;border:2px solid var(--ink);border-radius:4px;display:grid;place-items:center;background:var(--surface);transition:background-color 160ms ease-out}",
".box svg{width:16px;height:16px;stroke:#fff;stroke-width:3;fill:none;opacity:0;transform:scale(.6);transition:opacity 160ms ease-out,transform 160ms ease-out}",
".check input:focus-visible+.box{outline:3px solid var(--accent);outline-offset:2px}",
".check input:checked+.box{background:var(--success);border-color:var(--success)}",
".check input:checked+.box svg{opacity:1;transform:scale(1)}",
".step.done{box-shadow:3px 3px 0 #BBD9C5}",
".step.done h3{text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:var(--success)}",
".runbar{position:fixed;left:0;right:0;bottom:0;z-index:5;background:var(--ink);color:#fff;border-top:3px solid var(--accent)}",
".runbar-in{max-width:760px;margin:0 auto;padding:12px 16px calc(12px + env(safe-area-inset-bottom));display:grid;grid-template-columns:1fr auto;gap:8px 16px;align-items:center}",
".runbar .label{font:500 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:#D4D4D8;margin-bottom:5px}",
".runbar .value{font:700 14px/1.2 var(--mono)}",
".track{grid-column:1/-1;height:6px;background:#3F3F46;border-radius:3px;overflow:hidden}",
".fill{height:100%;width:0;background:#F97316;transition:width 240ms ease-out}",
".runbar .btn{background:transparent;color:#fff;border-color:#71717A}",
".runbar .btn:hover{background:#27272A}",
".runbar .btn[aria-pressed='true']{background:var(--accent);border-color:var(--accent)}",
".sticker-wrap{margin-top:32px}",
".sticker{position:relative;background:var(--surface);border:2px dashed var(--muted);border-radius:10px;padding:20px;display:grid;grid-template-columns:140px 1fr;gap:20px;align-items:center}",
".sticker img{width:140px;height:140px;display:block}",
".sticker .tag{font:700 11px/1 var(--mono);letter-spacing:.14em;color:var(--accent)}",
".sticker h2{font-size:20px;line-height:1.2;margin:8px 0;letter-spacing:-.015em}",
".sticker p{margin:0 0 12px;color:var(--muted);font-size:14.5px}",
".footer{margin-top:32px;font:500 12px/1.4 var(--mono);color:var(--muted);text-align:center;overflow-wrap:anywhere}",
"@media (min-width:640px){main{padding-top:36px}.step-body{grid-template-columns:64px 1fr;padding:20px 20px 14px}.step-no{font-size:26px}.tools{grid-template-columns:1fr 1fr}.sticker{grid-template-columns:180px 1fr}.sticker img{width:180px;height:180px}}",
"@media (max-width:400px){.sticker{grid-template-columns:1fr}.actions .lbl{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}",
"@media (prefers-reduced-motion:reduce){*{transition:none!important}}",
"@media print{@page{margin:14mm}body{background:#fff;background-image:none}.topbar,.runbar,.skip,.no-print,.check{display:none!important}main{padding:0;max-width:none}.step,.panel{box-shadow:none;break-inside:avoid}.step-img{max-height:220px}.sticker-wrap{break-inside:avoid}body.sticker-only main>*:not(.sticker-wrap){display:none!important}body.sticker-only .sticker-wrap{margin:0}}",
].join("");

const SCRIPT = [
"(function(){",
"var key='stepsnap:progress:'+document.documentElement.dataset.sop;",
"var boxes=[].slice.call(document.querySelectorAll('.step input[type=checkbox]'));",
"var fill=document.getElementById('fill');",
"var value=document.getElementById('progress-value');",
"var track=document.getElementById('track');",
"function load(){try{return JSON.parse(localStorage.getItem(key)||'[]')}catch(e){return []}}",
"function save(ids){try{localStorage.setItem(key,JSON.stringify(ids))}catch(e){}}",
"function render(){var done=0;boxes.forEach(function(b){b.closest('.step').classList.toggle('done',b.checked);if(b.checked)done++});",
"fill.style.width=(boxes.length?Math.round(done*100/boxes.length):0)+'%';",
"value.textContent=(done===boxes.length&&boxes.length)?value.dataset.done:(done+' '+value.dataset.of+' '+boxes.length);",
"track.setAttribute('aria-valuenow',String(done));}",
"var saved=load();",
"boxes.forEach(function(b){b.checked=saved.indexOf(b.value)!==-1;b.addEventListener('change',function(){save(boxes.filter(function(x){return x.checked}).map(function(x){return x.value}));render()})});",
"render();",
"document.getElementById('reset').addEventListener('click',function(){boxes.forEach(function(b){b.checked=false});save([]);render()});",
"var runBtn=document.getElementById('run-toggle');",
"runBtn.addEventListener('click',function(){var on=runBtn.getAttribute('aria-pressed')!=='true';runBtn.setAttribute('aria-pressed',String(on));if(on){var next=boxes.filter(function(b){return !b.checked})[0];if(next)next.closest('.step').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})}});",
"var sticker=document.getElementById('sticker');",
"var stickerBtn=document.getElementById('sticker-toggle');",
"stickerBtn.addEventListener('click',function(){var show=sticker.hidden;sticker.hidden=!show;stickerBtn.setAttribute('aria-expanded',String(show));if(show)sticker.scrollIntoView({block:'center'})});",
"document.getElementById('print').addEventListener('click',function(){document.body.classList.remove('sticker-only');window.print()});",
"document.getElementById('print-sticker').addEventListener('click',function(){document.body.classList.add('sticker-only');window.print()});",
"window.addEventListener('afterprint',function(){document.body.classList.remove('sticker-only')});",
"})();",
].join("");
function formatTimestamp(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

export function renderViewer(sop: SopDetail, shareLink: string): string {
  const t = LABELS[sop.language.slice(0, 2)] ?? LABELS.en!;
  const e = escapeHtml;
  const sopPath = "/api/v1/sops/" + encodeURIComponent(sop.id);

  const tools = sop.toolsRequired.length
    ? '<section class="panel" aria-labelledby="tools-h"><h2 id="tools-h">' + e(t.tools) + '</h2><ul class="tools">' +
      sop.toolsRequired.map((x) => "<li><span>" + e(x) + "</span></li>").join("") +
      "</ul></section>"
    : "";

  const safety = sop.safetyWarnings.length
    ? '<section class="panel safety" aria-labelledby="safety-h"><h2 id="safety-h">⚠ ' + e(t.safety) + "</h2><ul>" +
      sop.safetyWarnings.map((x) => "<li>" + e(x) + "</li>").join("") +
      "</ul></section>"
    : "";

  const steps = sop.steps
    .map((s) => {
      const no = String(s.order).padStart(2, "0");
      const img =
        s.imageUrl && /^\/uploads\/[A-Za-z0-9._-]+$/.test(s.imageUrl)
          ? '<img class="step-img" src="' + e(s.imageUrl) + '" alt="' + e(no + " · " + s.title) + '" loading="lazy" decoding="async">'
          : "";
      const warn = s.warningText ? '<div class="warn"><strong>' + e(t.caution) + ":</strong> " + e(s.warningText) + "</div>" : "";
      return (
        '<li class="step' + (s.isSafetyCritical ? " critical" : "") + '" id="' + e(s.id) + '">' + img +
        '<div class="step-body"><div class="step-no" aria-hidden="true">' + no + "</div><div>" +
        "<h3>" + e(s.title) + '<span class="time">' + formatTimestamp(s.timestampSec) + "</span></h3>" +
        "<p>" + e(s.instruction) + "</p>" + warn +
        '<label class="check"><input type="checkbox" value="' + e(s.id) + '" aria-label="' + e(no + " · " + s.title) + '"><span class="box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span aria-hidden="true">' + no + "</span></label>" +
        "</div></div></li>"
      );
    })
    .join("");

  return (
    '<!doctype html><html lang="' + e(sop.language.slice(0, 5)) + '" data-sop="' + e(sop.id) + '"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
    '<meta name="robots" content="noindex"><meta name="theme-color" content="#F7F5F0">' +
    "<title>" + e(sop.title) + " · StepSnap</title>" +
    '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">' +
    "<style>" + CSS + "</style></head><body>" +
    '<a class="skip" href="#content">' + e(t.skip) + "</a>" +
    '<header class="topbar"><div class="topbar-in"><a class="brand" href="/s/' + e(sop.shareToken) + '"><span class="brand-mark" aria-hidden="true">SS</span>StepSnap</a>' +
    '<div class="actions">' +
    '<button class="btn" id="sticker-toggle" type="button" aria-expanded="false" aria-controls="sticker"><span class="lbl">' + e(t.sticker) + '</span><span aria-hidden="true">▦</span></button>' +
    '<button class="btn" id="print" type="button"><span class="lbl">' + e(t.print) + '</span><span aria-hidden="true">⎙</span></button>' +
    "</div></div></header>" +
    '<main id="content">' +
    '<p class="eyebrow">' + e(sop.folder) + "</p>" +
    "<h1>" + e(sop.title) + "</h1>" +
    (sop.summary ? '<p class="summary">' + e(sop.summary) + "</p>" : "") +
    '<ul class="meta"><li>' + sop.steps.length + " " + e(t.steps.toLocaleLowerCase(sop.language)) + "</li><li>≈ " + sop.estimatedMinutes + " " + e(t.minutes) +
    "</li><li>" + e(sop.language.toUpperCase()) + "</li><li>SOP/" + e(sop.shareToken) + "</li></ul>" +
    safety + tools +
    '<div class="steps-head"><h2>' + e(t.steps) + '</h2><span class="count">' + String(sop.steps.length).padStart(2, "0") + "</span></div>" +
    '<ol class="steps">' + steps + "</ol>" +
    '<section class="sticker-wrap" id="sticker" hidden aria-label="' + e(t.sticker) + '"><div class="sticker">' +
    '<img src="' + sopPath + '/qr.svg" alt="QR: ' + e(shareLink) + '" width="180" height="180">' +
    '<div><div class="tag">STEPSNAP · ' + e(t.sticker.toLocaleUpperCase(sop.language)) + "</div><h2>" + e(sop.title) + "</h2><p>" + e(t.stickerHint) + "</p>" +
    '<div class="actions no-print"><a class="btn" href="' + sopPath + '/qr.png" download="stepsnap-' + e(sop.shareToken) + '-qr.png">' + e(t.downloadQr) + "</a>" +
    '<button class="btn btn-primary" id="print-sticker" type="button">' + e(t.print) + "</button></div></div></div></section>" +
    '<p class="footer">StepSnap · ' + e(shareLink) + "</p>" +
    "</main>" +
    '<div class="runbar" role="region" aria-label="' + e(t.progress) + '"><div class="runbar-in">' +
    '<div><div class="label">' + e(t.progress) + '</div><div class="value" id="progress-value" data-of="' + e(t.of) + '" data-done="' + e(t.done) + '" aria-live="polite"></div></div>' +
    '<div class="actions"><button class="btn" id="run-toggle" type="button" aria-pressed="false">' + e(t.runMode) + '</button><button class="btn" id="reset" type="button">' + e(t.reset) + "</button></div>" +
    '<div class="track" id="track" role="progressbar" aria-valuemin="0" aria-valuemax="' + sop.steps.length + '" aria-valuenow="0" aria-label="' + e(t.progress) + '"><div class="fill" id="fill"></div></div>' +
    "</div></div>" +
    "<script>" + SCRIPT + "<\/script></body></html>"
  );
}

export function renderNotFound(): string {
  return (
    '<!doctype html><html lang="bg"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ръководството не е намерено · StepSnap</title>' +
    '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F7F5F0;color:#18181B;font:16px/1.5 "Plus Jakarta Sans",sans-serif}main{max-width:420px;padding:24px;border-top:4px solid #D94E1F}h1{font-size:28px;margin:0 0 8px}p{color:#52525B;margin:0}</style></head>' +
    "<body><main><h1>Ръководството не е намерено</h1><p>Линкът е невалиден или ръководството е изтрито.</p><p lang=\"en\">The link is invalid or the guide was deleted.</p></main></body></html>"
  );
}
