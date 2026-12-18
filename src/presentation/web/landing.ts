import type { AiGuideView } from "../../domain/ai-guide.js";
import type { SopSummary } from "../../domain/sop.js";
import { UI_STRINGS, resolveUiLang, type UiLang } from "./i18n.js";
import {
  FONTS,
  SITE_CSP,
  THEME_CSS,
  THEME_ICONS,
  chromeClientScript,
  escapeHtml,
  langHref,
  renderTopbar,
  renderTutorialModal,
  themeBootstrapScript,
} from "./theme.js";

export { SITE_CSP };
export type SiteLang = UiLang;

export function siteLang(value: unknown): UiLang {
  return resolveUiLang(value, "bg");
}

const LANDING_CSS = [
  ".wrap{max-width:1040px;margin:0 auto;padding:0 18px}",
  ".hero{padding:36px 0 42px;display:grid;grid-template-columns:1.15fr .85fr;gap:32px;align-items:center}",
  ".eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--mint-ink);background:var(--mint-wash);padding:6px 12px;border-radius:999px;margin:0 0 16px}",
  ".eyebrow-dot{width:7px;height:7px;border-radius:999px;background:var(--mint)}",
  "h1{font-size:clamp(30px,5.2vw,48px);line-height:1.09;letter-spacing:-.032em;margin:0 0 16px;font-weight:800;max-width:16ch}",
  "h2{font-size:clamp(22px,3.6vw,30px);line-height:1.16;letter-spacing:-.025em;margin:0 0 8px;font-weight:800}",
  ".lead{color:var(--muted);font-size:17px;line-height:1.58;margin:0 0 24px;max-width:48ch}",
  ".cta-row{display:flex;flex-wrap:wrap;align-items:center;gap:12px}",
  ".btn-primary{appearance:none;border:0;background:var(--accent);color:#FFFFFF;text-decoration:none;font:800 15.5px/1 var(--font);padding:16px 24px;min-height:52px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:9px;cursor:pointer;transition:background-color .16s ease-out,transform .16s ease-out}",
  ".btn-primary:hover{background:var(--accent-hover);transform:translateY(-1px)}",
  ".btn-ghost{appearance:none;border:1px solid var(--hairline);background:var(--surface);color:var(--ink);text-decoration:none;font:700 15px/1 var(--font);padding:15px 20px;min-height:52px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:background-color .16s ease-out,border-color .16s ease-out}",
  ".btn-ghost:hover{background:var(--elevated);border-color:var(--accent)}",
  ".hero-stage{background:var(--surface);border:1px solid var(--hairline);border-radius:28px;padding:22px;box-shadow:var(--shadow)}",
  ".stage-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}",
  ".stage-step{font-size:12.5px;font-weight:800;color:var(--mint-ink)}",
  ".stage-bar{height:5px;border-radius:999px;background:var(--elevated);overflow:hidden;margin-bottom:16px}",
  ".stage-bar-fill{width:66%;height:100%;background:var(--mint);border-radius:999px}",
  ".stage-phone{border-radius:20px;background:var(--elevated);border:1px solid var(--hairline);padding:16px 12px;display:flex;justify-content:center}",
  ".stage-caption{margin:14px 0 0;font-size:14px;color:var(--muted);line-height:1.5}",
  ".section{padding:36px 0;border-top:1px solid var(--hairline)}",
  ".sec-head{margin-bottom:22px;max-width:58ch}",
  ".sec-eyebrow{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);margin:0 0 8px}",
  ".sec-lead{margin:0;color:var(--muted);font-size:16px;line-height:1.55}",
  ".grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}",
  ".card{display:flex;flex-direction:column;justify-content:space-between;gap:14px;background:var(--surface);border:1px solid var(--hairline);border-radius:var(--radius);padding:20px;text-decoration:none;color:var(--ink);box-shadow:var(--shadow);transition:border-color .16s ease-out,transform .16s ease-out,background-color .16s ease-out}",
  ".card:hover{border-color:var(--accent);transform:translateY(-2px)}",
  ".card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;font-weight:700;color:var(--muted)}",
  ".card-pill{display:inline-flex;align-items:center;gap:6px;color:var(--mint-ink);background:var(--mint-wash);padding:5px 10px;border-radius:999px;font-size:12px;font-weight:800}",
  ".card-title{margin:0 0 6px;font-size:18.5px;line-height:1.28;font-weight:800;letter-spacing:-.02em;color:var(--ink)}",
  ".card-sub{margin:0;font-size:14.5px;line-height:1.52;color:var(--muted)}",
  ".card-foot{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:800;color:var(--accent)}",
  ".family-box{background:var(--surface);border:1px solid var(--hairline);border-radius:26px;padding:28px;display:grid;grid-template-columns:1.1fr .9fr;gap:24px;align-items:center;box-shadow:var(--shadow)}",
  ".family-points{list-style:none;margin:0;padding:0;display:grid;gap:12px}",
  ".family-points li{display:flex;align-items:flex-start;gap:10px;background:var(--elevated);border:1px solid var(--hairline);border-radius:16px;padding:13px 15px;font-size:14.5px;font-weight:600;color:var(--ink);line-height:1.45}",
  ".check-badge{width:24px;height:24px;border-radius:999px;background:var(--mint-wash);color:var(--mint-ink);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px}",
  ".footer{border-top:1px solid var(--hairline);padding:26px 0 38px;margin-top:20px;color:var(--muted);font-size:13.5px}",
  ".footer-in{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px}",
  ".footer-links{display:flex;flex-wrap:wrap;gap:16px}",
  ".footer-links a{color:var(--muted);text-decoration:none;font-weight:700}",
  ".footer-links a:hover{color:var(--ink)}",
  "@keyframes pulse-mint{0%,100%{opacity:.95;transform:scale(1)}50%{opacity:.4;transform:scale(1.18)}}",
  ".mint-ring{transform-origin:146px 104px;animation:pulse-mint 1.9s ease-in-out infinite}",
  "@media (max-width:820px){.hero{grid-template-columns:1fr;padding:26px 0 32px;gap:22px}.grid-2{grid-template-columns:1fr}.family-box{grid-template-columns:1fr;padding:22px}}",
].join("");

