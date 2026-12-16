# StudyForge AI

Working study workspace: PDF.js extraction, page-cited extractive highlights, Gemini tutoring/document explanations, topic-based schedules with local progress and calendar export, editable PowerPoint presentations.

## Setup
npm ci
npm run dev

Use Vercel development to run `/api/study` locally. In Vercel set `GEMINI_API_KEY` as a server environment variable, and optionally `GEMINI_MODEL` (otherwise discovers available Flash models, with fallback on temporary model failures). Never prefix the key with VITE_. Redeploy after changing variables. GET `/api/study` reports configured status without exposing credentials.

PDFs up to 20 MB / 150 pages are parsed locally. Scanned PDFs require OCR and show a clear error. Source highlights work without AI; AI actions send document text to Google after the user clicks. AI context is capped at 60,000 characters and conversations at 40,000. Browser history and plans are stored locally; clear controls remove them. No account or cross-device sync is claimed. Rate limiting in the API is best effort per warm instance; configure platform-wide protection before heavy public use.

## Validation
npm run lint
npm run build
node --test tests/*.test.js

`tests/e2e.cjs` exercises real local PDFs, plan persistence and exports, and PowerPoint export. An AI key is required to verify actual Gemini answers. Provider error and missing configuration paths do not substitute canned answers.
