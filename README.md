# ReadFlow AI — Intelligent Reading Assistant (Phase 1 MVP)

An interactive web-based reading and comprehension platform built with Next.js, TypeScript, Tailwind CSS, and PDF.js.

## Features Included in Phase 1 MVP
- **Landing Page + Live Interactive Demo (`/`)**: Click any highlighted word to test contextual English + Urdu + Roman Urdu explanations without signing up.
- **Intelligent Reading Workspace (`/reader`)**:
  - Upload digital text-selectable **PDF** and **TXT** files, or open built-in IELTS / CSS / Academic samples.
  - Scanned-PDF detection warning when a PDF lacks a selectable text layer.
  - Click any word for a Floating UI contextual popup with IPA, audio pronunciation, contextual meaning, Urdu/multilingual translation, and 1-click Save.
  - Highlight any sentence or paragraph for Translate, Simplify (CEFR-adaptive), Explain, Listen, and Highlight actions.
  - Collapsible Right-Side Context Drawer (`Details / AI`, `Highlights`, `Doc Vocabulary`).
  - Light, Sepia, and Dark reading themes.
- **Vocabulary Notebook & Flashcards (`/vocabulary`)**: Search, filter, and review saved words in their original sentence context.
- **Pricing Page (`/pricing`)**: Dual PKR / USD pricing toggle for Pakistan-first and international users.
- **Database Schema (`supabase/schema.sql`)**: Ready for Supabase Auth, PostgreSQL RLS, and PayFast/Safepay webhooks.

## Deploy to Vercel (Zero Local Disk Usage)
1. Push this repository to GitHub.
2. Import the GitHub repository in [Vercel](https://vercel.com/new).
3. (Optional) Add `OPENAI_API_KEY` or `GEMINI_API_KEY` in Vercel → **Settings → Environment Variables** for live AI definitions on any word or sentence. Without keys, the app uses its built-in fallback dictionary.
4. Click **Deploy**.
