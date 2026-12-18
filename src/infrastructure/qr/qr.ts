import QRCode from "qrcode";

const QR_OPTIONS = { errorCorrectionLevel: "M" as const, margin: 2, color: { dark: "#18181B", light: "#FFFFFF" } };

export function qrPng(text: string, width = 640): Promise<Buffer> {
  return QRCode.toBuffer(text, { ...QR_OPTIONS, type: "png", width });
}

export function qrSvg(text: string): Promise<string> {
  return QRCode.toString(text, { ...QR_OPTIONS, type: "svg", width: 320 });
}
