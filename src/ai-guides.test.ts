import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import { AiGuideService } from "./application/ai-guide-service.js";
import { SopService } from "./application/sop-service.js";
import { DemoAiProvider } from "./infrastructure/ai/demo-ai-provider.js";
import { GroqAiGuideTutor } from "./infrastructure/ai/groq-ai-guide-tutor.js";
import { GuidedAiGuideTutor } from "./infrastructure/ai/guided-ai-guide-tutor.js";
import type { Config } from "./infrastructure/config.js";
import { SqliteAiGuideRepository } from "./infrastructure/db/sqlite-ai-guide-repository.js";
import { SqliteSopRepository } from "./infrastructure/db/sqlite-sop-repository.js";
import { FfmpegFrameExtractor } from "./infrastructure/media/ffmpeg-frame-extractor.js";
import { seedAiGuidesIfMissing } from "./infrastructure/seed/ai-guide-seed.js";
import { seedIfEmpty } from "./infrastructure/seed/seed.js";
import { createApp } from "./presentation/http/app.js";

const BASE = "https://stepsnap-production.up.railway.app";

describe("AI guides, multilingual flagship UI & free AI", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "stepsnap-guides-"));
  const dbPath = path.join(dir, "test.db");
  let server: ReturnType<ReturnType<typeof createApp>["listen"]>;
  let url = "";
  let guideRepo: SqliteAiGuideRepository;
  let sopRepo: SqliteSopRepository;

  before(async () => {
    const config: Config = {
      port: 0,
      publicBaseUrl: BASE,
      dataDir: dir,
      uploadsDir: dir,
      databasePath: dbPath,
      geminiApiKey: null,
      geminiModel: "gemini-2.5-flash",
      groqApiKey: null,
      groqModel: "llama-3.3-70b-versatile",
      maxUploadMb: 10,
      apiKey: null,
      supportEmail: "support@stepsnap.app",
    };
    sopRepo = new SqliteSopRepository(dbPath);
    seedIfEmpty(sopRepo, dir);
    guideRepo = new SqliteAiGuideRepository(dbPath);
    seedAiGuidesIfMissing(guideRepo);
    seedAiGuidesIfMissing(guideRepo);
    const app = createApp(
      new SopService(sopRepo, new DemoAiProvider(), new FfmpegFrameExtractor(dir), BASE),
      config,
      new AiGuideService(guideRepo, new GuidedAiGuideTutor(), BASE),
    );
    server = app.listen(0);
    await new Promise((resolve) => server.once("listening", resolve));
    url = "http://127.0.0.1:" + (server.address() as AddressInfo).port;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
    guideRepo.close();
    sopRepo.close();
    rmSync(dir, { recursive: true, force: true });
  });

  const json = (method: string, body: unknown) => ({
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  it("reports accurate health aiMode and tutorMode for demo and groq", async () => {
    const res = await fetch(url + "/api/v1/health");
    assert.equal(res.status, 200);
    const body = (await res.json()) as { status: string; aiMode: string; tutorMode: string };
    assert.equal(body.status, "ok");
    assert.equal(body.aiMode, "demo");
    assert.equal(body.tutorMode, "guided");

    // Verify Groq mode reporting in health when GroqAiGuideTutor is wired
    const groqApp = createApp(
      new SopService(sopRepo, new DemoAiProvider(), new FfmpegFrameExtractor(dir), BASE),
      {
        port: 0,
        publicBaseUrl: BASE,
        dataDir: dir,
        uploadsDir: dir,
        databasePath: dbPath,
        geminiApiKey: null,
        geminiModel: "gemini-2.5-flash",
        groqApiKey: "test-placeholder-only",
        groqModel: "llama-3.3-70b-versatile",
        maxUploadMb: 10,
        apiKey: null,
        supportEmail: "support@stepsnap.app",
      },
      new AiGuideService(guideRepo, new GroqAiGuideTutor("test-placeholder-only"), BASE),
    );
    const groqSrv = groqApp.listen(0);
    await new Promise((resolve) => groqSrv.once("listening", resolve));
    const groqUrl = "http://127.0.0.1:" + (groqSrv.address() as AddressInfo).port;
    try {
      const gRes = await fetch(groqUrl + "/api/v1/health");
      const gBody = (await gRes.json()) as { aiMode: string; tutorMode: string };
      assert.equal(gBody.aiMode, "groq");
      assert.equal(gBody.tutorMode, "groq");
    } finally {
      await new Promise((resolve) => groqSrv.close(resolve));
    }
  });

  it("returns 16 Bulgarian built-in guides across 4 assistants and localizes all of them into en, es, it, fr", async () => {
    const defRes = await fetch(url + "/api/v1/ai-guides");
    assert.equal(defRes.status, 200);
    const defData = (await defRes.json()) as {
      guides: Array<{
        id: string;
        shareToken: string;
        assistant: string;
        courseOrder: number;
        lessonOrder: number;
        language: string;
        title: string;
        steps: Array<{ tapZone: string }>;
      }>;
    };
    assert.equal(defData.guides.length, 16);
    assert.equal(defData.guides[0]!.language, "bg");
    assert.equal(defData.guides[0]!.assistant, "chatgpt");
    assert.equal(defData.guides[0]!.courseOrder, 1);
    assert.equal(defData.guides[0]!.lessonOrder, 1);
    assert.match(defData.guides[0]!.title, /Първи стъпки с ChatGPT/);

    // Old share tokens remain attached to ChatGPT
    for (const tok of ["glasbezpisan", "snimkalekars", "pismoilipozd", "proveriizmam"]) {
      const g = defData.guides.find((item) => item.shareToken === tok);
      assert.ok(g, "Missing preserved shareToken " + tok);
      assert.equal(g!.assistant, "chatgpt");
    }

    for (const g of defData.guides) {
      assert.ok(g.steps.length >= 4 && g.steps.length <= 6, "Expected 4-6 steps for " + g.id);
    }

    const expected: Record<string, RegExp> = {
      en: /First steps with ChatGPT/,
      es: /Primeros pasos con ChatGPT/,
      it: /Primi passi con ChatGPT/,
      fr: /Premiers pas avec ChatGPT/,
    };
    for (const [lang, pattern] of Object.entries(expected)) {
      const r = await fetch(url + "/api/v1/ai-guides?lang=" + lang);
      assert.equal(r.status, 200);
      const d = (await r.json()) as { guides: Array<{ language: string; title: string; steps: Array<{ title: string }> }> };
      assert.equal(d.guides.length, 16);
      assert.equal(d.guides[0]!.language, lang);
      assert.match(d.guides[0]!.title, pattern);
      assert.equal(d.guides[0]!.steps.length, 5);
    }
  });

  it("exposes /api/v1/ai-courses and /api/v1/ai-phrases in all 5 languages", async () => {
    for (const lang of ["bg", "en", "es", "it", "fr"]) {
      const cRes = await fetch(url + "/api/v1/ai-courses?lang=" + lang);
      assert.equal(cRes.status, 200);
      const cData = (await cRes.json()) as {
        courses: Array<{ assistant: string; lessonCount: number; lessons: Array<{ shareToken: string; stepCount: number }> }>;
      };
      assert.deepEqual(
        cData.courses.map((c) => c.assistant),
        ["chatgpt", "gemini", "claude", "grok"],
      );
      for (const course of cData.courses) {
        assert.equal(course.lessonCount, 4);
        assert.equal(course.lessons.length, 4);
        for (const l of course.lessons) assert.equal(l.stepCount, 5);
      }

      const pRes = await fetch(url + "/api/v1/ai-phrases?lang=" + lang);
      assert.equal(pRes.status, 200);
      const pData = (await pRes.json()) as { groups: Array<{ id: string; phrases: Array<{ id: string; text: string }> }> };
      assert.deepEqual(
        pData.groups.map((g) => g.id),
        ["medicine", "bill", "letter", "scam", "simpler"],
      );
      for (const grp of pData.groups) {
        assert.ok(grp.phrases.length >= 3);
      }
    }
  });

  it("keeps custom guides in their original language and refuses to delete built-in guides", async () => {
    const created = await fetch(
      url + "/api/v1/ai-guides",
      json("POST", {
        title: "Моят личен урок <script>alert(1)</script>",
        recipientName: "Мамо",
        personalNote: "следвай синия бутон спокойно.",
        language: "bg",
      }),
    );
    assert.equal(created.status, 201);
    const { guide } = (await created.json()) as { guide: { id: string; shareToken: string; language: string; title: string } };
    assert.equal(guide.language, "bg");

    // When listing in English, custom guide stays in its original Bulgarian language
    const enList = (await (await fetch(url + "/api/v1/ai-guides?lang=en")).json()) as {
      guides: Array<{ id: string; language: string; title: string }>;
    };
    const found = enList.guides.find((g) => g.id === guide.id);
    assert.ok(found);
    assert.equal(found!.language, "bg");
    assert.match(found!.title, /Моят личен урок/);

    // XSS escaping on /g/:shareToken
    const html = await (await fetch(url + "/g/" + guide.shareToken)).text();
    assert.ok(!html.includes("<script>alert(1)</script>"));
    assert.ok(html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));

    // Built-in cannot be deleted; custom can
    assert.equal((await fetch(url + "/api/v1/ai-guides/guide-voice-basics", { method: "DELETE" })).status, 400);
    assert.equal((await fetch(url + "/api/v1/ai-guides/" + guide.id, { method: "DELETE" })).status, 200);
  });

  it("answers practice prompts in all 5 languages and enforces 20 req / 10 min rate limit", async () => {
    const checks: Array<[string, string, RegExp]> = [
      ["bg", "Получих странен SMS от банка", /съмнително|ПИН/i],
      ["en", "I got a weird bank SMS", /suspicious|PIN/i],
      ["es", "Recibí un SMS extraño del banco", /sospechoso|PIN/i],
      ["it", "Ho ricevuto un SMS strano dalla banca", /sospetto|PIN/i],
      ["fr", "J'ai reçu un SMS bizarre de la banque", /suspect|PIN/i],
    ];
    for (const [language, prompt, pattern] of checks) {
      const res = await fetch(url + "/api/v1/ai-guides/practice", json("POST", { prompt, language }));
      assert.equal(res.status, 200);
      const data = (await res.json()) as { reply: string; coachingTip: string; mode: string };
      assert.equal(data.mode, "guided");
      assert.match(data.reply, pattern);
      assert.ok(data.coachingTip.length > 10);
    }

    // 5 requests already made from same IP; send 15 more -> 200, then 21st -> 429
    for (let i = 0; i < 15; i += 1) {
      const r = await fetch(url + "/api/v1/ai-guides/practice", json("POST", { prompt: "Help me " + i, language: "en" }));
      assert.equal(r.status, 200);
    }
    const limited = await fetch(url + "/api/v1/ai-guides/practice", json("POST", { prompt: "One too many", language: "en" }));
    assert.equal(limited.status, 429);
    assert.ok(limited.headers.get("retry-after"));
  });

  it("renders dark flagship theme, tutorial modal, and 5-lang switcher across all pages without old beige/orange", async () => {
    const pages = ["/", "/?lang=en", "/learn/chatgpt", "/learn/gemini?lang=en", "/learn/claude?lang=es", "/learn/grok?lang=fr", "/choose", "/phrases?lang=it", "/g/glasbezpisan", "/g/geminipirvi1?lang=fr", "/privacy?lang=es", "/terms?lang=it"];
    for (const p of pages) {
      const res = await fetch(url + p);
      assert.equal(res.status, 200, "Expected 200 for " + p);
      const html = await res.text();
      assert.ok(html.includes("#0B0D10"), "Missing dark canvas on " + p);
      assert.ok(html.includes("#5B8CFF"), "Missing accent blue on " + p);
      assert.ok(html.includes("#3EE0B0"), "Missing mint on " + p);
      assert.ok(html.includes("Manrope"), "Missing Manrope font on " + p);
      assert.ok(!html.includes("#F6F4EF"), "Old beige still present on " + p);
      assert.ok(!html.includes("#D94E1F"), "Old orange still present on " + p);
      assert.ok(html.includes("theme-toggle"), "Missing theme toggle on " + p);
      assert.ok(html.includes("lang-select"), "Missing language switcher on " + p);
    }

    // Tutorial modal on / and /g/:shareToken
    const homeHtml = await (await fetch(url + "/")).text();
    assert.ok(homeHtml.includes("tut-backdrop"));
    assert.ok(homeHtml.includes("Как работи"));
    const guideHtml = await (await fetch(url + "/g/glasbezpisan?lang=en")).text();
    assert.ok(guideHtml.includes("tut-backdrop"));
    assert.ok(guideHtml.includes("How it works"));
    assert.ok(guideHtml.includes("First steps with ChatGPT"));

    // SOP viewer /s/:shareToken
    const sops = (await (await fetch(url + "/api/v1/sops")).json()) as { items: Array<{ shareToken: string }> };
    assert.ok(sops.items.length > 0);
    const sopHtml = await (await fetch(url + "/s/" + sops.items[0]!.shareToken + "?lang=en")).text();
    assert.ok(sopHtml.includes("#0B0D10"));
    assert.ok(!sopHtml.includes("#F6F4EF"));
    assert.ok(!sopHtml.includes("#D94E1F"));
    assert.ok(sopHtml.includes("lang-select"));
    assert.equal((await fetch(url + "/learn/unknown")).status, 404);
    assert.ok(homeHtml.includes("OpenAI, Google, Anthropic"));
  });
});
