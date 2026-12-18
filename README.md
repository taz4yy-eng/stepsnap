# StepSnap Backend API + Web SOP Viewer

REST API for the StepSnap Android app (camera / screen / voice+photo recordings → AI SOP) and a public, mobile-first web viewer with checklist mode and printable QR sticker.

## Run

    npm install
    cp .env.example .env   # optional
    npm run build
    npm start              # http://localhost:4000

Requires Node.js >= 22.13 (uses the built-in `node:sqlite`). `ffmpeg`/`ffprobe` are optional: when present, step frames are extracted from uploaded videos.

Without `GEMINI_API_KEY` the server runs in **demo** mode and produces realistic structured SOPs from the title, notes, capture mode and language. With the key set, `GeminiAiProvider` calls `GEMINI_MODEL` (default `gemini-2.5-flash`) with structured JSON output.

On first start with an empty database, two Bulgarian demo SOPs are seeded (Бар и кухня, Склад и логистика) with illustrated step images.

## API

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/health` | `{ status, aiMode, version }` |
| GET | `/api/v1/sops?folder=&q=` | `{ items: SopSummary[] }` |
| POST | `/api/v1/sops/generate` | multipart: `media` (0–20 image/video/audio files), `title`, `folder`, `captureMode` (`camera` \| `screen` \| `voice_photos`), `language` (default `bg`), `notes` → 201 `SopDetail` |
| GET | `/api/v1/sops/:id` | `SopDetail` |
| PATCH | `/api/v1/sops/:id` | update `title`, `summary`, `folder`, `toolsRequired`, `safetyWarnings`, `steps` → `SopDetail` |
| DELETE | `/api/v1/sops/:id` | 204 |
| POST | `/api/v1/sops/:id/translate` | `{ targetLanguage }` → translated `SopDetail` (cached per SOP + language) |
| POST | `/api/v1/sops/:id/runs` | `{ completedStepIds, durationSeconds?, completedBy? }` → 201 run |
| GET | `/api/v1/sops/:id/qr.png` / `qr.svg` | QR code for PUBLIC_BASE_URL + `/s/{shareToken}` |
| GET | `/api/v1/sops/:id/pdf?lang=` | print-ready PDF with checklist and QR sticker |
| GET | `/uploads/:filename` | uploaded media and step images |
| GET | `/s/:shareToken?lang=` | public Web SOP Viewer |
| GET | `/api/v1/ai-guides?lang=` | `{ guides: AiGuide[] }` — „Научи AI“ lessons (custom first, then built-in) |
| GET | `/api/v1/ai-guides/:id` | `{ guide: AiGuide }` |
| POST | `/api/v1/ai-guides` | create a lesson; without `steps`, 3 beginner-friendly steps are generated → 201 `{ guide }` |
| DELETE | `/api/v1/ai-guides/:id` | delete a custom lesson (`400` for built-in) → `{ ok: true }` |
| POST | `/api/v1/ai-guides/practice` | `{ prompt, guideId?, stepNumber?, language? }` → `{ reply, coachingTip, mode }` |
| GET | `/g/:shareToken` | public „Научи AI“ lesson: simple mode, read aloud, copy phrase, built-in AI practice |
| GET | `/?lang=bg` | product landing page with live demo SOPs and pricing |
| GET | `/privacy`, `/terms` | Privacy Policy and Terms of Service (`?lang=bg` for Bulgarian) |

When `API_KEY` is set, all `/api/v1/sops*` routes require `x-api-key: <API_KEY>` or `Authorization: Bearer <API_KEY>` (401 otherwise). `/api/v1/health`, `/`, `/privacy`, `/terms`, `/s/*` and `/uploads/*` stay public.

## Contract notes

- `shareUrl` in `SopSummary` and `SopDetail` is an absolute URL: `PUBLIC_BASE_URL` (trailing slash trimmed) + `/s/{shareToken}`. `imageUrl` on steps stays relative (`/uploads/{filename}`) and is resolved against the API base URL by the client.
- `POST /api/v1/sops/:id/translate` returns the translated `SopDetail` and caches it in the `sop_translations` table without overwriting the base SOP. A later `GET /api/v1/sops/:id` still returns the original language. If `targetLanguage` equals the SOP language, the base SOP is returned.
- `GET /api/v1/sops/:id/pdf?lang=<code>` renders the PDF in that language, translating and caching it on first use when no cached translation exists.
- `GET /s/:shareToken?lang=<code>` shows the cached translation for that language; if none is cached yet, it shows the base SOP.

## Deploy

`Dockerfile` with `render.yaml` (Render) or `railway.json` (Railway) builds a production image (Node 24, ffmpeg, DejaVu fonts) with data on `/app/data`. Set `PUBLIC_BASE_URL` to the deployed HTTPS URL so QR codes and share links point to it.

Errors: `{ "error": { "message": string, "details"?: [...] } }` with 400, 404, 413, 415 or 502.

## Structure

    src/domain/          entities and domain errors
    src/application/     use cases (SopService) and ports (SopRepository, SopAiProvider, FrameExtractor)
    src/infrastructure/  SQLite repository, AI providers, ffmpeg frames, QR, PDF, seed data
    src/presentation/    Express HTTP routes, upload handling, Zod validation, web viewer
    assets/seed/         seed step illustrations
