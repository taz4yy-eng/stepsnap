import { LANG_LABELS, SUPPORTED_LANGS, UI_STRINGS, type TutorialSlide, type UiLang } from "./i18n.js";

export const FONTS =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap">' +
  "<link rel=\"icon\" type=\"image/svg+xml\" href=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%235B8CFF'/%3E%3Ctext x='16' y='22' text-anchor='middle' font-family='sans-serif' font-weight='800' font-size='18' fill='%23fff'%3ES%3C/text%3E%3C/svg%3E\">";

export const SITE_CSP =
  "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self' 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function safeJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

export function langHref(path: string, lang: UiLang): string {
  const sep = path.includes("?") ? "&" : "?";
  return path + sep + "lang=" + lang;
}

export const THEME_ICONS = {
  sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  help: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  globe: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  arrowLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
};

export const THEME_CSS = [
  ":root,html[data-theme='dark']{--bg:#0B0D10;--surface:#14181E;--elevated:#1C222B;--hairline:#2A313C;--ink:#F4F7FA;--muted:#A8B3C0;--accent:#5B8CFF;--accent-hover:#4A7CF5;--mint:#3EE0B0;--mint-ink:#3EE0B0;--mint-wash:rgba(62,224,176,.12);--accent-wash:#152238;--warn:#FBBF24;--warn-bg:rgba(251,191,36,.12);--shadow:0 1px 2px rgba(0,0,0,.35),0 14px 36px rgba(0,0,0,.32);--radius:22px;--font:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color-scheme:dark}",
  "html[data-theme='light']{--bg:#F4F6F8;--surface:#FFFFFF;--elevated:#EEF2F6;--hairline:#D9E0E8;--ink:#0E1216;--muted:#4B5563;--accent:#5B8CFF;--accent-hover:#4274EE;--mint:#3EE0B0;--mint-ink:#0D8A67;--mint-wash:rgba(62,224,176,.16);--accent-wash:#EAF1FF;--warn:#B45309;--warn-bg:#FEF3C7;--shadow:0 1px 2px rgba(14,18,22,.04),0 12px 30px rgba(14,18,22,.07);color-scheme:light}",
  "*,*::before,*::after{box-sizing:border-box}",
  "html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}",
  "body{margin:0;min-height:100dvh;background:var(--bg);color:var(--ink);font:500 16px/1.6 var(--font);-webkit-font-smoothing:antialiased;transition:background-color .2s ease-out,color .2s ease-out}",
  ":focus-visible{outline:2.5px solid var(--accent);outline-offset:3px;border-radius:12px}",
  ".skip{position:absolute;left:-999px;top:10px;background:var(--accent);color:#fff;padding:10px 14px;border-radius:12px;font-weight:700;text-decoration:none}",
  ".skip:focus{left:10px;z-index:100}",
  "a{color:var(--accent)}",
  ".topbar{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--hairline)}",
  ".topbar-in{max-width:1040px;margin:0 auto;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px}",
  ".topbar-narrow .topbar-in{max-width:720px}",
  ".brand{display:inline-flex;align-items:center;gap:9px;text-decoration:none;color:var(--ink);font-weight:800;font-size:15.5px;letter-spacing:-.025em;flex-shrink:0}",
  ".brand-mark{width:30px;height:30px;border-radius:10px;background:var(--accent);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;letter-spacing:-.02em}",
  ".top-actions{display:flex;align-items:center;gap:8px;flex-shrink:0}",
  ".btn-how{appearance:none;border:1px solid var(--hairline);background:var(--surface);color:var(--ink);font:700 13px/1 var(--font);padding:9px 12px;min-height:38px;border-radius:999px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;white-space:nowrap;transition:background-color .16s ease-out,border-color .16s ease-out}",
  ".btn-how:hover{background:var(--elevated);border-color:var(--accent)}",
  ".lang-wrap{position:relative;display:inline-flex;align-items:center;background:var(--surface);border:1px solid var(--hairline);border-radius:999px;padding:0 10px 0 10px;min-height:38px;gap:5px;color:var(--muted)}",
  ".lang-wrap:hover{background:var(--elevated)}",
  ".lang-select{appearance:none;-webkit-appearance:none;border:0;background:transparent;color:var(--ink);font:700 12.5px/1 var(--font);padding:9px 14px 9px 2px;cursor:pointer;outline:none}",
  ".lang-select option{background:var(--surface);color:var(--ink)}",
  ".lang-caret{position:absolute;right:9px;pointer-events:none;font-size:10px;color:var(--muted)}",
  ".theme-btn{appearance:none;border:1px solid var(--hairline);background:var(--surface);color:var(--ink);width:38px;height:38px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:background-color .16s ease-out,border-color .16s ease-out}",
  ".theme-btn:hover{background:var(--elevated);border-color:var(--accent)}",
  "html[data-theme='dark'] .icon-moon{display:none}",
  "html[data-theme='light'] .icon-sun{display:none}",
  ".tut-backdrop{position:fixed;inset:0;background:rgba(5,7,10,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:16px;z-index:60}",
  ".tut-backdrop[data-open='true']{display:flex}",
  ".tut-card{width:100%;max-width:440px;background:var(--surface);border:1px solid var(--hairline);border-radius:26px;padding:22px 22px 20px;box-shadow:0 24px 70px rgba(0,0,0,.48);animation:tut-in .2s ease-out}",
  "@keyframes tut-in{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}",
  ".tut-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}",
  ".tut-badge{font-size:12px;font-weight:800;letter-spacing:.04em;color:var(--mint-ink);background:var(--mint-wash);padding:6px 11px;border-radius:999px}",
  ".tut-skip{appearance:none;border:0;background:transparent;color:var(--muted);font:700 13.5px/1 var(--font);padding:8px 10px;border-radius:10px;cursor:pointer}",
  ".tut-skip:hover{color:var(--ink);background:var(--elevated)}",
  ".tut-visual{height:152px;border-radius:18px;background:var(--elevated);border:1px solid var(--hairline);display:flex;align-items:center;justify-content:center;margin-bottom:18px;overflow:hidden}",
  ".tut-title{margin:0 0 10px;font-size:22px;line-height:1.22;font-weight:800;letter-spacing:-.025em;color:var(--ink)}",
  ".tut-body{margin:0 0 20px;font-size:15.5px;line-height:1.58;color:var(--muted)}",
  ".tut-dots{display:flex;align-items:center;justify-content:center;gap:7px;margin-bottom:18px}",
  ".tut-dot{width:7px;height:7px;border-radius:999px;background:var(--hairline);transition:width .2s ease-out,background-color .2s ease-out}",
  ".tut-dot[data-active='true']{width:24px;background:var(--mint)}",
  ".tut-foot{display:flex;align-items:center;gap:10px}",
  ".tut-back{appearance:none;border:1px solid var(--hairline);background:var(--elevated);color:var(--ink);font:700 15px/1 var(--font);padding:14px 16px;min-height:50px;border-radius:999px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}",
  ".tut-back[hidden]{display:none}",
  ".tut-next{flex:1;appearance:none;border:0;background:var(--accent);color:#FFFFFF;font:800 15.5px/1 var(--font);padding:14px 20px;min-height:50px;border-radius:999px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:background-color .16s ease-out}",
  ".tut-next:hover{background:var(--accent-hover)}",
  "@media (max-width:420px){.topbar-in{padding:10px 12px;gap:6px}.btn-how span{display:none}.btn-how{padding:9px;width:38px;justify-content:center}}",
  "@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001ms!important;transition-duration:.001ms!important}}",
].join("");

