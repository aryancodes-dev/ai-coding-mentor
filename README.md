<div align="center">

# 🎓 AI Coding Mentor

### Learn to code with your AI mentor — level test, guided paths, real practice, mock tests.

![Version](https://img.shields.io/badge/version-1.0.0-indigo)
![License](https://img.shields.io/badge/license-MIT-green)
![PWA](https://img.shields.io/badge/PWA-installable-blue)
![Free](https://img.shields.io/badge/price-free-brightgreen)
![Pro](https://img.shields.io/badge/Pro-%E2%82%B9149%2Fmonth-orange)
![Platform](https://img.shields.io/badge/platform-web%20%7C%20PWA-lightgrey)

**Live site:** https://aryancodes-dev.github.io/ai-coding-mentor/

**Backend:** own Node.js + Express + SQLite backend (Render free tier)

</div>

---

## What it is

**AI Coding Mentor** is a complete, free coding-learning platform for students who are learning to code. It is the **2nd of 3 big platforms** by Aryan Kumar Shah (after [AI Campus OS](https://aryancodes-dev.github.io/ai-campus-os/) and before AI WhatsApp Shop OS).

It does not just show lessons. It **tests your level**, puts you on the **right path**, answers your **doubts with a real AI mentor**, lets you **run real code in the browser**, makes you **build real projects**, and finishes with **timed mock tests, mock interviews, and a certificate you actually earned**.

Everything works **on your device** — guest mode needs no account at all. Connect the free backend to sync progress, or add your own free Groq / Gemini key to unlock the live AI mentor.

> **No fake data. No demo content. No placeholder text.** Every lesson, question, snippet and project in this platform is real, and every trainer answer was verified by actually running the code.

---

## Features

| # | Feature | What you get |
|---|---------|--------------|
| 1 | **Level Test** | 15 real questions (Python, C, Java, JavaScript, DSA/logic). Places you as **Beginner / Intermediate / Advanced** and recommends your starting path. |
| 2 | **Learning Paths** | 6 paths — **Python, C, Java, JavaScript, DSA, Projects** — 48 lessons total (8 per path). Each lesson: concept + real example code + a check question. Progress saved. |
| 3 | **AI Mentor** | Ask any coding doubt in **English or Hinglish**. Uses your own free **Groq / Gemini** key (Settings → Developer Only). No key? An honest **offline mentor** answers from a 28-topic curated knowledge base — and says so. It never invents answers. |
| 4 | **Predict-the-Output Trainer** | 30 real snippets (Python 8, C 6, Java 6, JavaScript 6, DSA 4). Guess the output, then see the verified answer and why. Every answer was verified by running the code (node / python3 / gcc / javac). |
| 5 | **Code Playground** | Run real code in the browser: **JavaScript natively**, **Python via Skulpt**. C/Java: editor + samples + syntax highlighting, honestly labelled as editor-only (no fake execution). |
| 6 | **Project Builder** | 6 guided, completable projects: Number Guessing Game, To-Do App, Calculator, Quiz App, Portfolio Website, Rock-Paper-Scissors — steps + starter code + checklist. |
| 7 | **Doubt Solver** | Ask any doubt, get a step-by-step explanation, and **save it to your notes** with one tap. |
| 8 | **Mock Tests + Interviews** | 5 timed mock tests × 10 MCQs (Python, C, Java, JavaScript, DSA), 10-minute timer, score + review. 20 interview Q&A (10 HR + 10 technical) with model answers. |
| 9 | **Progress, Certificates, Community** | Dashboard with streak, per-path progress, mock history; a **completion certificate per finished path** (canvas PNG download, unique ID); community page with 18 real coding tips and a real leaderboard (backend only — no fake users). |
| 10 | **Free + Pro ₹149/month** | Pro features exist but are **locked for now** (AI Interviewer, advanced analytics, PDF certificates) — shown with a Pro badge, no payment flow, no fake checkout. Paid Pro comes only later, after users connect. |

### New-user onboarding

First visit shows a welcome card and a **5-step guide**: take the level test → pick a path → learn lessons → practise in the playground and trainer → take mock tests and earn certificates. The full guide and a real FAQ live on the **Help** page.

---

## How to use (new user, 5 steps)

1. **Take the level test** — Home → **Level Test**. Answer 15 questions. You get your level (Beginner / Intermediate / Advanced) and a recommended starting path. Save your level.
2. **Pick a learning path** — Open **Paths**, choose your path, and work through the lessons in order. Read the concept, study the example, answer the check question, mark the lesson done.
3. **Ask the mentor** — Stuck? Open **AI Mentor**, ask in English or Hinglish. For live AI answers, add a free Groq or Gemini key in **Settings → Developer Only** (links are on that page). Save useful answers to your notes.
4. **Practise** — Open **Trainer** to predict outputs, and **Playground** to write and run real code (JavaScript and Python run in the browser).
5. **Build and prove it** — Finish a project in **Projects**, then take a timed test in **Mock Tests**. Finish all 8 lessons of a path and download your **certificate** from the Certificate page.

No account is needed. Your progress is saved on your device. Log in (Gmail OTP or password) and connect the backend to sync it.

---

## How it works

### Architecture

```
Browser (static site on GitHub Pages)
  ├── 15 HTML pages + css/style.css + js/app.js (shared: theme, nav, auth, storage, AI client)
  ├── js/data/*.js (all lessons, questions, snippets, KB — plain data, no server needed)
  ├── PWA: manifest.webmanifest + sw.js + offline.html
  └── Optional: own backend (Render) for auth, sync, leaderboard
        └── Node.js + Express + SQLite (better-sqlite3) + JWT + nodemailer (Gmail OTP)
```

### Auth

- **Guest mode** — everything works on-device with `localStorage`. No account, no tracking.
- **Gmail OTP** — 6-digit code by email (10-minute expiry, single-use), or **password login** (bcrypt-hashed). JWT (30 days) for API calls.
- **Sync** — when a backend URL is set in Settings, progress and notes sync to your account.

### AI mentor

1. You ask a question (English or Hinglish).
2. If a Groq key is set, the mentor calls Groq (`llama-3.1-8b-instant`); if that fails and a Gemini key is set, it calls Gemini (`gemini-2.0-flash`). The answer is labelled **"Live AI — Groq"** or **"Live AI — Gemini"**.
3. If no key is set (or both fail), the **offline mentor** answers from the curated 28-topic knowledge base and is labelled **"Offline mentor — no AI key set"**. If it has no answer, it says so honestly and suggests the closest topics. Keys never leave your device except to the official Groq / Gemini APIs.

### Playground

- **JavaScript** runs natively in the browser (sandboxed `Function`, captured console).
- **Python** runs via [Skulpt](https://skulpt.org/) loaded from CDN — needs internet; if the CDN fails, the page says so honestly.
- **C / Java** are editor + samples + syntax highlighting only. The page says plainly: *"C / Java do not run in the browser — editor and samples only."*

### Certificates

A certificate is issued only when **all 8 lessons of a path are marked done** (checked from real progress data). It renders on a canvas with your name, path, date and a unique `ACM-XXXXXXXX` ID, and downloads as a PNG. No certificate is ever issued for unfinished work.

---

## How Aryan made it

**AI Coding Mentor** is the 2nd of Aryan Kumar Shah's 3 big platforms, built at **ultra level** — big and advanced, never small or child-level. The idea and full spec came from Aryan (15 Nov 2026): level test, six learning paths, AI mentor in English and Hinglish, the predict-the-output trainer (grown from his DryRun project), a real playground, guided projects, mock tests and interviews, progress with certificates and community, and free + Pro ₹149/month.

He built it with **Muse** as his coding partner: the platform was planned, built in parts (shell, paths, mentor, trainer, playground, projects, backend), and verified before delivery — every page served locally and checked, every JavaScript file syntax-checked, and **every trainer answer verified by actually running the code** (Python with python3, JavaScript with node, C with gcc, Java with javac). The build follows the same proven pattern as his AI Campus OS: static multi-page frontend + his own Node/Express/SQLite backend on Render's free tier.

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vanilla HTML + CSS + JavaScript (no framework, no build step) |
| Styling | Custom design system (dark + light themes, mobile-first, responsive) |
| Storage | `localStorage` on-device; SQLite on the backend |
| Python in browser | Skulpt 1.2.0 (CDN) |
| Backend | Node.js 22+, Express 4, better-sqlite3, jsonwebtoken, bcryptjs, nodemailer, dotenv |
| Auth | Gmail 6-digit OTP + password, JWT (30 days) |
| Hosting | GitHub Pages (frontend) + Render free tier (backend) |
| PWA | manifest.webmanifest, service worker, offline page, installable |
| SEO | sitemap.xml, robots.txt, llms.txt + llms-full.txt, JSON-LD (Course / FAQPage / WebApplication / HowTo / Quiz), Open Graph + Twitter cards |

---

## File structure

```
ai-coding-mentor/
├── index.html            Home + onboarding + FAQ teaser
├── auth.html             Login / Register / Gmail OTP
├── level-test.html       15-question placement test
├── paths.html            6 learning paths, 48 lessons
├── mentor.html           AI mentor chat + doubt solver
├── trainer.html          Predict-the-output trainer (30 snippets)
├── playground.html       Code playground (JS / Python / C / Java)
├── projects.html         6 guided projects
├── mock.html             5 timed mock tests + 20 interview Q&A
├── dashboard.html        Streak, progress, mock history
├── settings.html         Profile, backend, AI keys, data, Pro
├── community.html        Coding tips + real leaderboard
├── certificate.html      Certificates for finished paths
├── help.html             How it works + real FAQ (AEO)
├── offline.html          Offline fallback page
├── css/
│   └── style.css         Design system (dark + light)
├── js/
│   ├── app.js            Shared: theme, nav, auth, storage, API, AI client
│   ├── level-test.js     paths.js, mentor.js, trainer.js, playground.js
│   ├── projects.js       mock.js, dashboard.js, settings.js
│   └── community.js      certificate.js
├── data/
│   ├── paths-data.js     6 paths × 8 lessons
│   ├── level-data.js     15 level-test questions
│   ├── mentor-kb.js      28-topic offline mentor knowledge base
│   ├── trainer-data.js   30 verified output-prediction snippets
│   ├── projects-data.js  6 projects, 38 steps
│   └── mock-data.js      50 mock questions + 20 interview Q&A
├── assets/               icon.svg, icon-192.png, icon-512.png
├── manifest.webmanifest  PWA manifest
├── sw.js                 Service worker
├── robots.txt            sitemap.xml, llms.txt, llms-full.txt
└── backend/              Own Node/Express/SQLite backend
    ├── server.js         package.json, render.yaml, .env.example
    ├── src/db.js         src/mailer.js, src/validate.js
    ├── src/middleware/   auth.js, rateLimit.js
    ├── src/routes/       auth.js, data.js
    └── scripts/test.js   Smoke test (node built-ins only)
```

**58 files, ~585 KB** (excluding `backend/node_modules`, which reinstalls with `npm install`).

---

## Backend setup

### Local

```bash
cd backend
npm install
cp .env.example .env        # fill in your values — never commit .env
node server.js              # runs on http://localhost:3000
node scripts/test.js        # smoke test: health, register, login, progress, notes
```

### Environment variables (`.env`)

| Variable | What it is |
|----------|------------|
| `PORT` | Port to listen on (Render sets this; default 3000) |
| `JWT_SECRET` | Secret for signing JWTs — **required in production** (Render generates one; see `render.yaml`) |
| `SMTP_HOST` / `SMTP_PORT` | Gmail SMTP (`smtp.gmail.com`, `587`) |
| `SMTP_USER` / `SMTP_PASS` | Gmail address + 16-character app password (not your normal password) |
| `NODE_ENV` | `production` on Render |

> Free Render disks are ephemeral: the SQLite file resets when the service redeploys. That is expected on the free tier and is noted in `render.yaml`.

### API

| Endpoint | Method | Auth | What it does |
|----------|--------|------|--------------|
| `/api/health` | GET | — | `{ok:true, status:'alive', version:'1.0.0', apps:['ai-coding-mentor']}` |
| `/api/auth/request-otp` | POST | — | Sends a 6-digit OTP by email (10-min expiry) |
| `/api/auth/verify-otp` | POST | — | Verifies OTP → `{token, user}` |
| `/api/auth/register` | POST | — | Name + email + password → `{token, user}` |
| `/api/auth/login` | POST | — | Email + password → `{token, user}` |
| `/api/progress` | GET / POST | Bearer | Get / save progress JSON |
| `/api/leaderboard` | GET | — | Top learners from real stored progress |
| `/api/notes` | GET / POST | Bearer | Saved doubts / notes |

---

## GitHub Pages deploy

1. Create a repo named **`ai-coding-mentor`** on GitHub (Public).
2. Unzip `ai-coding-mentor-v1.zip` on your laptop.
3. Upload **all contents** (not the zip) to the repo root, in batches of ~5 files (big files one at a time). Do **not** upload `backend/node_modules` — it reinstalls on Render.
4. Commit after each batch.
5. **Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save.** Wait 1–2 minutes.
6. Open https://aryancodes-dev.github.io/ai-coding-mentor/ and check the home page loads.
7. Deploy the backend on Render (free): New → Web Service → connect the same repo → Root Directory `backend` → Build Command `npm install` → Start Command `node server.js` → add env vars (`JWT_SECRET`, `SMTP_*`) → Create. Copy the service URL into the app: **Settings → Backend connection**.
8. Phone test: level test, one lesson, mentor question, trainer snippet, playground Run, one mock test, dashboard.

---

## SEO files explained

| File | Purpose |
|------|---------|
| `sitemap.xml` | All 15 pages for Google/Bing crawlers. |
| `robots.txt` | Allows crawling; points to the sitemap. |
| `llms.txt` | Short plain-text summary of the platform for AI search (ChatGPT, Gemini, Perplexity). |
| `llms-full.txt` | Full plain-text description — every page, path and feature — for AI answers (GEO). |
| JSON-LD in pages | `Course` (each learning path), `FAQPage` (Help + Mentor), `WebApplication` (home), `HowTo` (playground + onboarding), `Quiz` (level test + mock tests). |
| OG + Twitter cards | Rich previews when a page link is shared. Every page has unique title, description, keywords and canonical URL. |

---

## Privacy

- **Guest mode needs no account.** Progress, notes and settings live in your browser's `localStorage`.
- **AI keys** (Groq / Gemini) are stored only in your browser and sent only to the official Groq / Gemini APIs. They are **never** sent to this platform's backend, and they are **excluded** from data export.
- **Backend accounts** store only name, email and a bcrypt-hashed password. OTP codes expire in 10 minutes and are never logged.
- **No ads, no trackers, no analytics** in this platform. No data is sold or shared.

---

## Contributing

Found a wrong answer or a bug? Ideas for a new lesson or project?

1. Fork the repo, create a branch, make the fix (with the answer verified by running the code).
2. Keep everything real — no placeholder text, no fake data.
3. Open a pull request with what changed and how you verified it.

---

## License

MIT — free to use, learn from, and build on. See `LICENSE` in the repo (or use it under the MIT terms).

---

<div align="center">

**Made by [Aryan Kumar Shah](https://github.com/aryancodes-dev)** — Aspiring Software Developer · BCA, MAKAUT

Portfolio: https://aryancodes-dev.github.io/ · LinkedIn: https://www.linkedin.com/in/aryan-kumar-shah-933222443

</div>
