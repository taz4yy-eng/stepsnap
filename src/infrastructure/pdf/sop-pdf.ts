import { existsSync } from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";
import type { Sop } from "../../domain/sop.js";
import { qrPng } from "../qr/qr.js";

const COLORS = {
  paper: "#F7F5F0",
  ink: "#18181B",
  muted: "#52525B",
  border: "#E4E2DC",
  accent: "#D94E1F",
  success: "#15803D",
  warningInk: "#B45309",
  warningBg: "#FEF3C7",
  white: "#FFFFFF",
};

const FONT_CANDIDATES = {
  regular: ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"],
  bold: ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"],
  mono: ["/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf", "/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf"],
};

function resolveFont(kind: keyof typeof FONT_CANDIDATES, override?: string): string {
  const candidates = override ? [override, ...FONT_CANDIDATES[kind]] : FONT_CANDIDATES[kind];
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error("No Unicode font found for PDF generation. Set PDF_FONT_PATH to a Cyrillic-capable TTF file.");
  return found;
}

interface Labels {
  tools: string;
  safety: string;
  steps: string;
  warning: string;
  minutes: string;
  stickerTitle: string;
  stickerHint: string;
  checklist: string;
}

const LABELS: Record<string, Labels> = {
  bg: {
    tools: "Необходими инструменти и материали",
    safety: "Безопасност",
    steps: "Стъпки",
    warning: "Внимание",
    minutes: "мин",
    stickerTitle: "QR стикер",
    stickerHint: "Сканирай, за да отвориш ръководството на телефона",
    checklist: "Чеклист",
  },
  en: {
    tools: "Tools & materials required",
    safety: "Safety",
    steps: "Steps",
    warning: "Caution",
    minutes: "min",
    stickerTitle: "QR sticker",
    stickerHint: "Scan to open this guide on your phone",
    checklist: "Checklist",
  },
};

function labelsFor(language: string): Labels {
  return LABELS[language.slice(0, 2)] ?? LABELS.en!;
}

function localImagePath(imageUrl: string | null, uploadsDir: string): string | null {
  if (!imageUrl) return null;
  const name = path.basename(imageUrl);
  if (!/\.(png|jpe?g)$/i.test(name)) return null;
  const file = path.join(uploadsDir, name);
  return existsSync(file) ? file : null;
}

export interface PdfOptions {
  uploadsDir: string;
  shareLink: string;
  fontPath?: string;
}

