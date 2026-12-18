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
import { createApp } from "./presentation/http/app.js";

const BASE = "https://stepsnap-production.up.railway.app";

describe("AI guides", () => {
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

  it("seeds the 4 built-in guides exactly once with public share URLs", async () => {
    const res = await fetch(url + "/api/v1/ai-guides");
    assert.equal(res.status, 200);
    const { guides } = (await res.json()) as { guides: Array<Record<string, unknown>> };
    assert.deepEqual(
      guides.map((g) => g.id),
      ["guide-voice-basics", "guide-photo-medicine-bill", "guide-write-message", "guide-scam-check"],
    );
    for (const g of guides) {
      assert.equal(g.shareUrl, BASE + "/g/" + String(g.shareToken));
      assert.equal(g.isBuiltIn, true);
      assert.equal((g.steps as unknown[]).length, 3);
    }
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

  it("creates a custom guide with generated steps, lists it first, and deletes it", async () => {
    const bad = await fetch(url + "/api/v1/ai-guides", json("POST", { title: "ab" }));
    assert.equal(bad.status, 400);

    const created = await fetch(
      url + "/api/v1/ai-guides",
      json("POST", { title: "Как да платя сметката за ток онлайн", notes: "Покажи на мама стъпка по стъпка." }),
    );
    assert.equal(created.status, 201);
    const { guide } = (await created.json()) as { guide: { id: string; category: string; difficulty: string; createdBy: string; steps: unknown[]; shareToken: string } };
    assert.equal(guide.category, "custom");
    assert.equal(guide.difficulty, "starter");
    assert.equal(guide.createdBy, "От близък");
    assert.equal(guide.steps.length, 3);

    const list = (await (await fetch(url + "/api/v1/ai-guides")).json()) as { guides: Array<{ id: string }> };
    assert.equal(list.guides[0]?.id, guide.id);
    assert.equal(list.guides.length, 5);

    const page = await fetch(url + "/g/" + guide.shareToken);
    assert.equal(page.status, 200);

    assert.equal((await fetch(url + "/api/v1/ai-guides/" + guide.id, { method: "DELETE" })).status, 200);
    assert.equal((await fetch(url + "/api/v1/ai-guides/" + guide.id)).status, 404);
    assert.equal((await fetch(url + "/api/v1/ai-guides/" + guide.id, { method: "DELETE" })).status, 404);
  });

  it("keeps explicit steps and refuses to delete built-in guides", async () => {
    const created = await fetch(
      url + "/api/v1/ai-guides",
      json("POST", {
        title: "Video call with grandchildren",
        language: "en",
        category: "voice",
        steps: [{ title: "Open the app", instruction: "Tap the green phone icon." }],
      }),
    );
    const { guide } = (await created.json()) as { guide: { id: string; steps: Array<{ stepNumber: number; sayOrType: null }> } };
    assert.equal(guide.steps.length, 1);
    assert.equal(guide.steps[0]?.sayOrType, null);
    await fetch(url + "/api/v1/ai-guides/" + guide.id, { method: "DELETE" });

    const del = await fetch(url + "/api/v1/ai-guides/guide-voice-basics", { method: "DELETE" });
    assert.equal(del.status, 400);
  });

  it("answers practice prompts with topic-aware guided replies", async () => {
    const cases: Array<[string, RegExp]> = [
      ["Как да разбера листовката на лекарството?", /аптекар/],
      ["Колко трябва да платя по сметката за ток?", /сметк/],
      ["Този SMS от банката измама ли е?", /ПИН/],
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

  it("renders the public guide page with simple mode, listen, copy and practice, escaping content", async () => {
    const res = await fetch(url + "/g/glasbezpisan");
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /text\/html/);
    assert.match(res.headers.get("permissions-policy") ?? "", /microphone=\(self\)/);
    const html = await res.text();
    for (const marker of ["Лесен режим", "Чуй на глас", "Копирай фразата", "Пробвай сега", "Изпрати на AI", "Стъпка 1 от 3", "speechSynthesis", "/api/v1/ai-guides/practice"]) {
      assert.ok(html.includes(marker), "missing " + marker);
    }
    assert.equal((await fetch(url + "/g/doesnotexist")).status, 404);

    const created = await fetch(url + "/api/v1/ai-guides", json("POST", { title: "<script>alert(1)</script> урок", subtitle: "\"><img src=x onerror=alert(2)>" }));
    const { guide } = (await created.json()) as { guide: { id: string; shareToken: string } };
    const evil = await (await fetch(url + "/g/" + guide.shareToken)).text();
    assert.ok(!evil.includes("<script>alert(1)</script>"));
    assert.ok(evil.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
    assert.ok(!evil.includes("<img src=x"));
    await fetch(url + "/api/v1/ai-guides/" + guide.id, { method: "DELETE" });
  });

  it("shows the Learn AI section on the landing page", async () => {
    for (const suffix of ["/", "/?lang=bg"]) {
      const res = await fetch(url + suffix);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes('id="learn-ai"'));
      for (const token of ["glasbezpisan", "snimkalekars", "pismoilipozd", "proveriizmam"]) assert.ok(html.includes('href="/g/' + token + '"'));
    }
  });
});
