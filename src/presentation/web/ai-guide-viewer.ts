import type { AiGuideCategory, AiGuideView } from "../../domain/ai-guide.js";
import { escapeHtml } from "./viewer.js";

const LABELS = {
  bg: {
    skip: "Към съдържанието",
    eyebrow: "Научи AI",
    simpleMode: "Лесен режим",
    listen: "Чуй на глас",
    stop: "Спри гласа",
    step: "Стъпка",
    of: "от",
    allSteps: "Всички стъпки",
    phrase: "Какво да кажеш или напишеш",
    copy: "Копирай фразата",
    copied: "Копирано!",
    copyFailed: "Маркирай текста и го копирай ръчно.",
    tip: "Съвет",
    tap: "Натисни",
    back: "Назад",
    next: "Напред",
    finish: "Готово",
    doneTitle: "Браво! Урокът е завършен.",
    doneText: "Можеш да го повториш когато поискаш или да пробваш друг урок.",
    restart: "Започни отначало",
    practice: "Пробвай сега",
    practiceLead: "Напиши или кажи нещо на AI и виж какво ще ти отговори.",
    yourQuestion: "Твоят въпрос към AI",
    mic: "Кажи с глас",
    micStop: "Спри записа",
    listening: "Слушам… говори сега.",
    send: "Изпрати на AI",
    sending: "AI мисли…",
    empty: "Първо напиши или кажи нещо.",
    failed: "Връзката не успя. Провери интернета и опитай пак.",
    aiAnswer: "Отговорът на AI",
    coach: "Съвет за теб",
    minutes: "мин",
    by: "От",
    home: "Всички уроци",
    categories: { voice: "Глас", photo: "Снимка", writing: "Писане", safety: "Безопасност", custom: "Урок" } as Record<AiGuideCategory, string>,
    levels: { starter: "За начинаещи", everyday: "За всеки ден" },
  },
  en: {
    skip: "Skip to content",
    eyebrow: "Learn AI",
    simpleMode: "Simple mode",
    listen: "Listen",
    stop: "Stop voice",
    step: "Step",
    of: "of",
    allSteps: "All steps",
    phrase: "What to say or type",
    copy: "Copy the phrase",
    copied: "Copied!",
    copyFailed: "Select the text and copy it yourself.",
    tip: "Tip",
    tap: "Tap",
    back: "Back",
    next: "Next",
    finish: "Finish",
    doneTitle: "Well done! Lesson complete.",
    doneText: "You can repeat it any time or try another lesson.",
    restart: "Start again",
    practice: "Try it now",
    practiceLead: "Type or say something to the AI and see what it answers.",
    yourQuestion: "Your question to the AI",
    mic: "Say it aloud",
    micStop: "Stop recording",
    listening: "Listening… speak now.",
    send: "Send to AI",
    sending: "The AI is thinking…",
    empty: "Please type or say something first.",
    failed: "The connection failed. Check your internet and try again.",
    aiAnswer: "The AI answer",
    coach: "A tip for you",
    minutes: "min",
    by: "By",
    home: "All lessons",
    categories: { voice: "Voice", photo: "Photo", writing: "Writing", safety: "Safety", custom: "Lesson" } as Record<AiGuideCategory, string>,
    levels: { starter: "For beginners", everyday: "Everyday" },
  },
};