export function themeBootstrapScript(currentLang: UiLang): string {
  return (
    "(function(){" +
    "try{" +
    "var t=localStorage.getItem('stepsnap-theme');" +
    "if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}" +
    "else{document.documentElement.setAttribute('data-theme','dark');}" +
    "var params=new URLSearchParams(window.location.search);" +
    "var qLang=params.get('lang');" +
    "var valid=['bg','en','es','it','fr'];" +
    "if(qLang&&valid.indexOf(qLang.toLowerCase())!==-1){localStorage.setItem('stepsnap-lang',qLang.toLowerCase());}" +
    "else{" +
    "var savedLang=localStorage.getItem('stepsnap-lang');" +
    "if(savedLang&&valid.indexOf(savedLang)!==-1&&savedLang!==" +
    safeJson(currentLang) +
    "){" +
    "params.set('lang',savedLang);" +
    "window.location.replace(window.location.pathname+'?'+params.toString()+window.location.hash);" +
    "}" +
    "}" +
    "}catch(e){}" +
    "})();"
  );
}

export function renderTopbar(opts: {
  lang: UiLang;
  path: string;
  showHowItWorks?: boolean;
  narrow?: boolean;
}): string {
  const s = UI_STRINGS[opts.lang];
  const options = SUPPORTED_LANGS.map((code) => {
    const label = LANG_LABELS[code];
    return (
      '<option value="' +
      code +
      '"' +
      (code === opts.lang ? " selected" : "") +
      ">" +
      label.code +
      " · " +
      escapeHtml(label.name) +
      "</option>"
    );
  }).join("");

  const howBtn = opts.showHowItWorks
    ? '<button type="button" class="btn-how" data-open-tutorial="true" aria-label="' +
      escapeHtml(s.howItWorks) +
      '">' +
      THEME_ICONS.help +
      "<span>" +
      escapeHtml(s.howItWorks) +
      "</span></button>"
    : "";

  return (
    '<header class="topbar' +
    (opts.narrow ? " topbar-narrow" : "") +
    '"><div class="topbar-in">' +
    '<a class="brand" href="' +
    escapeHtml(langHref("/", opts.lang)) +
    '"><span class="brand-mark" aria-hidden="true">S</span><span>StepSnap</span></a>' +
    '<div class="top-actions">' +
    howBtn +
    '<label class="lang-wrap" aria-label="' +
    escapeHtml(s.languageLabel) +
    '">' +
    THEME_ICONS.globe +
    '<select class="lang-select" id="lang-select" aria-label="' +
    escapeHtml(s.languageLabel) +
    '">' +
    options +
    '</select><span class="lang-caret" aria-hidden="true">&#9662;</span></label>' +
    '<button type="button" class="theme-btn" id="theme-toggle" aria-label="' +
    escapeHtml(s.themeToLight) +
    '" data-label-light="' +
    escapeHtml(s.themeToLight) +
    '" data-label-dark="' +
    escapeHtml(s.themeToDark) +
    '"><span class="icon-sun">' +
    THEME_ICONS.sun +
    '</span><span class="icon-moon">' +
    THEME_ICONS.moon +
    "</span></button>" +
    "</div></div></header>"
  );
}

