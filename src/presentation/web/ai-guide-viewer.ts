import type { AiGuideStep, AiGuideTapZone, AiGuideView } from "../../domain/ai-guide.js";
import { escapeHtml } from "./viewer.js";

const FONTS =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap">';

const ICON = {
  speaker:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  copy:
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  check:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  mic:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
  arrowLeft:
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  arrowRight:
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  sparkles:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>',
  close:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  share:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>',
  restart:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
};

const CSS = [
  ":root{--bg:#F6F4EF;--surface:#FFFFFF;--ink:#141413;--muted:#57534E;--body:#3F3C38;--hairline:#EAE6DE;--accent:#D94E1F;--accent-hover:#BE4117;--accent-soft:#FFF3EE;--radius:24px;--shadow:0 1px 2px rgba(20,20,19,.04),0 10px 30px rgba(20,20,19,.06);--font:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}",
  "*,*::before,*::after{box-sizing:border-box}",
  "html{-webkit-text-size-adjust:100%}",
  "body{margin:0;min-height:100dvh;background:var(--bg);color:var(--ink);font:500 16px/1.55 var(--font);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}",
  ":focus-visible{outline:2.5px solid var(--accent);outline-offset:3px;border-radius:12px}",
  ".shell{max-width:560px;margin:0 auto;padding:18px 18px 40px}",
  ".topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}",
  ".brand{display:inline-flex;align-items:center;gap:9px;text-decoration:none;color:var(--ink);font-weight:800;font-size:15px;letter-spacing:-.02em}",
  ".brand-dot{width:28px;height:28px;border-radius:9px;background:var(--ink);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;letter-spacing:-.03em}",
  ".top-actions{display:flex;align-items:center;gap:8px}",
  ".step-pill{font-size:13px;font-weight:700;color:var(--muted);background:rgba(20,20,19,.05);padding:7px 12px;border-radius:999px;white-space:nowrap}",
  ".listen-pill{appearance:none;border:0;background:var(--surface);color:var(--ink);box-shadow:0 1px 2px rgba(20,20,19,.06),0 0 0 1px rgba(20,20,19,.06);font:700 13px/1 var(--font);padding:9px 13px;border-radius:999px;min-height:38px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;transition:transform .16s ease-out,background-color .16s ease-out,color .16s ease-out}",
  ".listen-pill:hover{background:#FCFBF8}",
  ".listen-pill:active{transform:scale(.98)}",
  ".listen-pill[aria-pressed='true']{background:var(--accent);color:#fff;box-shadow:none}",
  ".progress-track{height:4px;border-radius:999px;background:var(--hairline);overflow:hidden;margin-bottom:18px}",
  ".progress-fill{height:100%;border-radius:999px;background:var(--accent);transition:width .26s ease-out}",
  ".note-card{background:#FFFDF9;border:1px solid rgba(217,78,31,.14);border-left:3.5px solid var(--accent);border-radius:16px;padding:12px 15px;margin-bottom:16px}",
  ".note-from{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);margin:0 0 3px}",
  ".note-text{margin:0;font-size:14.5px;line-height:1.45;color:var(--body);font-weight:600}",
  ".intro-block{margin:0 0 16px}",
  ".guide-title{margin:0 0 6px;font-size:21px;line-height:1.22;font-weight:800;letter-spacing:-.02em;color:var(--ink)}",
  ".what-ai{margin:0;font-size:15px;line-height:1.5;color:var(--muted)}",
  ".step-card{background:var(--surface);border:1px solid rgba(20,20,19,.06);border-radius:var(--radius);box-shadow:var(--shadow);padding:18px;display:flex;flex-direction:column;gap:16px}",
  ".stage{background:var(--bg);border-radius:18px;padding:14px 12px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:184px;position:relative;overflow:hidden}",
  ".stage svg{width:100%;max-width:250px;height:auto;display:block}",
  "@keyframes pulseRing{0%{transform:scale(.92);opacity:.9}70%{transform:scale(1.38);opacity:0}100%{transform:scale(1.38);opacity:0}}",
  ".pulse-ring{transform-box:fill-box;transform-origin:center;animation:pulseRing 1.9s cubic-bezier(.2,0,.2,1) infinite}",
  ".cues{display:flex;flex-direction:column;gap:8px}",
  ".cue-pill{background:var(--bg);border-radius:13px;padding:9px 13px;font-size:14px;line-height:1.4;color:var(--body);display:flex;gap:8px;align-items:baseline}",
  ".cue-label{font-weight:800;color:var(--ink);white-space:nowrap;font-size:13px}",
  ".step-head{margin:0;font-size:24px;line-height:1.18;font-weight:800;letter-spacing:-.02em;color:var(--ink)}",
  ".step-desc{margin:0;font-size:18px;line-height:1.55;color:var(--body);font-weight:500}",
  ".quote-box{background:var(--accent-soft);border-radius:18px;padding:14px 15px;display:flex;flex-direction:column;gap:10px}",
  ".quote-top{display:flex;align-items:center;justify-content:space-between;gap:10px}",
  ".quote-kicker{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}",
  ".copy-btn{appearance:none;border:0;background:rgba(255,255,255,.88);color:var(--ink);font:700 13px/1 var(--font);padding:7px 11px;border-radius:999px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;transition:transform .16s ease-out,background-color .16s ease-out}",
  ".copy-btn:hover{background:#fff}",
  ".copy-btn:active{transform:scale(.97)}",
  ".copy-btn[data-copied='true']{background:#15803D;color:#fff}",
  ".quote-phrase{margin:0;font-size:17px;line-height:1.45;font-weight:700;color:var(--ink)}",
  ".step-tip{margin:0;font-size:14px;line-height:1.45;color:var(--muted)}",
  ".card-footer{padding-top:12px;border-top:1px solid var(--hairline);display:flex;justify-content:flex-start}",
  ".try-btn{appearance:none;border:0;background:var(--bg);color:var(--ink);font:700 14.5px/1 var(--font);padding:12px 16px;border-radius:999px;min-height:44px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;transition:transform .16s ease-out,background-color .16s ease-out}",
  ".try-btn:hover{background:#ECE8DF}",
  ".try-btn:active{transform:scale(.98)}",
  ".nav-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}",
  ".btn-back{appearance:none;border:0;background:transparent;color:var(--muted);font:700 15.5px/1 var(--font);padding:14px 14px;border-radius:999px;min-height:50px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;transition:background-color .16s ease-out,color .16s ease-out}",
  ".btn-back:hover:not(:disabled){background:rgba(20,20,19,.05);color:var(--ink)}",
  ".btn-back:disabled{opacity:.32;cursor:default}",
  ".btn-next{appearance:none;border:0;background:var(--accent);color:#fff;font:700 16px/1 var(--font);padding:15px 24px;border-radius:999px;min-height:52px;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;box-shadow:0 6px 18px rgba(217,78,31,.24);transition:transform .16s ease-out,background-color .16s ease-out}",
  ".btn-next:hover{background:var(--accent-hover)}",
  ".btn-next:active{transform:scale(.98)}",
  ".done-card{background:var(--surface);border:1px solid rgba(20,20,19,.06);border-radius:var(--radius);box-shadow:var(--shadow);padding:30px 22px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px}",
  ".done-badge{width:56px;height:56px;border-radius:999px;background:var(--accent-soft);color:var(--accent);display:flex;align-items:center;justify-content:center}",
  ".done-title{margin:0;font-size:24px;line-height:1.2;font-weight:800;letter-spacing:-.02em;color:var(--ink)}",
  ".done-sub{margin:0;font-size:16px;line-height:1.5;color:var(--muted);max-width:34ch}",
  ".done-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:6px;width:100%}",
  ".btn-soft{appearance:none;border:0;background:var(--bg);color:var(--ink);font:700 15px/1 var(--font);padding:14px 18px;border-radius:999px;min-height:48px;display:inline-flex;align-items:center;gap:7px;cursor:pointer;transition:background-color .16s ease-out}",
  ".btn-soft:hover{background:#ECE8DF}",
  ".sheet-backdrop{position:fixed;inset:0;background:rgba(20,20,19,.42);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:flex-end;justify-content:center;padding:12px;z-index:50;opacity:0;pointer-events:none;transition:opacity .2s ease-out}",
  ".sheet-backdrop[data-open='true']{opacity:1;pointer-events:auto}",
  ".sheet{width:100%;max-width:540px;background:var(--surface);border-radius:26px;box-shadow:0 24px 60px rgba(20,20,19,.24);padding:20px;display:flex;flex-direction:column;gap:14px;transform:translateY(18px);transition:transform .22s ease-out;max-height:90dvh;overflow-y:auto}",
  ".sheet-backdrop[data-open='true'] .sheet{transform:translateY(0)}",
  ".sheet-head{display:flex;align-items:center;justify-content:space-between;gap:10px}",
  ".sheet-title{margin:0;font-size:19px;font-weight:800;letter-spacing:-.02em;color:var(--ink)}",
  ".icon-close{appearance:none;border:0;width:36px;height:36px;border-radius:999px;background:var(--bg);color:var(--ink);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}",
  ".sheet-sub{margin:0;font-size:14.5px;color:var(--muted)}",
  ".practice-input{width:100%;min-height:96px;border:1px solid var(--hairline);background:var(--bg);color:var(--ink);border-radius:16px;padding:13px 14px;font:500 16px/1.45 var(--font);resize:vertical}",
  ".practice-input:focus{outline:none;border-color:var(--accent);background:#fff}",
  ".sheet-controls{display:flex;align-items:center;justify-content:space-between;gap:10px}",
  ".mic-btn{appearance:none;border:0;background:var(--bg);color:var(--ink);font:700 14px/1 var(--font);padding:12px 15px;border-radius:999px;min-height:46px;display:inline-flex;align-items:center;gap:7px;cursor:pointer}",
  ".mic-btn[aria-pressed='true']{background:var(--accent-soft);color:var(--accent)}",
  ".reply-box{background:var(--bg);border-radius:18px;padding:15px;display:flex;flex-direction:column;gap:8px}",
  ".reply-text{margin:0;font-size:16px;line-height:1.55;color:var(--ink)}",
  ".reply-tip{margin:0;font-size:14px;line-height:1.45;color:var(--accent);font-weight:700}",
  "[hidden]{display:none!important}",
  "@media(min-width:640px){.shell{padding:28px 20px 56px}.step-card{padding:24px}.sheet-backdrop{align-items:center}}",
  "@media(prefers-reduced-motion:reduce){.pulse-ring,.progress-fill,.sheet,.sheet-backdrop{animation:none;transition:none}}",
].join("");

