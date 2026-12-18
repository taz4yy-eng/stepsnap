import { unlink } from "node:fs/promises";
import path from "node:path";
import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import multer from "multer";
import { ZodError, type ZodType } from "zod";
import type { AiGuideService } from "../../application/ai-guide-service.js";
import type { SopService } from "../../application/sop-service.js";
import { BuiltInGuideError } from "../../domain/ai-guide.js";
import { NotFoundError, UpstreamError } from "../../domain/sop.js";
import type { Config } from "../../infrastructure/config.js";
import { renderSopPdf } from "../../infrastructure/pdf/sop-pdf.js";
import { qrPng, qrSvg } from "../../infrastructure/qr/qr.js";
import { renderAiGuide, type GuideCourseContext } from "../web/ai-guide-viewer.js";
import { renderChoosePage } from "../web/choose-page.js";
import { renderCoursePage } from "../web/course-page.js";
import { renderPhrasesPage } from "../web/phrases-page.js";
import { langHref } from "../web/theme.js";
import { resolveUiLang } from "../web/i18n.js";
import { SITE_CSP, renderLanding, siteLang } from "../web/landing.js";
import { renderPrivacy, renderTerms } from "../web/legal.js";
import { renderNotFound, renderViewer } from "../web/viewer.js";
import {
  aiGuideIdParamSchema,
  aiGuideListQuerySchema,
  createAiGuideSchema,
  guideShareTokenParamSchema,
  practiceSchema,
} from "./ai-guide-validation.js";
import { requireApiKey } from "./api-key.js";
import { createRateLimiter } from "./rate-limit.js";
import { SAFE_UPLOAD_NAME, SERVABLE_UPLOAD_TYPES, UnsupportedMediaError, createUploader, toUploadedMedia } from "./upload.js";
import { generateFieldsSchema, idParamSchema, listQuerySchema, patchSchema, runSchema, shareTokenParamSchema, translateSchema } from "./validation.js";

class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
  }
}

function parse<T>(schema: ZodType<T>, value: unknown): T {
  const result = schema.safeParse(value);
  if (!result.success) throw new HttpError(400, "Validation failed", zodDetails(result.error));
  return result.data;
}

function zodDetails(error: ZodError): Array<{ path: string; message: string }> {
  return error.issues.map((i) => ({ path: i.path.join("."), message: i.message }));
}

function asciiFilename(title: string, ext: string): string {
  const slug = title.normalize("NFKD").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
  return (slug || "stepsnap-sop") + "." + ext;
}