function slideSvg(kind: TutorialSlide["visualKind"]): string {
  if (kind === "welcome") {
    return (
      '<svg width="240" height="120" viewBox="0 0 240 120" fill="none" aria-hidden="true">' +
      '<rect x="28" y="18" width="184" height="84" rx="18" fill="#14181E" stroke="#2A313C" stroke-width="1.5"/>' +
      '<rect x="46" y="34" width="68" height="10" rx="5" fill="#5B8CFF"/>' +
      '<rect x="46" y="52" width="144" height="8" rx="4" fill="#2A313C"/>' +
      '<rect x="46" y="66" width="112" height="8" rx="4" fill="#2A313C"/>' +
      '<circle cx="188" cy="40" r="10" fill="#3EE0B0" fill-opacity="0.22" stroke="#3EE0B0" stroke-width="1.8"/>' +
      '<path d="M184 40l2.8 2.8L192 37.5" stroke="#3EE0B0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      "</svg>"
    );
  }
  if (kind === "tap") {
    return (
      '<svg width="240" height="120" viewBox="0 0 240 120" fill="none" aria-hidden="true">' +
      '<rect x="82" y="10" width="76" height="100" rx="16" fill="#14181E" stroke="#2A313C" stroke-width="1.5"/>' +
      '<rect x="108" y="17" width="24" height="3.5" rx="2" fill="#2A313C"/>' +
      '<rect x="92" y="32" width="44" height="14" rx="7" fill="#1C222B"/>' +
      '<rect x="92" y="82" width="56" height="18" rx="9" fill="#1C222B" stroke="#2A313C"/>' +
      '<circle cx="137" cy="91" r="14" fill="#3EE0B0" fill-opacity="0.18" stroke="#3EE0B0" stroke-width="2"/>' +
      '<circle cx="137" cy="91" r="6" fill="#3EE0B0"/>' +
      "</svg>"
    );
  }
  if (kind === "practice") {
    return (
      '<svg width="240" height="120" viewBox="0 0 240 120" fill="none" aria-hidden="true">' +
      '<rect x="26" y="20" width="128" height="34" rx="14" fill="#152238" stroke="#5B8CFF" stroke-opacity="0.45"/>' +
      '<rect x="40" y="33" width="84" height="8" rx="4" fill="#5B8CFF"/>' +
      '<rect x="72" y="64" width="142" height="38" rx="14" fill="#14181E" stroke="#2A313C"/>' +
      '<rect x="88" y="76" width="96" height="7" rx="3.5" fill="#F4F7FA" fill-opacity="0.8"/>' +
      '<rect x="88" y="88" width="68" height="6" rx="3" fill="#3EE0B0"/>' +
      "</svg>"
    );
  }
  return (
    '<svg width="240" height="120" viewBox="0 0 240 120" fill="none" aria-hidden="true">' +
    '<circle cx="64" cy="60" r="22" fill="#152238" stroke="#5B8CFF" stroke-width="1.8"/>' +
    '<circle cx="176" cy="60" r="22" fill="#14181E" stroke="#3EE0B0" stroke-width="1.8"/>' +
    '<path d="M90 60h60" stroke="#3EE0B0" stroke-width="2.2" stroke-dasharray="5 5" stroke-linecap="round"/>' +
    '<path d="M142 53l8 7-8 7" stroke="#3EE0B0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<rect x="55" y="56" width="18" height="8" rx="4" fill="#5B8CFF"/>' +
    '<path d="M170 60l4 4 8-8" stroke="#3EE0B0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>"
  );
}