function renderTapStageSvg(zone: AiGuideTapZone, badgeLabel: string): string {
  const safeBadge = escapeHtml(badgeLabel);
  if (zone === "open-app") {
    return (
      '<svg viewBox="0 0 260 172" role="img" aria-label="' + safeBadge + '">' +
      '<rect x="38" y="6" width="184" height="160" rx="26" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>' +
      '<rect x="108" y="14" width="44" height="5" rx="2.5" fill="#E8E3D9"/>' +
      '<rect x="62" y="34" width="38" height="38" rx="11" fill="#F2EFE8"/>' +
      '<rect x="111" y="34" width="38" height="38" rx="11" fill="#F2EFE8"/>' +
      '<rect x="160" y="34" width="38" height="38" rx="11" fill="#F2EFE8"/>' +
      '<rect x="62" y="88" width="38" height="38" rx="11" fill="#F2EFE8"/>' +
      '<circle class="pulse-ring" cx="130" cy="107" r="24" fill="none" stroke="#D94E1F" stroke-width="2.5"/>' +
      '<rect x="111" y="88" width="38" height="38" rx="11" fill="#141413"/>' +
      '<circle cx="130" cy="107" r="8" fill="none" stroke="#FFFFFF" stroke-width="2"/>' +
      '<circle cx="130" cy="107" r="2.2" fill="#FFFFFF"/>' +
      '<rect x="160" y="88" width="38" height="38" rx="11" fill="#F2EFE8"/>' +
      '<rect x="78" y="138" width="104" height="22" rx="11" fill="#D94E1F"/>' +
      '<text x="130" y="152.5" text-anchor="middle" fill="#FFFFFF" font-family="Manrope,sans-serif" font-size="10.5" font-weight="800">' + safeBadge + "</text>" +
      "</svg>"
    );
  }
  if (zone === "none") {
    return (
      '<svg viewBox="0 0 260 172" role="img" aria-label="' + safeBadge + '">' +
      '<rect x="38" y="6" width="184" height="160" rx="26" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>' +
      '<rect x="108" y="14" width="44" height="5" rx="2.5" fill="#E8E3D9"/>' +
      '<circle cx="130" cy="78" r="28" fill="#FFF3EE"/>' +
      '<path d="M119 78l7 7 15-15" fill="none" stroke="#D94E1F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="72" y="122" width="116" height="24" rx="12" fill="#F6F4EF"/>' +
      '<text x="130" y="138" text-anchor="middle" fill="#141413" font-family="Manrope,sans-serif" font-size="10.5" font-weight="800">' + safeBadge + "</text>" +
      "</svg>"
    );
  }
  const spot: Record<Exclude<AiGuideTapZone, "open-app" | "none">, { cx: number; cy: number; r: number; bx: number }> = {
    upload: { cx: 61, cy: 132, r: 14, bx: 24 },
    camera: { cx: 88, cy: 132, r: 14, bx: 44 },
    input: { cx: 132, cy: 132, r: 17, bx: 78 },
    mic: { cx: 173, cy: 132, r: 14, bx: 112 },
    send: { cx: 199, cy: 132, r: 14, bx: 132 },
  };
  const s = spot[zone];
  const isActive = (z: AiGuideTapZone) => z === zone;
  return (
    '<svg viewBox="0 0 260 172" role="img" aria-label="' + safeBadge + '">' +
    '<rect x="24" y="8" width="212" height="156" rx="24" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>' +
    '<text x="130" y="29" text-anchor="middle" fill="#57534E" font-family="Manrope,sans-serif" font-size="10.5" font-weight="700">ChatGPT</text>' +
    '<line x1="38" y1="38" x2="222" y2="38" stroke="#F0ECE3" stroke-width="1"/>' +
    '<rect x="42" y="50" width="118" height="22" rx="11" fill="#F6F4EF"/>' +
    '<rect x="116" y="80" width="102" height="22" rx="11" fill="#FFF3EE"/>' +
    '<rect x="40" y="114" width="180" height="36" rx="18" fill="#F6F4EF" stroke="' + (isActive("input") ? "#D94E1F" : "#E6E1D7") + '" stroke-width="' + (isActive("input") ? "2" : "1") + '"/>' +
    '<circle cx="61" cy="132" r="10" fill="' + (isActive("upload") ? "#D94E1F" : "#FFFFFF") + '"/>' +
    '<path d="M61 128v8M57 132h8" stroke="' + (isActive("upload") ? "#FFFFFF" : "#57534E") + '" stroke-width="1.8" stroke-linecap="round"/>' +
    '<circle cx="88" cy="132" r="10" fill="' + (isActive("camera") ? "#D94E1F" : "#FFFFFF") + '"/>' +
    '<rect x="83" y="129" width="10" height="7" rx="1.8" fill="none" stroke="' + (isActive("camera") ? "#FFFFFF" : "#57534E") + '" stroke-width="1.5"/>' +
    '<circle cx="88" cy="132.5" r="1.6" fill="' + (isActive("camera") ? "#FFFFFF" : "#57534E") + '"/>' +
    '<rect x="106" y="128" width="48" height="8" rx="4" fill="' + (isActive("input") ? "#D94E1F" : "#DCD6CA") + '" opacity="' + (isActive("input") ? "0.28" : "0.9") + '"/>' +
    '<circle cx="173" cy="132" r="10" fill="' + (isActive("mic") ? "#D94E1F" : "#FFFFFF") + '"/>' +
    '<rect x="171" y="127" width="4" height="7" rx="2" fill="none" stroke="' + (isActive("mic") ? "#FFFFFF" : "#57534E") + '" stroke-width="1.5"/>' +
    '<path d="M169 133a4 4 0 0 0 8 0" fill="none" stroke="' + (isActive("mic") ? "#FFFFFF" : "#57534E") + '" stroke-width="1.4" stroke-linecap="round"/>' +
    '<circle cx="199" cy="132" r="10" fill="' + (isActive("send") ? "#D94E1F" : "#141413") + '"/>' +
    '<path d="M199 136v-8M196 131l3-3 3 3" fill="none" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle class="pulse-ring" cx="' + s.cx + '" cy="' + s.cy + '" r="' + s.r + '" fill="none" stroke="#D94E1F" stroke-width="2.5"/>' +
    '<rect x="' + s.bx + '" y="90" width="104" height="20" rx="10" fill="#D94E1F"/>' +
    '<text x="' + (s.bx + 52) + '" y="103.5" text-anchor="middle" fill="#FFFFFF" font-family="Manrope,sans-serif" font-size="9.5" font-weight="800">' + safeBadge + "</text>" +
    "</svg>"
  );
}