const CSS = [
  ":root{--paper:#F7F5F0;--surface:#FFFFFF;--border:#E4E2DC;--ink:#18181B;--muted:#52525B;--accent:#D94E1F;--accent-press:#B83E15;--accent-soft:#FBE9E1;--success:#15803D;--warn:#B45309;--warn-bg:#FEF3C7;--sans:'Plus Jakarta Sans',sans-serif;--mono:'JetBrains Mono',ui-monospace,monospace}",
  "*,*::before,*::after{box-sizing:border-box}",
  "html{-webkit-text-size-adjust:100%}",
  "body{margin:0;background-color:var(--paper);color:var(--ink);font:400 18px/1.55 var(--sans);background-image:linear-gradient(rgba(228,226,220,.55) 1px,transparent 1px);background-size:100% 32px}",
  ":focus-visible{outline:3px solid var(--accent);outline-offset:3px;border-radius:4px}",
  "[hidden]{display:none!important}",
  ".skip{position:absolute;left:-999px;top:8px;background:var(--ink);color:#fff;padding:8px 12px}",
  ".skip:focus{left:8px;z-index:10}",
  ".topbar{position:sticky;top:0;z-index:5;background:var(--paper);border-bottom:1px solid var(--border)}",
  ".topbar-in{max-width:760px;margin:0 auto;padding:10px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px}",
  ".brand{display:flex;align-items:center;gap:8px;font-weight:800;text-decoration:none;color:var(--ink);font-size:17px}",
  ".brand-mark{width:28px;height:28px;border-radius:5px;background:var(--ink);color:#fff;font:700 11px/28px var(--mono);text-align:center}",
  ".toggle{display:inline-flex;align-items:center;gap:10px;font-weight:700;font-size:16px;cursor:pointer;min-height:48px;padding:4px 6px}",
  ".toggle input{position:absolute;opacity:0;width:1px;height:1px}",
  ".switch{width:56px;height:32px;border-radius:16px;background:#A1A1AA;border:2px solid var(--ink);position:relative;flex:none;transition:background-color 180ms ease-out}",
  ".switch::after{content:'';position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform 180ms ease-out}",
  ".toggle input:checked+.switch{background:var(--success)}",
  ".toggle input:checked+.switch::after{transform:translateX(24px)}",
  ".toggle input:focus-visible+.switch{outline:3px solid var(--accent);outline-offset:3px}",
  "main{max-width:760px;margin:0 auto;padding:24px 16px 48px}",
  ".eyebrow{font:700 13px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--accent-press);margin:0 0 12px}",
  "h1{font-size:clamp(28px,6vw,40px);line-height:1.12;letter-spacing:-.02em;margin:0 0 10px;font-weight:800}",
  ".subtitle{color:var(--muted);font-size:19px;margin:0 0 12px}",
  ".meta{font:500 14px/1.5 var(--mono);color:var(--muted);margin:0 0 20px}",
  ".progress-row{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:8px}",
  ".progress-label{font-weight:800;font-size:20px}",
  ".bar{height:12px;background:#E4E2DC;border-radius:6px;overflow:hidden;margin-bottom:20px}",
  ".bar span{display:block;height:100%;background:var(--accent);transition:width 220ms ease-out}",
  ".steps{list-style:none;margin:0;padding:0;display:grid;gap:20px}",
  ".step{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:20px;box-shadow:4px 4px 0 var(--border)}",
  ".step-no{font:700 14px/1 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--accent-press);margin:0 0 8px}",
  ".step h2{font-size:24px;line-height:1.2;margin:0 0 12px;font-weight:800}",
  ".instruction{font-size:20px;margin:0 0 16px}",
  ".btn{appearance:none;border:2px solid var(--ink);background:var(--surface);color:var(--ink);font:700 18px/1.2 var(--sans);padding:12px 18px;border-radius:10px;cursor:pointer;min-height:56px;display:inline-flex;align-items:center;justify-content:center;gap:10px;text-decoration:none;transition:transform 160ms ease-out,background-color 160ms ease-out}",
  ".btn:hover{background:#EFECE5}",
  ".btn:active{transform:translateY(1px)}",
  ".btn:disabled{opacity:.55;cursor:default}",
  ".btn-primary{background:var(--accent);border-color:var(--accent);color:#fff}",
  ".btn-primary:hover{background:var(--accent-press)}",
  ".btn-listen{margin-bottom:16px}",
  ".phrase{background:var(--warn-bg);border:2px solid #E7C98A;border-left:8px solid var(--warn);border-radius:10px;padding:16px;margin:0 0 12px}",
  ".phrase-label{display:block;font:700 13px/1.2 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:#7C3A06;margin-bottom:8px}",
  ".phrase-text{font-size:21px;font-weight:600;margin:0 0 12px;color:var(--ink)}",
  ".tip{margin:12px 0 0;font-size:18px;color:var(--ink)}",
  ".tip b{color:var(--success)}",
  ".hint{display:inline-block;margin-top:10px;font:700 14px/1 var(--mono);border:1px dashed var(--muted);border-radius:6px;padding:8px 10px;color:var(--ink)}",
  ".nav{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:24px}",
  ".nav .btn{font-size:22px;min-height:72px}",
  ".done{background:var(--surface);border:2px solid var(--success);border-radius:12px;padding:24px;text-align:center}",
  ".done h2{font-size:28px;margin:0 0 8px;color:var(--success)}",
  ".done p{font-size:20px;margin:0 0 20px}",
  ".practice{margin-top:32px;background:var(--surface);border:2px solid var(--ink);border-radius:12px;padding:20px}",
  ".practice h2{font-size:26px;margin:0 0 6px}",
  ".practice .lead{color:var(--muted);font-size:18px;margin:0 0 16px}",
  "label.field{display:block;font-weight:700;font-size:18px;margin-bottom:8px}",
  "textarea{width:100%;min-height:120px;font:500 20px/1.45 var(--sans);color:var(--ink);background:var(--paper);border:2px solid var(--muted);border-radius:10px;padding:12px;resize:vertical}",
  ".practice-actions{display:grid;gap:12px;margin-top:12px}",
  ".practice-actions .btn-primary{font-size:22px;min-height:68px}",
  ".status{min-height:24px;margin:10px 0 0;font-size:17px;color:var(--muted)}",
  ".answer{margin-top:16px;border-top:1px solid var(--border);padding-top:16px}",
  ".answer h3{font-size:18px;margin:0 0 8px;color:var(--accent-press)}",
  ".answer p{font-size:20px;margin:0 0 14px;white-space:pre-wrap}",
  ".coach{background:#DCFCE7;border-left:8px solid var(--success);border-radius:8px;padding:12px 14px;font-size:18px}",
  ".coach b{color:var(--success)}",
  ".footer-link{display:inline-block;margin-top:28px;font-weight:700;color:var(--accent-press);min-height:44px}",
  "body.simple .step h2{font-size:28px}",
  "body.simple .instruction{font-size:23px}",
  "body.simple .phrase-text{font-size:24px}",
  "body.simple .step{padding:24px 20px}",
  "body.simple .subtitle{font-size:20px}",
  "@media (min-width:640px){.practice-actions{grid-template-columns:auto 1fr}.step{padding:24px}}",
  "@media (prefers-reduced-motion:reduce){*{transition:none!important}}",
].join("");