export function createApp(service: SopService, config: Config, guides: AiGuideService): express.Express {
  const app = express();
  const uploader = createUploader(config.uploadsDir, config.maxUploadMb);
  const practiceLimiter = createRateLimiter({ windowMs: 10 * 60_000, maxRequests: 20 });
  const shareLink = (token: string) => config.publicBaseUrl + "/s/" + token;

  app.disable("x-powered-by");
  app.set("trust proxy", false);
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    next();
  });
  app.use(cors());
  app.use(express.json({ limit: "1mb" }));

  const api = express.Router();
  api.use(requireApiKey(config.apiKey));

  api.get("/health", (_req, res) => {
    const aiMode = guides.tutorMode === "gemini" || service.aiMode === "gemini"
      ? "gemini"
      : guides.tutorMode === "groq"
        ? "groq"
        : "demo";
    res.json({ status: "ok", aiMode, tutorMode: guides.tutorMode, version: "1.1.0" });
  });

  api.get("/sops", (req, res) => {
    const filter = parse(listQuerySchema, req.query);
    res.json({ items: service.list(filter) });
  });

  api.post("/sops/generate", uploader.array("media", 20), async (req, res) => {
    const files = (req.files as Express.Multer.File[] | undefined) ?? [];
    try {
      const fields = parse(generateFieldsSchema, req.body ?? {});
      const detail = await service.generate({ ...fields, media: files.map(toUploadedMedia) });
      res.status(201).json(detail);
    } catch (error) {
      await Promise.all(files.map((f) => unlink(f.path).catch(() => undefined)));
      throw error;
    }
  });

  api.get("/sops/:id", (req, res) => {
    const { id } = parse(idParamSchema, req.params);
    res.json(service.get(id));
  });

  api.patch("/sops/:id", (req, res) => {
    const { id } = parse(idParamSchema, req.params);
    const patch = parse(patchSchema, req.body ?? {});
    res.json(service.update(id, patch));
  });

  api.delete("/sops/:id", async (req, res) => {
    const { id } = parse(idParamSchema, req.params);
    const imageUrls = service.delete(id);
    const orphans = [...new Set(imageUrls)].filter((url) => !service.isUploadReferenced(url));
    await Promise.all(
      orphans.map((url) => {
        const name = path.basename(url);
        return SAFE_UPLOAD_NAME.test(name) ? unlink(path.join(config.uploadsDir, name)).catch(() => undefined) : Promise.resolve();
      }),
    );
    res.status(204).end();
  });

  api.post("/sops/:id/translate", async (req, res) => {
    const { id } = parse(idParamSchema, req.params);
    const { targetLanguage } = parse(translateSchema, req.body ?? {});
    res.json(await service.translate(id, targetLanguage));
  });

  api.post("/sops/:id/runs", (req, res) => {
    const { id } = parse(idParamSchema, req.params);
    const input = parse(runSchema, req.body ?? {});
    res.status(201).json(service.recordRun(id, input));
  });

  api.get("/sops/:id/qr.png", async (req, res) => {
    const { id } = parse(idParamSchema, req.params);
    const sop = service.requireForExport(id);
    const png = await qrPng(shareLink(sop.shareToken));
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.send(png);
  });

  api.get("/sops/:id/qr.svg", async (req, res) => {
    const { id } = parse(idParamSchema, req.params);
    const sop = service.requireForExport(id);
    const svg = await qrSvg(shareLink(sop.shareToken));
    res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.send(svg);
  });

  api.get("/sops/:id/pdf", async (req, res) => {
    const { id } = parse(idParamSchema, req.params);
    const lang = typeof req.query.lang === "string" && /^[a-z]{2,3}(-[a-z0-9]{2,8})?$/i.test(req.query.lang) ? req.query.lang : undefined;
    const base = service.requireForExport(id);
    const detail = lang ? await service.translate(id, lang) : base;
    const pdf = await renderSopPdf(detail, { uploadsDir: config.uploadsDir, shareLink: shareLink(base.shareToken), fontPath: config.pdfFontPath });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'inline; filename="' + asciiFilename(detail.title, "pdf") + '"; filename*=UTF-8\'\'' + encodeURIComponent(detail.title) + ".pdf");
    res.send(pdf);
  });

  api.get("/ai-guides", (req, res) => {
    const { lang } = parse(aiGuideListQuerySchema, req.query);
    res.json({ guides: guides.list(lang) });
  });

  api.post("/ai-guides", async (req, res) => {
    const input = parse(createAiGuideSchema, req.body ?? {});
    res.status(201).json({ guide: await guides.create(input) });
  });

  api.post("/ai-guides/practice", practiceLimiter, async (req, res) => {
    const input = parse(practiceSchema, req.body ?? {});
    res.json(await guides.practice(input));
  });

  api.get("/ai-guides/:id", (req, res) => {
    const { id } = parse(aiGuideIdParamSchema, req.params);
    const { lang } = parse(aiGuideListQuerySchema, req.query);
    res.json({ guide: guides.get(id, lang) });
  });

  api.delete("/ai-guides/:id", (req, res) => {
    const { id } = parse(aiGuideIdParamSchema, req.params);
    guides.delete(id);
    res.json({ ok: true });
  });

  api.get("/ai-courses", (req, res) => {
    const { lang } = parse(aiGuideListQuerySchema, req.query);
    res.json({ courses: guides.listCourses(lang) });
  });

  api.get("/ai-phrases", (req, res) => {
    const { lang } = parse(aiGuideListQuerySchema, req.query);
    res.json({ groups: guides.listPhrases(lang) });
  });

  app.use("/api/v1", api);

  app.get("/favicon.ico", (_req, res) => {
    res.status(204).end();
  });

  app.get("/uploads/:filename", (req, res, next) => {
    const filename = String(req.params.filename);
    const ext = path.extname(filename).toLowerCase();
    const type = SERVABLE_UPLOAD_TYPES[ext];
    if (!SAFE_UPLOAD_NAME.test(filename) || filename.includes("..") || !type) throw new NotFoundError("File not found");
    res.setHeader("Content-Type", type);
    res.setHeader("Cache-Control", "public, max-age=86400");
    if (!type.startsWith("image/")) res.setHeader("Content-Disposition", "inline");
    res.sendFile(filename, { root: config.uploadsDir, dotfiles: "deny" }, (err) => {
      if (err) next(new NotFoundError("File not found"));
    });
  });

  app.get("/s/:shareToken", (req, res) => {
    const parsed = shareTokenParamSchema.safeParse(req.params);
    const requestedLang = typeof req.query.lang === "string" ? req.query.lang : undefined;
    const uiLang = resolveUiLang(requestedLang, "bg");
    const sop = parsed.success ? service.getByShareToken(parsed.data.shareToken, requestedLang) : null;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", SITE_CSP);
    if (!sop) {
      res.status(404).send(renderNotFound(uiLang));
      return;
    }
    res.send(renderViewer(sop, shareLink(sop.shareToken), uiLang));
  });

  app.get("/g/:shareToken", (req, res) => {
    const parsed = guideShareTokenParamSchema.safeParse(req.params);
    const uiLang = resolveUiLang(req.query.lang, "bg");
    const guide = parsed.success ? guides.getByShareToken(parsed.data.shareToken, uiLang) : null;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", SITE_CSP);
    res.setHeader("Permissions-Policy", "camera=(), microphone=(self), geolocation=()");
    if (!guide) {
      res.status(404).send(renderNotFound(uiLang));
      return;
    }
    let courseContext: GuideCourseContext | undefined;
    if (guide.isBuiltIn && guide.assistant !== "general") {
      const course = guides.getCourse(guide.assistant, uiLang);
      if (course) {
        const idx = course.lessons.findIndex((l) => l.shareToken === guide.shareToken);
        const next = idx >= 0 && idx + 1 < course.lessons.length ? course.lessons[idx + 1] : undefined;
        courseContext = {
          courseName: course.name,
          courseHref: langHref("/learn/" + course.assistant, uiLang),
          ...(next ? { nextLessonHref: langHref("/g/" + next.shareToken, uiLang) } : {}),
        };
      }
    }
    res.send(renderAiGuide(guide, uiLang, courseContext));
  });

  app.get("/", (req, res) => {
    const lang = siteLang(req.query.lang);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", SITE_CSP);
    res.send(renderLanding(service.list({}), lang, config.supportEmail, guides.list(lang), guides.listCourses(lang)));
  });

  app.get("/learn/:assistant", (req, res) => {
    const lang = siteLang(req.query.lang);
    const course = guides.getCourse(String(req.params.assistant), lang);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", SITE_CSP);
    if (!course) {
      res.status(404).send(renderNotFound(lang));
      return;
    }
    res.send(renderCoursePage(course, lang));
  });

  app.get("/choose", (req, res) => {
    const lang = siteLang(req.query.lang);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", SITE_CSP);
    res.send(renderChoosePage(guides.listCourses(lang), lang));
  });

  app.get("/phrases", (req, res) => {
    const lang = siteLang(req.query.lang);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", SITE_CSP);
    res.send(renderPhrasesPage(guides.listPhrases(lang), lang));
  });

  app.get("/privacy", (req, res) => {
    const lang = siteLang(req.query.lang);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", SITE_CSP);
    res.send(renderPrivacy(lang, config.supportEmail));
  });

  app.get("/terms", (req, res) => {
    const lang = siteLang(req.query.lang);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Security-Policy", SITE_CSP);
    res.send(renderTerms(lang, config.supportEmail));
  });

  app.use((req, _res, next) => {
    next(new HttpError(404, "Route not found: " + req.method + " " + req.path));
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof HttpError) {
      res.status(err.status).json({ error: { message: err.message, ...(err.details ? { details: err.details } : {}) } });
      return;
    }
    if (err instanceof BuiltInGuideError) {
      res.status(400).json({ error: { message: err.message } });
      return;
    }
    if (err instanceof NotFoundError) {
      res.status(404).json({ error: { message: err.message } });
      return;
    }
    if (err instanceof UnsupportedMediaError) {
      res.status(415).json({ error: { message: err.message } });
      return;
    }
    if (err instanceof multer.MulterError) {
      const status = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
      res.status(status).json({ error: { message: err.message, code: err.code } });
      return;
    }
    if (err instanceof UpstreamError) {
      res.status(502).json({ error: { message: err.message } });
      return;
    }
    if (err instanceof SyntaxError && "body" in err) {
      res.status(400).json({ error: { message: "Invalid JSON body" } });
      return;
    }
    console.error(err);
    res.status(500).json({ error: { message: "Internal server error" } });
  });

  return app;
}