function defaultBadgeForZone(zone: AiGuideTapZone, isBg: boolean): string {
  const bg: Record<AiGuideTapZone, string> = {
    "open-app": "Натисни ChatGPT",
    mic: "Натисни микрофона",
    camera: "Натисни камерата",
    input: "Поле за въпрос",
    upload: "Натисни +",
    send: "Натисни стрелката",
    none: "Спокойна проверка",
  };
  const en: Record<AiGuideTapZone, string> = {
    "open-app": "Open ChatGPT",
    mic: "Tap Microphone",
    camera: "Tap Camera",
    input: "Tap Message Box",
    upload: "Tap + Upload",
    send: "Tap Send",
    none: "Calm Check",
  };
  return (isBg ? bg : en)[zone];
}

function renderStepCard(step: AiGuideStep, isBg: boolean, index: number): string {
  const zone: AiGuideTapZone = step.tapZone ?? "none";
  const badge = step.buttonHint || defaultBadgeForZone(zone, isBg);
  const cues: string[] = [];
  if (step.whereToTap) {
    cues.push('<div class="cue-pill"><span class="cue-label">' + (isBg ? "Къде:" : "Where:") + "</span><span>" + escapeHtml(step.whereToTap) + "</span></div>");
  }
  if (step.whenToTap) {
    cues.push('<div class="cue-pill"><span class="cue-label">' + (isBg ? "Кога:" : "When:") + "</span><span>" + escapeHtml(step.whenToTap) + "</span></div>");
  }
  return (
    '<article class="step-card" data-step="' + index + '"' + (index === 0 ? "" : " hidden") + ">" +
    '<div class="stage">' + renderTapStageSvg(zone, badge) + "</div>" +
    (cues.length ? '<div class="cues">' + cues.join("") + "</div>" : "") +
    '<div><h2 class="step-head">' + escapeHtml(step.title) + '</h2><p class="step-desc" style="margin-top:8px">' + escapeHtml(step.instruction) + "</p></div>" +
    (step.sayOrType
      ? '<div class="quote-box"><div class="quote-top"><span class="quote-kicker">' + (isBg ? "Кажи или напиши" : "Say or type") + '</span><button type="button" class="copy-btn" data-copy="' + escapeHtml(step.sayOrType) + '">' + ICON.copy + "<span>" + (isBg ? "Копирай" : "Copy") + '</span></button></div><p class="quote-phrase">„' + escapeHtml(step.sayOrType) + "“</p></div>"
      : "") +
    (step.tip ? '<p class="step-tip">' + escapeHtml(step.tip) + "</p>" : "") +
    '<div class="card-footer"><button type="button" class="try-btn" data-open-practice data-prefill="' + escapeHtml(step.sayOrType ?? "") + '" data-step-num="' + step.stepNumber + '">' + ICON.sparkles + "<span>" + (isBg ? "Пробвай сам с AI" : "Practice with AI") + "</span>" + ICON.arrowRight + "</button></div>" +
    "</article>"
  );
}

