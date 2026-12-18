import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import { AiGuideService } from "./application/ai-guide-service.js";
import { SopService } from "./application/sop-service.js";
import { DemoAiProvider } from "./infrastructure/ai/demo-ai-provider.js";
import { GuidedAiGuideTutor } from "./infrastructure/ai/guided-ai-guide-tutor.js";
import type { Config } from "./infrastructure/config.js";
import { SqliteAiGuideRepository } from "./infrastructure/db/sqlite-ai-guide-repository.js";
import { SqliteSopRepository } from "./infrastructure/db/sqlite-sop-repository.js";
import { FfmpegFrameExtractor } from "./infrastructure/media/ffmpeg-frame-extractor.js";
import { seedAiGuidesIfMissing } from "./infrastructure/seed/ai-guide-seed.js";
import { seedIfEmpty } from "./infrastructure/seed/seed.js";
import { createApp } from "./presentation/http/app.js";

const BASE = "https://stepsnap-production.up.railway.app";

describe("AI guides & SOP v2", () => {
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

  const json = (method: string, body: unknown) => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

  it("seeds and upserts the 4 built-in guides with tapZone, whereToTap, whenToTap, whatAiCanDo, personalNote", async () => {
    const res = await fetch(url + "/api/v1/ai-guides");
    assert.equal(res.status, 200);
    const { guides } = (await res.json()) as {
      guides: Array<{
        id: string;
        shareToken: string;
        shareUrl: string;
        isBuiltIn: boolean;
        personalNote: string | null;
        whatAiCanDo: string | null;
        steps: Array<{ tapZone: string; whereToTap: string | null; whenToTap: string | null }>;
      }>;
    };
    assert.deepEqual(
      guides.map((g) => g.id),
      ["guide-voice-basics", "guide-photo-medicine-bill", "guide-write-message", "guide-scam-check"],
    );
    for (const g of guides) {
      assert.equal(g.shareUrl, BASE + "/g/" + g.shareToken);
      assert.equal(g.isBuiltIn, true);
      assert.ok(g.whatAiCanDo && g.whatAiCanDo.length > 20);
      assert.ok(g.personalNote && g.personalNote.length > 10);
      assert.equal(g.steps.length, 3);
      for (const s of g.steps) {
        assert.ok(s.tapZone);
        assert.ok(s.whereToTap);
        assert.ok(s.whenToTap);
      }
    }
    assert.deepEqual(guides[0]!.steps.map((s) => s.tapZone), ["open-app", "mic", "send"]);
    assert.deepEqual(guides[1]!.steps.map((s) => s.tapZone), ["camera", "input", "send"]);
    assert.deepEqual(guides[2]!.steps.map((s) => s.tapZone), ["upload", "input", "send"]);
    assert.deepEqual(guides[3]!.steps.map((s) => s.tapZone), ["input", "send", "none"]);

    const bg = (await (await fetch(url + "/api/v1/ai-guides?lang=bg")).json()) as { guides: unknown[] };
    assert.equal(bg.guides.length, 4);
    const en = (await (await fetch(url + "/api/v1/ai-guides?lang=en")).json()) as { guides: unknown[] };
    assert.equal(en.guides.length, 0);
  });

  it("gets a guide by id and returns 404 for unknown ids", async () => {
    const ok = await fetch(url + "/api/v1/ai-guides/guide-scam-check");
    assert.equal(ok.status, 200);
    assert.equal(((await ok.json()) as { guide: { category: string } }).guide.category, "safety");
    assert.equal((await fetch(url + "/api/v1/ai-guides/guide_missing")).status, 404);
  });

  it("creates a custom guide with personalNote, recipientName, whatAiCanDo and generated step cues", async () => {
    const bad = await fetch(url + "/api/v1/ai-guides", json("POST", { title: "ab" }));
    assert.equal(bad.status, 400);

    const created = await fetch(
      url + "/api/v1/ai-guides",
      json("POST", {
        title: "Как да кача снимка в обява",
        recipientName: "Мамо",
        personalNote: "не можеш да счупиш нищо — просто следвай оранжевия бутон.",
        whatAiCanDo: "AI ще ти подскаже точно кой бутон да натиснеш.",
        notes: "Покажи на мама стъпка по стъпка.",
      }),
    );
    assert.equal(created.status, 201);
    const { guide } = (await created.json()) as {
      guide: {
        id: string;
        category: string;
        difficulty: string;
        createdBy: string;
        personalNote: string | null;
        whatAiCanDo: string | null;
        steps: Array<{ tapZone: string; whereToTap: string | null; whenToTap: string | null }>;
        shareToken: string;
      };
    };
    assert.equal(guide.category, "custom");
    assert.equal(guide.difficulty, "starter");
    assert.equal(guide.createdBy, "От близък");
    assert.equal(guide.personalNote, "Мамо, не можеш да счупиш нищо — просто следвай оранжевия бутон.");
    assert.equal(guide.whatAiCanDo, "AI ще ти подскаже точно кой бутон да натиснеш.");
    assert.equal(guide.steps.length, 3);
    assert.ok(guide.steps[0]?.whereToTap);
    assert.ok(guide.steps[0]?.whenToTap);

    const list = (await (await fetch(url + "/api/v1/ai-guides")).json()) as { guides: Array<{ id: string }> };
    assert.equal(list.guides[0]?.id, guide.id);
    assert.equal(list.guides.length, 5);

    const page = await fetch(url + "/g/" + guide.shareToken);
    assert.equal(page.status, 200);
    const html = await page.text();
    assert.ok(html.includes("Мамо, не можеш да счупиш нищо"));

    assert.equal((await fetch(url + "/api/v1/ai-guides/" + guide.id, { method: "DELETE" })).status, 200);
    assert.equal((await fetch(url + "/api/v1/ai-guides/" + guide.id)).status, 404);
    assert.equal((await fetch(url + "/api/v1/ai-guides/" + guide.id, { method: "DELETE" })).status, 404);
  });

  it("keeps explicit steps with tapZone/whereToTap/whenToTap and refuses to delete built-in guides", async () => {
    const created = await fetch(
      url + "/api/v1/ai-guides",
      json("POST", {
        title: "Video call with grandchildren",
        language: "en",
        category: "voice",
        recipientName: "Grandma",
        steps: [
          {
            title: "Open the app",
            instruction: "Tap the green phone icon.",
            tapZone: "open-app",
            whereToTap: "Green phone icon",
            whenToTap: "When you want to call",
          },
        ],
      }),
    );
    const { guide } = (await created.json()) as {
      guide: {
        id: string;
        personalNote: string | null;
        steps: Array<{ stepNumber: number; sayOrType: null; tapZone: string; whereToTap: string; whenToTap: string }>;
      };
    };
    assert.equal(guide.steps.length, 1);
    assert.equal(guide.steps[0]?.sayOrType, null);
    assert.equal(guide.steps[0]?.tapZone, "open-app");
    assert.equal(guide.steps[0]?.whereToTap, "Green phone icon");
    assert.equal(guide.steps[0]?.whenToTap, "When you want to call");
    assert.match(guide.personalNote ?? "", /^Grandma,/);
    await fetch(url + "/api/v1/ai-guides/" + guide.id, { method: "DELETE" });

    const del = await fetch(url + "/api/v1/ai-guides/guide-voice-basics", { method: "DELETE" });
    assert.equal(del.status, 400);
  });

  it("answers practice prompts with topic-aware guided replies including upload scenario", async () => {
    const cases: Array<[string, RegExp]> = [
      ["Как да разбера листовката на лекарството?", /аптекар/],
      ["Колко трябва да платя по сметката за ток?", /сметк/],
      ["Този SMS от банката измама ли е?", /ПИН/],
      ["Как да кача снимка и документ в този сайт?", /Прикачи|Избери файл/],
      ["Искам поздрав за рожден ден", /поздрав|текст/],
      ["Is this SMS from my bank a scam?", /PIN/],
    ];
    for (const [prompt, expected] of cases) {
      const res = await fetch(url + "/api/v1/ai-guides/practice", json("POST", { prompt, guideId: "guide-voice-basics", stepNumber: 2 }));
      assert.equal(res.status, 200);
      const body = (await res.json()) as { reply: string; coachingTip: string; mode: string };
      assert.equal(body.mode, "guided");
      assert.match(body.reply, expected);
      assert.ok(body.coachingTip.length > 0);
    }
    assert.equal((await fetch(url + "/api/v1/ai-guides/practice", json("POST", { prompt: "" }))).status, 400);
    assert.equal((await fetch(url + "/api/v1/ai-guides/practice", json("POST", { prompt: "x".repeat(2001) }))).status, 400);
  });

  it("renders redesigned /g/:shareToken with Manrope, Visual Tap Stage SVG, cues, modal practice and XSS escaping", async () => {
    const res = await fetch(url + "/g/glasbezpisan");
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /text\/html/);
    assert.match(res.headers.get("permissions-policy") ?? "", /microphone=\(self\)/);
    const html = await res.text();
    for (const marker of [
      "Manrope",
      "pulse-ring",
      "Стъпка 1 от 3",
      "Слушай",
      "Къде:",
      "Кога:",
      "Копирай",
      "Пробвай сам с AI",
      "Попитай AI",
      "speechSynthesis",
      "/api/v1/ai-guides/practice",
    ]) {
      assert.ok(html.includes(marker), "missing " + marker);
    }
    assert.equal((await fetch(url + "/g/doesnotexist")).status, 404);

    const created = await fetch(
      url + "/api/v1/ai-guides",
      json("POST", { title: "<script>alert(1)</script> урок", subtitle: '"><img src=x onerror=alert(2)>' }),
    );
    const { guide } = (await created.json()) as { guide: { id: string; shareToken: string } };
    const evil = await (await fetch(url + "/g/" + guide.shareToken)).text();
    assert.ok(!evil.includes("<script>alert(1)</script>"));
    assert.ok(evil.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
    assert.ok(!evil.includes("<img src=x"));
    await fetch(url + "/api/v1/ai-guides/" + guide.id, { method: "DELETE" });
  });

  it("returns SOPs with whereToTap/whenToTap/whatToSay and renders redesigned /s/:shareToken", async () => {
    const listRes = await fetch(url + "/api/v1/sops");
    assert.equal(listRes.status, 200);
    const { items } = (await listRes.json()) as { items: Array<{ id: string; shareToken: string }> };
    assert.ok(items.length >= 2);

    const detailRes = await fetch(url + "/api/v1/sops/" + items[0]!.id);
    assert.equal(detailRes.status, 200);
    const sop = (await detailRes.json()) as {
      steps: Array<{ whereToTap: string | null; whenToTap: string | null; whatToSay: string | null }>;
    };
    assert.ok(sop.steps.some((s) => Boolean(s.whereToTap)));
    assert.ok(sop.steps.some((s) => Boolean(s.whenToTap)));
    assert.ok(sop.steps.some((s) => Boolean(s.whatToSay)));

    const viewerRes = await fetch(url + "/s/" + items[0]!.shareToken);
    assert.equal(viewerRes.status, 200);
    const html = await viewerRes.text();
    for (const marker of ["Manrope", "1 стъпка", "Всички стъпки", "Къде натискаш:", "Кога:"]) {
      assert.ok(html.includes(marker), "missing SOP viewer marker: " + marker);
    }
  });

  it("shows the redesigned Learn AI and SOP sections on the landing page", async () => {
    for (const suffix of ["/", "/?lang=bg"]) {
      const res = await fetch(url + suffix);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes("Manrope"));
      assert.ok(html.includes('id="learn-ai"'));
      assert.ok(html.includes('id="sops"'));
      for (const token of ["glasbezpisan", "snimkalekars", "pismoilipozd", "proveriizmam"]) {
        assert.ok(html.includes('href="/g/' + token + '"'));
      }
    }
  });
});