function jsonForScript(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

export function renderAiGuide(guide: AiGuideView): string {
  const e = escapeHtml;
  const lang = guide.language.toLowerCase().startsWith("bg") ? "bg" : "en";
  const t = LABELS[lang];
  const total = guide.steps.length;
  const speechLang = lang === "bg" ? "bg-BG" : guide.language || "en-US";

  const steps = guide.steps
    .map((s, i) => {
      const phrase = s.sayOrType
        ? '<div class="phrase"><span class="phrase-label">' + t.phrase + '</span><p class="phrase-text" id="phrase-' + i + '">„' + e(s.sayOrType) + "“</p>" +
          '<button type="button" class="btn" data-copy="' + i + '">' + t.copy + "</button></div>"
        : "";
      return (
        '<li class="step" data-step="' + i + '">' +
        '<p class="step-no">' + t.step + " " + (i + 1) + " " + t.of + " " + total + "</p>" +
        "<h2>" + e(s.title) + "</h2>" +
        '<p class="instruction">' + e(s.instruction) + "</p>" +
        '<button type="button" class="btn btn-listen" data-listen="' + i + '" hidden>🔊 ' + t.listen + "</button>" +
        phrase +
        (s.buttonHint ? '<span class="hint">' + t.tap + ": " + e(s.buttonHint) + "</span>" : "") +
        (s.tip ? '<p class="tip"><b>' + t.tip + ":</b> " + e(s.tip) + "</p>" : "") +
        "</li>"
      );
    })
    .join("");

  const data = {
    guideId: guide.id,
    language: guide.language,
    speechLang,
    labels: { listen: t.listen, stop: t.stop, step: t.step, of: t.of, allSteps: t.allSteps, copied: t.copied, copy: t.copy, copyFailed: t.copyFailed, next: t.next, finish: t.finish, mic: t.mic, micStop: t.micStop, listening: t.listening, send: t.send, sending: t.sending, empty: t.empty, failed: t.failed },
    steps: guide.steps.map((s) => ({ title: s.title, instruction: s.instruction, sayOrType: s.sayOrType, tip: s.tip })),
    phraseLabel: t.phrase,
    tipLabel: t.tip,
  };

  return (
    '<!doctype html><html lang="' + e(guide.language) + '"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
    '<meta name="theme-color" content="#F7F5F0"><meta name="description" content="' + e(guide.subtitle) + '">' +
    "<title>" + e(guide.title) + " · StepSnap " + t.eyebrow + "</title>" +
    '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">' +
    "<style>" + CSS + "</style></head><body class=\"simple\">" +
    '<a class="skip" href="#main">' + t.skip + "</a>" +
    '<header class="topbar"><div class="topbar-in">' +
    '<a class="brand" href="/"><span class="brand-mark" aria-hidden="true">SS</span><span>StepSnap</span></a>' +
    '<label class="toggle"><span>' + t.simpleMode + '</span><input type="checkbox" id="simple-toggle" checked><span class="switch" aria-hidden="true"></span></label>' +
    "</div></header>" +
    '<main id="main">' +
    '<p class="eyebrow">' + t.eyebrow + " · " + e(t.categories[guide.category]) + "</p>" +
    "<h1>" + e(guide.title) + "</h1>" +
    '<p class="subtitle">' + e(guide.subtitle) + "</p>" +
    '<p class="meta">' + e(t.levels[guide.difficulty]) + " · " + guide.estimatedMinutes + " " + t.minutes + " · " + t.by + " " + e(guide.createdBy) + "</p>" +
    '<div class="progress-row"><span class="progress-label" id="progress-label" aria-live="polite">' + t.step + " 1 " + t.of + " " + total + "</span></div>" +
    '<div class="bar" aria-hidden="true"><span id="progress-bar" style="width:' + Math.round(100 / Math.max(1, total)) + '%"></span></div>' +
    '<ol class="steps" id="steps">' + steps + "</ol>" +
    '<div class="done" id="done" hidden tabindex="-1"><h2>' + t.doneTitle + "</h2><p>" + t.doneText + '</p><button type="button" class="btn" id="restart">' + t.restart + "</button></div>" +
    '<nav class="nav" id="step-nav" aria-label="' + t.step + '"><button type="button" class="btn" id="back" disabled>← ' + t.back + '</button><button type="button" class="btn btn-primary" id="next">' + t.next + " →</button></nav>" +
    '<section class="practice" aria-labelledby="practice-h">' +
    '<h2 id="practice-h">' + t.practice + '</h2><p class="lead">' + t.practiceLead + "</p>" +
    '<form id="practice-form" novalidate><label class="field" for="practice-input">' + t.yourQuestion + "</label>" +
    '<textarea id="practice-input" maxlength="2000">' + e(guide.steps[0]?.sayOrType ?? "") + "</textarea>" +
    '<div class="practice-actions"><button type="button" class="btn" id="mic" hidden>🎤 ' + t.mic + '</button><button type="submit" class="btn btn-primary" id="send">' + t.send + "</button></div>" +
    '<p class="status" id="practice-status" role="status" aria-live="polite"></p></form>' +
    '<div class="answer" id="answer" hidden tabindex="-1"><h3>' + t.aiAnswer + '</h3><p id="answer-reply"></p><div class="coach"><b>' + t.coach + ':</b> <span id="answer-tip"></span></div>' +
    '<button type="button" class="btn btn-listen" id="listen-answer" hidden style="margin-top:12px">🔊 ' + t.listen + "</button></div>" +
    "</section>" +
    '<a class="footer-link" href="/#learn-ai">← ' + t.home + "</a>" +
    "</main>" +
    '<script type="application/json" id="guide-data">' + jsonForScript(data) + "</script>" +
    "<script>" + CLIENT_JS + "</script>" +
    "</body></html>"
  );
}

const CLIENT_JS = [
  "(function(){",
  "var data=JSON.parse(document.getElementById('guide-data').textContent);",
  "var L=data.labels,steps=data.steps,total=steps.length;",
  "var items=Array.prototype.slice.call(document.querySelectorAll('.step'));",
  "var body=document.body,toggle=document.getElementById('simple-toggle');",
  "var label=document.getElementById('progress-label'),bar=document.getElementById('progress-bar');",
  "var back=document.getElementById('back'),next=document.getElementById('next'),nav=document.getElementById('step-nav'),done=document.getElementById('done');",
  "var input=document.getElementById('practice-input'),statusEl=document.getElementById('practice-status');",
  "var current=0,finished=false,simple=true,lastPhrase=input.value;",
  "try{var saved=localStorage.getItem('stepsnap-simple-mode');if(saved==='off')simple=false;}catch(e){}",
  "var synth=window.speechSynthesis;",
  "function speak(text,btn){",
  "if(!synth||!text)return;",
  "if(synth.speaking){synth.cancel();resetListenButtons();if(btn&&btn.getAttribute('data-speaking')==='1'){btn.removeAttribute('data-speaking');return;}}",
  "var u=new SpeechSynthesisUtterance(text);u.lang=data.speechLang;u.rate=0.85;u.pitch=1;",
  "var voices=synth.getVoices?synth.getVoices():[];",
  "for(var i=0;i<voices.length;i++){if(voices[i].lang&&voices[i].lang.replace('_','-').toLowerCase().indexOf(data.speechLang.slice(0,2).toLowerCase())===0){u.voice=voices[i];break;}}",
  "if(btn){btn.setAttribute('data-speaking','1');btn.textContent='■ '+L.stop;}",
  "u.onend=u.onerror=function(){if(btn){btn.removeAttribute('data-speaking');btn.textContent='🔊 '+L.listen;}};",
  "synth.speak(u);}",
  "function resetListenButtons(){var bs=document.querySelectorAll('[data-speaking]');for(var i=0;i<bs.length;i++){bs[i].removeAttribute('data-speaking');bs[i].textContent='🔊 '+L.listen;}}",
  "function stepText(i){var s=steps[i];var parts=[L.step+' '+(i+1)+'. '+s.title+'.',s.instruction];if(s.sayOrType)parts.push(data.phraseLabel+': '+s.sayOrType+'.');if(s.tip)parts.push(data.tipLabel+': '+s.tip);return parts.join(' ');}",
  "if(synth&&window.SpeechSynthesisUtterance){var lb=document.querySelectorAll('[data-listen],#listen-answer');for(var k=0;k<lb.length;k++)lb[k].hidden=false;}",
  "document.addEventListener('click',function(ev){",
  "var t=ev.target.closest?ev.target.closest('button'):null;if(!t)return;",
  "if(t.hasAttribute('data-listen')){speak(stepText(Number(t.getAttribute('data-listen'))),t);}",
  "if(t.id==='listen-answer'){speak(document.getElementById('answer-reply').textContent+'. '+document.getElementById('answer-tip').textContent,t);}",
  "if(t.hasAttribute('data-copy')){copyPhrase(Number(t.getAttribute('data-copy')),t);}",
  "});",
  "function copyPhrase(i,btn){var text=steps[i].sayOrType||'';",
  "function ok(){btn.textContent='✓ '+L.copied;setTimeout(function(){btn.textContent=L.copy;},2000);}",
  "function fallback(){var ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var done=false;try{done=document.execCommand('copy');}catch(e){}document.body.removeChild(ta);if(done)ok();else statusEl.textContent=L.copyFailed;}",
  "if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(ok,fallback);}else fallback();}",
  "function prefill(i){var p=steps[i]&&steps[i].sayOrType;if(p&&(input.value===''||input.value===lastPhrase)){input.value=p;lastPhrase=p;}else if(!p&&input.value===lastPhrase){input.value='';lastPhrase='';}}",
  "function render(){",
  "body.classList.toggle('simple',simple);toggle.checked=simple;",
  "if(synth)synth.cancel();resetListenButtons();",
  "if(!simple){items.forEach(function(el){el.hidden=false;});done.hidden=true;nav.hidden=true;label.textContent=L.allSteps+' ('+total+')';bar.style.width='100%';return;}",
  "nav.hidden=false;",
  "items.forEach(function(el,i){el.hidden=finished||i!==current;});",
  "done.hidden=!finished;",
  "if(finished){label.textContent=L.finish;bar.style.width='100%';back.disabled=false;next.hidden=true;return;}",
  "next.hidden=false;back.disabled=current===0;",
  "label.textContent=L.step+' '+(current+1)+' '+L.of+' '+total;",
  "bar.style.width=Math.round(((current+1)/total)*100)+'%';",
  "next.textContent=(current===total-1?L.finish:L.next)+' →';}",
  "function go(delta){if(synth)synth.cancel();",
  "if(delta>0){if(current===total-1){finished=true;}else{current++;}}",
  "else{if(finished){finished=false;}else if(current>0){current--;}}",
  "render();if(!finished)prefill(current);",
  "var target=finished?done:items[current];if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});window.scrollTo({top:0,behavior:'smooth'});}}",
  "next.addEventListener('click',function(){go(1);});",
  "back.addEventListener('click',function(){go(-1);});",
  "document.getElementById('restart').addEventListener('click',function(){finished=false;current=0;render();prefill(0);});",
  "toggle.addEventListener('change',function(){simple=toggle.checked;finished=false;try{localStorage.setItem('stepsnap-simple-mode',simple?'on':'off');}catch(e){}render();});",
  "var form=document.getElementById('practice-form'),send=document.getElementById('send');",
  "form.addEventListener('submit',function(ev){ev.preventDefault();",
  "var prompt=input.value.trim();if(!prompt){statusEl.textContent=L.empty;input.focus();return;}",
  "send.disabled=true;statusEl.textContent=L.sending;",
  "var payload={prompt:prompt,guideId:data.guideId,language:data.language};if(simple&&!finished)payload.stepNumber=current+1;",
  "fetch('/api/v1/ai-guides/practice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})",
  ".then(function(r){if(!r.ok)throw new Error('bad');return r.json();})",
  ".then(function(res){statusEl.textContent='';var box=document.getElementById('answer');document.getElementById('answer-reply').textContent=res.reply||'';document.getElementById('answer-tip').textContent=res.coachingTip||'';box.hidden=false;box.focus({preventScroll:true});})",
  ".catch(function(){statusEl.textContent=L.failed;})",
  ".then(function(){send.disabled=false;});});",
  "var SR=window.SpeechRecognition||window.webkitSpeechRecognition,mic=document.getElementById('mic'),rec=null;",
  "if(SR){mic.hidden=false;mic.addEventListener('click',function(){",
  "if(rec){rec.stop();return;}",
  "rec=new SR();rec.lang=data.speechLang;rec.interimResults=false;rec.maxAlternatives=1;",
  "rec.onresult=function(e){var text=e.results&&e.results[0]&&e.results[0][0]?e.results[0][0].transcript:'';if(text){input.value=text;lastPhrase='';}};",
  "rec.onerror=function(){};",
  "rec.onend=function(){rec=null;mic.textContent='🎤 '+L.mic;if(statusEl.textContent===L.listening)statusEl.textContent='';};",
  "try{rec.start();mic.textContent='■ '+L.micStop;statusEl.textContent=L.listening;}catch(e){rec=null;}});}",
  "render();",
  "})();",
].join("");