export interface ShellOptions {
  lang: UiLang;
  title: string;
  description: string;
  path: string;
  body: string;
  css?: string;
  supportEmail: string;
  showHowItWorks?: boolean;
  autoTutorial?: boolean;
}

export function renderShell(opts: ShellOptions): string {
  const s = UI_STRINGS[opts.lang];
  return (
    '<!doctype html><html lang="' +
    opts.lang +
    '" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" +
    escapeHtml(opts.title) +
    "</title>" +
    '<meta name="description" content="' +
    escapeHtml(opts.description) +
    '">' +
    FONTS +
    "<script>" +
    themeBootstrapScript(opts.lang) +
    "</script>" +
    "<style>" +
    THEME_CSS +
    (opts.css ?? "") +
    "</style></head><body>" +
    '<a class="skip" href="#main">' +
    escapeHtml(s.skipToContent) +
    "</a>" +
    renderTopbar({ lang: opts.lang, path: opts.path, showHowItWorks: opts.showHowItWorks }) +
    '<main id="main">' +
    opts.body +
    "</main>" +
    '<footer class="footer"><div class="wrap footer-in">' +
    "<span>" +
    escapeHtml(s.landing.footerNote) +
    "</span>" +
    '<div class="footer-links">' +
    '<a href="' +
    escapeHtml(langHref("/privacy", opts.lang)) +
    '">' +
    escapeHtml(s.privacy) +
    "</a>" +
    '<a href="' +
    escapeHtml(langHref("/terms", opts.lang)) +
    '">' +
    escapeHtml(s.terms) +
    "</a>" +
    '<a href="mailto:' +
    escapeHtml(opts.supportEmail) +
    '">' +
    escapeHtml(s.contact) +
    "</a></div></div></footer>" +
    (opts.showHowItWorks ? renderTutorialModal(opts.lang, Boolean(opts.autoTutorial)) : "") +
    "<script>" +
    chromeClientScript() +
    "</script></body></html>"
  );
}

function heroPhoneSvg(): string {
  return (
    '<svg width="200" height="140" viewBox="0 0 200 140" fill="none" aria-hidden="true">' +
    '<rect x="34" y="6" width="132" height="128" rx="22" fill="#0B0D10" stroke="#2A313C" stroke-width="1.6"/>' +
    '<rect x="82" y="14" width="36" height="4" rx="2" fill="#2A313C"/>' +
    '<rect x="48" y="30" width="76" height="16" rx="8" fill="#1C222B"/>' +
    '<rect x="74" y="54" width="78" height="20" rx="10" fill="#152238" stroke="#5B8CFF" stroke-opacity="0.45"/>' +
    '<rect x="48" y="92" width="104" height="24" rx="12" fill="#14181E" stroke="#2A313C"/>' +
    '<rect x="58" y="101" width="52" height="6" rx="3" fill="#2A313C"/>' +
    '<circle class="mint-ring" cx="146" cy="104" r="15" fill="#3EE0B0" fill-opacity="0.2" stroke="#3EE0B0" stroke-width="2"/>' +
    '<circle cx="146" cy="104" r="7" fill="#3EE0B0"/>' +
    "</svg>"
  );
}