export function renderTutorialModal(lang: UiLang, autoShowOnFirstVisit: boolean): string {
  const t = UI_STRINGS[lang].tutorial;
  const first = t.slides[0]!;
  const dots = t.slides
    .map((_, i) => '<span class="tut-dot" data-tut-dot="' + i + '" data-active="' + (i === 0 ? "true" : "false") + '"></span>')
    .join("");
  const visuals = t.slides.map((s) => slideSvg(s.visualKind));
  const payload = safeJson({
    autoShow: autoShowOnFirstVisit,
    slides: t.slides.map((s, i) => ({
      badge: s.badge,
      title: s.title,
      body: s.body,
      visual: visuals[i],
    })),
    nextLabel: t.next,
    doneLabel: t.done,
  });

  return (
    '<div class="tut-backdrop" id="tut-backdrop" data-open="false" aria-hidden="true">' +
    '<div class="tut-card" role="dialog" aria-modal="true" aria-labelledby="tut-title" tabindex="-1">' +
    '<div class="tut-top">' +
    '<span class="tut-badge" id="tut-badge">' +
    escapeHtml(first.badge) +
    "</span>" +
    '<button type="button" class="tut-skip" id="tut-skip">' +
    escapeHtml(t.skip) +
    "</button></div>" +
    '<div class="tut-visual" id="tut-visual">' +
    visuals[0] +
    "</div>" +
    '<h2 class="tut-title" id="tut-title">' +
    escapeHtml(first.title) +
    "</h2>" +
    '<p class="tut-body" id="tut-body">' +
    escapeHtml(first.body) +
    "</p>" +
    '<div class="tut-dots" aria-hidden="true">' +
    dots +
    "</div>" +
    '<div class="tut-foot">' +
    '<button type="button" class="tut-back" id="tut-back" hidden>' +
    THEME_ICONS.arrowLeft +
    "<span>" +
    escapeHtml(t.back) +
    "</span></button>" +
    '<button type="button" class="tut-next" id="tut-next"><span id="tut-next-label">' +
    escapeHtml(t.next) +
    "</span>" +
    THEME_ICONS.arrowRight +
    "</button></div></div></div>" +
    '<script id="tut-data" type="application/json">' +
    payload +
    "</script>"
  );
}