export async function renderSopPdf(sop: Sop, options: PdfOptions): Promise<Buffer> {
  const qr = await qrPng(options.shareLink, 480);
  const t = labelsFor(sop.language);
  const doc = new PDFDocument({ size: "A4", margin: 48, info: { Title: sop.title, Creator: "StepSnap" } });
  doc.registerFont("body", resolveFont("regular", options.fontPath));
  doc.registerFont("bold", resolveFont("bold"));
  doc.registerFont("mono", resolveFont("mono"));

  const chunks: Buffer[] = [];
  doc.on("data", (c: Buffer) => chunks.push(c));
  const done = new Promise<Buffer>((resolve, reject) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });

  const left = doc.page.margins.left;
  const width = doc.page.width - left - doc.page.margins.right;
  const bottom = () => doc.page.height - doc.page.margins.bottom;

  const paintBackground = () => doc.save().rect(0, 0, doc.page.width, doc.page.height).fill(COLORS.paper).restore();
  paintBackground();
  doc.on("pageAdded", paintBackground);

  const ensureSpace = (needed: number) => {
    if (doc.y + needed > bottom()) doc.addPage();
  };

  const sectionTitle = (text: string) => {
    ensureSpace(40);
    doc.moveDown(0.8);
    doc.font("mono").fontSize(9).fillColor(COLORS.accent).text(text.toUpperCase(), left, doc.y, { characterSpacing: 1.2 });
    doc.moveDown(0.4);
  };

  doc.rect(left, 40, 36, 4).fill(COLORS.accent);
  doc.font("mono").fontSize(9).fillColor(COLORS.muted).text(sop.folder.toUpperCase() + "  ·  " + sop.estimatedMinutes + " " + t.minutes.toUpperCase(), left, 54, { characterSpacing: 0.8 });
  doc.font("bold").fontSize(24).fillColor(COLORS.ink).text(sop.title, left, doc.y + 6, { width });
  if (sop.summary) doc.moveDown(0.4).font("body").fontSize(11).fillColor(COLORS.muted).text(sop.summary, left, doc.y, { width, lineGap: 2 });

  if (sop.toolsRequired.length) {
    sectionTitle(t.tools);
    doc.font("body").fontSize(10.5).fillColor(COLORS.ink);
    for (const tool of sop.toolsRequired) {
      ensureSpace(18);
      const y = doc.y;
      doc.rect(left, y + 3, 7, 7).lineWidth(1).strokeColor(COLORS.ink).stroke();
      doc.text(tool, left + 16, y, { width: width - 16 });
    }
  }

  if (sop.safetyWarnings.length) {
    sectionTitle(t.safety);
    doc.font("body").fontSize(10.5);
    const textHeight = sop.safetyWarnings.reduce((sum, w) => sum + doc.heightOfString("• " + w, { width: width - 24 }) + 3, 0);
    ensureSpace(textHeight + 20);
    const top = doc.y;
    doc.roundedRect(left, top, width, textHeight + 16, 4).fill(COLORS.warningBg);
    doc.fillColor(COLORS.warningInk);
    let y = top + 8;
    for (const w of sop.safetyWarnings) {
      doc.text("• " + w, left + 12, y, { width: width - 24 });
      y = doc.y + 3;
    }
    doc.y = top + textHeight + 16;
  }

  sectionTitle(t.steps + " · " + t.checklist);
  for (const step of sop.steps) {
    const image = localImagePath(step.imageUrl, options.uploadsDir);
    const textX = left + 44;
    const textW = width - 44 - (image ? 150 : 0);
    doc.font("bold").fontSize(12);
    const titleH = doc.heightOfString(step.title, { width: textW });
    doc.font("body").fontSize(10.5);
    const instrH = doc.heightOfString(step.instruction, { width: textW, lineGap: 2 });
    const warnH = step.warningText ? doc.fontSize(10).heightOfString(t.warning + ": " + step.warningText, { width: textW - 16 }) + 14 : 0;
    const cardH = Math.max(image ? 112 : 0, titleH + instrH + warnH + 24, 64);
    ensureSpace(cardH + 10);

    const top = doc.y;
    doc.roundedRect(left, top, width, cardH, 5).lineWidth(1).fillAndStroke(COLORS.white, COLORS.border);
    if (step.isSafetyCritical) doc.rect(left, top + 5, 3, cardH - 10).fill(COLORS.warningInk);

    doc.roundedRect(left + 10, top + 12, 26, 26, 3).fill(COLORS.ink);
    doc.font("mono").fontSize(11).fillColor(COLORS.white).text(String(step.order).padStart(2, "0"), left + 10, top + 19, { width: 26, align: "center" });
    doc.rect(left + 17, top + 46, 12, 12).lineWidth(1.2).strokeColor(COLORS.success).stroke();

    doc.font("bold").fontSize(12).fillColor(COLORS.ink).text(step.title, textX, top + 12, { width: textW });
    doc.font("body").fontSize(10.5).fillColor(COLORS.muted).text(step.instruction, textX, top + 14 + titleH, { width: textW, lineGap: 2 });
    if (step.warningText) {
      const wy = top + 18 + titleH + instrH;
      doc.font("bold").fontSize(10).fillColor(COLORS.warningInk).text(t.warning + ": " + step.warningText, textX + 8, wy + 4, { width: textW - 16 });
    }
    if (image) {
      try {
        doc.image(image, left + width - 140, top + 10, { fit: [130, cardH - 20], align: "center", valign: "center" });
      } catch {
        // Unreadable image files are skipped; the text content remains complete.
      }
    }
    doc.y = top + cardH + 10;
  }

  const stickerH = 170;
  ensureSpace(stickerH + 30);
  doc.moveDown(1);
  const st = doc.y;
  doc.save().dash(4, { space: 3 }).roundedRect(left, st, width, stickerH, 6).lineWidth(1).strokeColor(COLORS.muted).stroke().undash().restore();
  doc.image(qr, left + 16, st + 16, { width: stickerH - 32 });
  const sx = left + stickerH + 4;
  doc.font("mono").fontSize(9).fillColor(COLORS.accent).text("STEPSNAP · " + t.stickerTitle.toUpperCase(), sx, st + 36, { characterSpacing: 1 });
  doc.font("bold").fontSize(15).fillColor(COLORS.ink).text(sop.title, sx, st + 52, { width: width - stickerH - 24 });
  doc.font("body").fontSize(10).fillColor(COLORS.muted).text(t.stickerHint, sx, doc.y + 6, { width: width - stickerH - 24 });
  doc.font("mono").fontSize(8.5).fillColor(COLORS.muted).text(options.shareLink, sx, doc.y + 6, { width: width - stickerH - 24 });

  doc.end();
  return done;
}