export function renderLanding(
  sops: SopSummary[],
  lang: UiLang,
  supportEmail: string,
  guides: AiGuideView[] = [],
): string {
  const s = UI_STRINGS[lang];
  const l = s.landing;
  const firstGuideHref = guides[0] ? langHref("/g/" + guides[0].shareToken, lang) : "#guides";

  const guideCards = guides
    .map(
      (g) =>
        '<a class="card" href="' +
        escapeHtml(langHref("/g/" + g.shareToken, lang)) +
        '"><div>' +
        '<div class="card-meta"><span class="card-pill">' +
        escapeHtml(g.estimatedMinutes + " " + l.minLabel) +
        "</span><span>" +
        escapeHtml(g.steps.length + " " + l.stepsLabel) +
        "</span></div>" +
        '<h3 class="card-title">' +
        escapeHtml(g.title) +
        '</h3><p class="card-sub">' +
        escapeHtml(g.subtitle) +
        "</p></div>" +
        '<span class="card-foot">' +
        escapeHtml(l.openGuide) +
        THEME_ICONS.arrowRight +
        "</span></a>",
    )
    .join("");

  const sopCards = sops
    .slice(0, 6)
    .map(
      (sop) =>
        '<a class="card" href="' +
        escapeHtml(langHref("/s/" + sop.shareToken, lang)) +
        '"><div>' +
        '<div class="card-meta"><span class="card-pill">' +
        escapeHtml(sop.folder) +
        "</span><span>" +
        escapeHtml(sop.stepCount + " " + l.stepsLabel + " · " + sop.estimatedMinutes + " " + l.minLabel) +
        "</span></div>" +
        '<h3 class="card-title">' +
        escapeHtml(sop.title) +
        '</h3><p class="card-sub">' +
        escapeHtml(sop.summary) +
        "</p></div>" +
        '<span class="card-foot">' +
        escapeHtml(l.openSop) +
        THEME_ICONS.arrowRight +
        "</span></a>",
    )
    .join("");

  const body =
    '<div class="wrap">' +
    '<section class="hero">' +
    '<div><p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>' +
    escapeHtml(l.eyebrow) +
    "</p><h1>" +
    escapeHtml(l.h1) +
    '</h1><p class="lead">' +
    escapeHtml(l.lead) +
    '</p><div class="cta-row">' +
    '<a class="btn-primary" href="' +
    escapeHtml(firstGuideHref) +
    '"><span>' +
    escapeHtml(l.primaryCta) +
    "</span>" +
    THEME_ICONS.arrowRight +
    "</a>" +
    '<button type="button" class="btn-ghost" data-open-tutorial="true">' +
    THEME_ICONS.help +
    "<span>" +
    escapeHtml(l.secondaryCta) +
    "</span></button></div></div>" +
    '<div class="hero-stage" aria-hidden="true">' +
    '<div class="stage-top"><span class="stage-step">' +
    escapeHtml(s.guide.badge) +
    "</span></div>" +
    '<div class="stage-bar"><div class="stage-bar-fill"></div></div>' +
    '<div class="stage-phone">' +
    heroPhoneSvg() +
    '</div><p class="stage-caption">' +
    escapeHtml(s.guide.tapToHighlight) +
    "</p></div></section>" +
    (guides.length > 0
      ? '<section class="section" id="guides"><div class="sec-head"><p class="sec-eyebrow">' +
        escapeHtml(l.guidesEyebrow) +
        "</p><h2>" +
        escapeHtml(l.guidesH2) +
        '</h2><p class="sec-lead">' +
        escapeHtml(l.guidesLead) +
        '</p></div><div class="grid-2">' +
        guideCards +
        "</div></section>"
      : "") +
    '<section class="section"><div class="family-box"><div><p class="sec-eyebrow">' +
    escapeHtml(l.familyEyebrow) +
    "</p><h2>" +
    escapeHtml(l.familyH2) +
    '</h2><p class="sec-lead">' +
    escapeHtml(l.familyBody) +
    '</p></div><ul class="family-points">' +
    '<li><span class="check-badge">' +
    THEME_ICONS.check +
    "</span><span>" +
    escapeHtml(l.familyPoint1) +
    "</span></li>" +
    '<li><span class="check-badge">' +
    THEME_ICONS.check +
    "</span><span>" +
    escapeHtml(l.familyPoint2) +
    "</span></li>" +
    '<li><span class="check-badge">' +
    THEME_ICONS.check +
    "</span><span>" +
    escapeHtml(l.familyPoint3) +
    "</span></li></ul></div></section>" +
    (sops.length > 0
      ? '<section class="section" id="processes"><div class="sec-head"><p class="sec-eyebrow">' +
        escapeHtml(l.sopEyebrow) +
        "</p><h2>" +
        escapeHtml(l.sopH2) +
        '</h2><p class="sec-lead">' +
        escapeHtml(l.sopLead) +
        '</p></div><div class="grid-2">' +
        sopCards +
        "</div></section>"
      : "") +
    "</div>";

  return renderShell({
    lang,
    title: l.pageTitle,
    description: l.pageDesc,
    path: "/",
    body,
    css: LANDING_CSS,
    supportEmail,
    showHowItWorks: true,
    autoTutorial: true,
  });
}