function buildClientScript(clientData: string): string {
  return [
    "(function(){",
    "var data=" + clientData + ";",
    "var idx=0,total=data.steps.length||1,activeStepNum=1,speaking=false;",
    "var cards=Array.prototype.slice.call(document.querySelectorAll('.step-card'));",
    "var doneCard=document.getElementById('done-card'),introBlock=document.getElementById('intro-block'),navBar=document.getElementById('nav-bar');",
    "var pill=document.getElementById('step-pill'),fill=document.getElementById('progress-fill');",
    "var backBtn=document.getElementById('btn-back'),nextBtn=document.getElementById('btn-next'),listenBtn=document.getElementById('listen-btn');",
    "var sheetBackdrop=document.getElementById('sheet-backdrop'),practiceInput=document.getElementById('practice-input');",
    "var practiceSend=document.getElementById('practice-send'),practiceMic=document.getElementById('practice-mic');",
    "var replyBox=document.getElementById('reply-box'),replyText=document.getElementById('reply-text'),replyTip=document.getElementById('reply-tip');",
    "function stopSpeech(){if('speechSynthesis'in window)window.speechSynthesis.cancel();speaking=false;if(listenBtn){listenBtn.setAttribute('aria-pressed','false');listenBtn.querySelector('span').textContent=data.isBg?'Слушай':'Listen';}}",
    "function showStep(n){stopSpeech();idx=n;var isDone=idx>=total;cards.forEach(function(c,i){c.hidden=isDone||i!==idx;});if(doneCard)doneCard.hidden=!isDone;if(navBar)navBar.hidden=isDone;if(introBlock)introBlock.hidden=idx!==0;if(pill)pill.textContent=isDone?(data.isBg?'Готово':'Done'):(data.isBg?'Стъпка '+(idx+1)+' от '+total:'Step '+(idx+1)+' of '+total);if(fill)fill.style.width=(isDone?100:Math.round(((idx+1)/total)*100))+'%';if(backBtn)backBtn.disabled=idx===0;if(nextBtn){var isLast=idx===total-1;nextBtn.querySelector('span').textContent=isLast?(data.isBg?'Готово':'Finish'):(data.isBg?'Напред':'Next');}window.scrollTo({top:0,behavior:'smooth'});}",
    "if(backBtn)backBtn.addEventListener('click',function(){if(idx>0)showStep(idx-1);});",
    "if(nextBtn)nextBtn.addEventListener('click',function(){showStep(idx+1);});",
    "var restartBtn=document.getElementById('btn-restart');if(restartBtn)restartBtn.addEventListener('click',function(){showStep(0);});",
    "var shareBtn=document.getElementById('btn-share');if(shareBtn)shareBtn.addEventListener('click',function(){var url=data.shareUrl||window.location.href;var label=shareBtn.querySelector('span');var orig=label.textContent;if(navigator.share){navigator.share({title:document.title,url:url}).catch(function(){});return;}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(function(){label.textContent=data.isBg?'Линкът е копиран':'Link copied';setTimeout(function(){label.textContent=orig;},2200);}).catch(function(){});}});",
    "if(listenBtn)listenBtn.addEventListener('click',function(){if(!('speechSynthesis'in window))return;if(speaking){stopSpeech();return;}var step=data.steps[Math.min(idx,total-1)];if(!step)return;var parts=[step.title,step.instruction];if(step.whereToTap)parts.push((data.isBg?'Къде: ':'Where: ')+step.whereToTap);if(step.sayOrType)parts.push((data.isBg?'Кажи или напиши: ':'Say or type: ')+step.sayOrType);var u=new SpeechSynthesisUtterance(parts.join('. '));u.lang=data.lang;u.rate=0.92;u.onend=stopSpeech;u.onerror=stopSpeech;speaking=true;listenBtn.setAttribute('aria-pressed','true');listenBtn.querySelector('span').textContent=data.isBg?'Спри':'Stop';window.speechSynthesis.cancel();window.speechSynthesis.speak(u);});",
    "document.querySelectorAll('.copy-btn').forEach(function(btn){btn.addEventListener('click',function(){var text=btn.getAttribute('data-copy')||'';var span=btn.querySelector('span');var orig=span.textContent;if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){btn.setAttribute('data-copied','true');span.textContent=data.isBg?'Копирано':'Copied';setTimeout(function(){btn.removeAttribute('data-copied');span.textContent=orig;},2000);}).catch(function(){});}});});",
    "function openSheet(prefill,stepNum){stopSpeech();activeStepNum=stepNum||(idx+1);if(practiceInput)practiceInput.value=prefill||'';if(replyBox)replyBox.hidden=true;if(sheetBackdrop){sheetBackdrop.setAttribute('data-open','true');sheetBackdrop.setAttribute('aria-hidden','false');}setTimeout(function(){if(practiceInput)practiceInput.focus();},120);}",
    "function closeSheet(){if(sheetBackdrop){sheetBackdrop.setAttribute('data-open','false');sheetBackdrop.setAttribute('aria-hidden','true');}}",
    "document.querySelectorAll('[data-open-practice]').forEach(function(btn){btn.addEventListener('click',function(){openSheet(btn.getAttribute('data-prefill')||'',Number(btn.getAttribute('data-step-num'))||(idx+1));});});",
    "var closeBtn=document.getElementById('sheet-close');if(closeBtn)closeBtn.addEventListener('click',closeSheet);",
    "if(sheetBackdrop)sheetBackdrop.addEventListener('click',function(e){if(e.target===sheetBackdrop)closeSheet();});",
    "document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet();});",
    "var Rec=window.SpeechRecognition||window.webkitSpeechRecognition;",
    "if(practiceMic){if(!Rec){practiceMic.hidden=true;}else{var rec=null;practiceMic.addEventListener('click',function(){if(rec){rec.stop();rec=null;practiceMic.setAttribute('aria-pressed','false');return;}rec=new Rec();rec.lang=data.lang;rec.interimResults=false;practiceMic.setAttribute('aria-pressed','true');rec.onresult=function(ev){var t=ev.results&&ev.results[0]&&ev.results[0][0]?ev.results[0][0].transcript:'';if(t&&practiceInput)practiceInput.value=t;};rec.onend=function(){rec=null;practiceMic.setAttribute('aria-pressed','false');};rec.onerror=function(){rec=null;practiceMic.setAttribute('aria-pressed','false');};rec.start();});}}",
    "if(practiceSend)practiceSend.addEventListener('click',function(){var prompt=(practiceInput?practiceInput.value:'').trim();if(!prompt){if(practiceInput)practiceInput.focus();return;}var span=practiceSend.querySelector('span');var orig=span.textContent;practiceSend.disabled=true;span.textContent=data.isBg?'Мисля...':'Thinking...';fetch('/api/v1/ai-guides/practice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:prompt,guideId:data.guideId,stepNumber:activeStepNum,language:data.isBg?'bg':'en'})}).then(function(r){return r.json();}).then(function(res){if(replyText)replyText.textContent=res.reply||(data.isBg?'Опитай отново след малко.':'Please try again.');if(replyTip)replyTip.textContent=res.coachingTip||'';if(replyBox)replyBox.hidden=false;}).catch(function(){if(replyText)replyText.textContent=data.isBg?'В момента няма връзка. Опитай отново.':'Connection issue. Please try again.';if(replyTip)replyTip.textContent='';if(replyBox)replyBox.hidden=false;}).finally(function(){practiceSend.disabled=false;span.textContent=orig;});});",
    "})();",
  ].join("");
}