export function chromeClientScript(): string {
  return (
    "(function(){" +
    "var root=document.documentElement;" +
    "var themeBtn=document.getElementById('theme-toggle');" +
    "function syncThemeBtn(){" +
    "if(!themeBtn)return;" +
    "var cur=root.getAttribute('data-theme')==='light'?'light':'dark';" +
    "themeBtn.setAttribute('aria-label',cur==='dark'?(themeBtn.dataset.labelLight||''):(themeBtn.dataset.labelDark||''));" +
    "}" +
    "syncThemeBtn();" +
    "if(themeBtn){themeBtn.addEventListener('click',function(){" +
    "var next=root.getAttribute('data-theme')==='light'?'dark':'light';" +
    "root.setAttribute('data-theme',next);" +
    "try{localStorage.setItem('stepsnap-theme',next);}catch(e){}" +
    "syncThemeBtn();" +
    "});}" +
    "try{" +
    "var mq=window.matchMedia('(prefers-color-scheme: light)');" +
    "if(mq&&mq.addEventListener){mq.addEventListener('change',function(ev){" +
    "if(!localStorage.getItem('stepsnap-theme')){root.setAttribute('data-theme',ev.matches?'light':'dark');syncThemeBtn();}" +
    "});}" +
    "}catch(e){}" +
    "var langSelect=document.getElementById('lang-select');" +
    "if(langSelect){langSelect.addEventListener('change',function(){" +
    "var code=langSelect.value;" +
    "try{localStorage.setItem('stepsnap-lang',code);}catch(e){}" +
    "var params=new URLSearchParams(window.location.search);" +
    "params.set('lang',code);" +
    "window.location.href=window.location.pathname+'?'+params.toString()+window.location.hash;" +
    "});}" +
    "var backdrop=document.getElementById('tut-backdrop');" +
    "var dataEl=document.getElementById('tut-data');" +
    "if(!backdrop||!dataEl)return;" +
    "var tut=JSON.parse(dataEl.textContent||'{}');" +
    "var slides=tut.slides||[];" +
    "var idx=0;" +
    "var lastFocus=null;" +
    "var badgeEl=document.getElementById('tut-badge');" +
    "var visualEl=document.getElementById('tut-visual');" +
    "var titleEl=document.getElementById('tut-title');" +
    "var bodyEl=document.getElementById('tut-body');" +
    "var backBtn=document.getElementById('tut-back');" +
    "var nextBtn=document.getElementById('tut-next');" +
    "var nextLabel=document.getElementById('tut-next-label');" +
    "var skipBtn=document.getElementById('tut-skip');" +
    "var dots=Array.from(backdrop.querySelectorAll('[data-tut-dot]'));" +
    "function renderTut(){" +
    "var s=slides[idx];if(!s)return;" +
    "badgeEl.textContent=s.badge;" +
    "visualEl.innerHTML=s.visual;" +
    "titleEl.textContent=s.title;" +
    "bodyEl.textContent=s.body;" +
    "backBtn.hidden=idx===0;" +
    "nextLabel.textContent=idx===slides.length-1?tut.doneLabel:tut.nextLabel;" +
    "dots.forEach(function(d,i){d.setAttribute('data-active',i===idx?'true':'false');});" +
    "}" +
    "function openTut(startIdx){" +
    "lastFocus=document.activeElement;" +
    "idx=startIdx||0;" +
    "renderTut();" +
    "backdrop.setAttribute('data-open','true');" +
    "backdrop.setAttribute('aria-hidden','false');" +
    "nextBtn.focus();" +
    "}" +
    "function closeTut(){" +
    "backdrop.setAttribute('data-open','false');" +
    "backdrop.setAttribute('aria-hidden','true');" +
    "try{localStorage.setItem('stepsnap-tutorial-seen','1');}catch(e){}" +
    "if(lastFocus&&lastFocus.focus)lastFocus.focus();" +
    "}" +
    "document.querySelectorAll('[data-open-tutorial]').forEach(function(btn){btn.addEventListener('click',function(){openTut(0);});});" +
    "skipBtn.addEventListener('click',closeTut);" +
    "backBtn.addEventListener('click',function(){if(idx>0){idx-=1;renderTut();}});" +
    "nextBtn.addEventListener('click',function(){if(idx<slides.length-1){idx+=1;renderTut();}else{closeTut();}});" +
    "backdrop.addEventListener('click',function(e){if(e.target===backdrop)closeTut();});" +
    "document.addEventListener('keydown',function(e){" +
    "if(backdrop.getAttribute('data-open')!=='true')return;" +
    "if(e.key==='Escape')closeTut();" +
    "else if(e.key==='ArrowRight'){if(idx<slides.length-1){idx+=1;renderTut();}else{closeTut();}}" +
    "else if(e.key==='ArrowLeft'&&idx>0){idx-=1;renderTut();}" +
    "});" +
    "try{" +
    "if(tut.autoShow&&localStorage.getItem('stepsnap-tutorial-seen')!=='1'){openTut(0);}" +
    "}catch(e){}" +
    "})();"
  );
}