export function renderAiGuide(guide: AiGuideView): string {
  const isBg = guide.language.toLowerCase().startsWith("bg");
  const total = Math.max(1, guide.steps.length);
  const stepLabel = isBg ? "Стъпка 1 от " + total : "Step 1 of " + total;
  const clientData = JSON.stringify({
    guideId: guide.id,
    lang: isBg ? "bg-BG" : "en-US",
    isBg,
    shareUrl: guide.shareUrl,
    steps: guide.steps.map((s) => ({
      stepNumber: s.stepNumber,
      title: s.title,
      instruction: s.instruction,
      whereToTap: s.whereToTap ?? "",
      whenToTap: s.whenToTap ?? "",
      sayOrType: s.sayOrType ?? "",
    })),
  })
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");

  return (
    '<!doctype html><html lang="' + escapeHtml(guide.language) + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" + escapeHtml(guide.title) + " — StepSnap</title>" +
    '<meta name="description" content="' + escapeHtml(guide.subtitle) + '">' +
    FONTS + "<style>" + CSS + "</style></head><body>" +
    '<main class="shell">' +
    '<header class="topbar">' +
    '<a class="brand" href="/' + (isBg ? "?lang=bg" : "") + '"><span class="brand-dot">SS</span><span>StepSnap</span></a>' +
    '<div class="top-actions">' +
    '<span class="step-pill" id="step-pill">' + escapeHtml(stepLabel) + "</span>" +
    '<button type="button" class="listen-pill" id="listen-btn" aria-pressed="false">' + ICON.speaker + "<span>" + (isBg ? "Слушай" : "Listen") + "</span></button>" +
    "</div></header>" +
    '<div class="progress-track" aria-hidden="true"><div class="progress-fill" id="progress-fill" style="width:' + Math.round((1 / total) * 100) + '%"></div></div>' +
    (guide.personalNote
      ? '<section class="note-card" aria-label="' + (isBg ? "Лична бележка" : "Personal note") + '"><p class="note-from">' + escapeHtml((isBg ? "От " : "From ") + guide.createdBy) + '</p><p class="note-text">' + escapeHtml(guide.personalNote) + "</p></section>"
      : "") +
    '<section class="intro-block" id="intro-block"><h1 class="guide-title">' + escapeHtml(guide.title) + "</h1>" +
    (guide.whatAiCanDo ? '<p class="what-ai">' + escapeHtml(guide.whatAiCanDo) + "</p>" : "") +
    "</section>" +
    guide.steps.map((s, i) => renderStepCard(s, isBg, i)).join("") +
    '<section class="done-card" id="done-card" hidden><div class="done-badge">' + ICON.check + '</div><h2 class="done-title">' +
    (isBg ? "Браво! Вече знаеш как да го направиш." : "Well done! You know how to do it now.") +
    '</h2><p class="done-sub">' +
    (isBg ? "Можеш да се връщаш към тези стъпки по всяко време или да пратиш урока на близък човек." : "You can revisit these steps anytime or share this guide with someone close to you.") +
    '</p><div class="done-actions"><button type="button" class="btn-soft" id="btn-restart">' + ICON.restart + "<span>" + (isBg ? "Започни отначало" : "Start again") + '</span></button><button type="button" class="btn-next" id="btn-share">' + ICON.share + "<span>" + (isBg ? "Прати на близък" : "Share with family") + "</span></button></div></section>" +
    '<nav class="nav-bar" id="nav-bar" aria-label="' + (isBg ? "Навигация по стъпки" : "Step navigation") + '"><button type="button" class="btn-back" id="btn-back" disabled>' + ICON.arrowLeft + "<span>" + (isBg ? "Назад" : "Back") + '</span></button><button type="button" class="btn-next" id="btn-next"><span>' + (total === 1 ? (isBg ? "Готово" : "Finish") : isBg ? "Напред" : "Next") + "</span>" + ICON.arrowRight + "</button></nav>" +
    "</main>" +
    '<div class="sheet-backdrop" id="sheet-backdrop" data-open="false" aria-hidden="true"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title"><div class="sheet-head"><h2 class="sheet-title" id="sheet-title">' + (isBg ? "Пробвай сам с AI" : "Practice with AI") + '</h2><button type="button" class="icon-close" id="sheet-close" aria-label="' + (isBg ? "Затвори" : "Close") + '">' + ICON.close + '</button></div><p class="sheet-sub">' + (isBg ? "Изпробвай фразата спокойно тук — нищо не може да се обърка." : "Try the phrase calmly right here — nothing can go wrong.") + '</p><textarea id="practice-input" class="practice-input" placeholder="' + (isBg ? "Напиши или продиктувай въпроса си..." : "Type or speak your question...") + '"></textarea><div class="sheet-controls"><button type="button" class="mic-btn" id="practice-mic" aria-pressed="false">' + ICON.mic + "<span>" + (isBg ? "Говори" : "Speak") + '</span></button><button type="button" class="btn-next" id="practice-send"><span>' + (isBg ? "Попитай AI" : "Ask AI") + "</span>" + ICON.arrowRight + '</button></div><div class="reply-box" id="reply-box" hidden><p class="reply-text" id="reply-text"></p><p class="reply-tip" id="reply-tip"></p></div></div></div>' +
    "<script>" + buildClientScript(clientData) + "</script></body></html>"
  );
}