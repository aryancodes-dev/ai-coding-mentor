<div align="center">

# 🎓 AI Coding Mentor

### Learn to code with your AI mentor — level test, guided paths, real practice, mock tests, and certificates you actually earn.

![Version](https://img.shields.io/badge/version-2.5.0-indigo)
![License](https://img.shields.io/badge/license-MIT-green)
![PWA](https://img.shields.io/badge/PWA-installable-blue)
![Pro](https://img.shields.io/badge/Pro-%E2%82%B989%2Fmonth-orange)
![Platform](https://img.shields.io/badge/platform-web%20%7C%20PWA%20%7C%20Android-lightgrey)
![Backend](https://img.shields.io/badge/backend-Node.js%20%7C%20Express%20%7C%20SQLite-339933)

**Live site:** https://aryancodes-dev.github.io/ai-coding-mentor/

**Backend:** own Node.js + Express + SQLite backend (Render free tier) — `https://ai-coding-mentor-backend-2w8r.onrender.com`

</div>

---

## What it is

**AI Coding Mentor** is a complete coding-learning platform for students who are learning to code. It is the **2nd of Aryan Kumar Shah's 3 big platforms** (after AI Campus OS and before AI WhatsApp Shop OS).

It does not just show lessons. It **tests your level**, puts you on the **right path**, answers your **doubts with a real AI mentor**, lets you **run real code in the browser**, makes you **build real projects**, and finishes with **timed mock tests, a strict anti-cheat certificate exam, and a certificate you actually earned** — verified on a public page.

Everything works **on your device** — guest mode needs no account at all. Log in (Gmail OTP or password) and connect the free backend to sync progress, use the live AI mentor, take certificate exams, and pay for Pro.

> **No fake data. No demo content. No placeholder text.** Every lesson, question, snippet and project in this platform is real, and every trainer answer was verified by actually running the code.

---

## ✨ What is NEW in v2.0.0

| # | New in v2 | What changed |
|---|-----------|--------------|
| 1 | **8 learning paths, 64 lessons** | v1 had 6 paths / 48 lessons. v2 adds **C++** and **SQL**, and a new **Web Development** path — 8 paths × 8 lessons = 64 lessons. |
| 2 | **5 practice levels** | Easy → Intermediate → Hard → Pro → **Extraordinary**. Score **60%+** to unlock the next level. |
| 3 | **Trainer grown to 525 questions** | v1 had 30 snippets. v2 has **525 predict-the-output questions** — 15 per language per level, 7 languages × 5 levels. Every answer verified by running the code. |
| 4 | **Strict certificate exams** | New **Exam** page: login required, fullscreen required, **3-strike** tab-switch / blur / resize rule, copy / paste / right-click / PrintScreen blocked, email watermark, **desktop-only**, **2-hour backend review**, no instant result. Pass marks: **Basic 90%, Hard 95%**. |
| 5 | **Two certificate tiers** | **Basic + Hard** certificates per path, issued only after lessons + practice + a passed, reviewed exam. Public **Verify** page for every certificate. |
| 6 | **Server-side AI mentor** | Users **never provide API keys** (the Coursera model). The platform's own Groq / Gemini key sits on the backend, hidden. **20 live questions per user per day**, then an honest offline fallback. No key boxes anywhere in the app. |
| 7 | **Pro payments that really work** | **Pro ₹89/month** via **Razorpay Checkout** (UPI / cards / netbanking / wallets), with order, verify and webhook on the backend. Payments go live only when Aryan's Razorpay keys are set in Render. |
| 8 | **40 mock tests** | v1 had 5 tests × 10 questions. v2 has **40 tests × 5 questions** — 8 paths × 5 levels, 10 minutes each. |
| 9 | **Floating AI assistant** | A floating assistant button (bottom-right) on **every page** opens a fullscreen AI chat, anywhere in the platform. |
| 10 | **Android app (APK project)** | New `android/` project (Capacitor 7, appId `dev.aryancodes.aicodingmentor`, version 2.0.0). The APK is built on Aryan's own computer — see [APK build](#apk-build-android). |
| 11 | **Settings rebuilt** | No backend URL box, no AI key boxes anywhere. Settings is for profile, theme, data and Pro only. |
| 12 | **21 pages** | Home, Auth, Level Test, Paths, AI Mentor, Trainer, Playground, Projects, Mock Tests, Exam, Dashboard, Settings, Community, Certificate, Verify, Pricing, Help, Offline, Terms, Privacy, Refund. |

---

## ✨ What is NEW in v2.5.0 (final release)

| # | New in v2.5.0 | What changed |
|---|-----------|--------------|
| 1 | **16 learning paths, 128 lessons** | 8 new paths added: **TypeScript, Node.js, Git & GitHub, HTML, CSS, React, DBMS, Operating Systems** — 16 paths × 8 lessons = 128 lessons. |
| 2 | **Trainer grown to 765 questions** | 30 new predict-the-output questions per new path (10 per level × 3 levels). Every code answer verified by running the code. |
| 3 | **640 exam questions** | 40 per new path (20 Basic + 20 Hard), all verified by running the code where runnable. |
| 4 | **80 mock tests, 400 questions** | Every path now has all 5 levels (Easy → Extraordinary), 5 questions in 10 minutes each. |
| 5 | **32 real certificates** | 16 paths × Basic + Hard. No certificate is ever faked or invented. |
| 6 | **Certificate name sync** | The name you type when claiming a certificate is now stored on the certificate itself — the **Verify** page and the email link show the printed name, not just the account name. |
| 7 | **Ads switch on without a re-upload** | Set `ACM_ADS_PROVIDER=adsense`, `ACM_ADS_CLIENT` and `ACM_ADS_SLOT` in Render and real AdSense ads start showing — the site reads them from the backend (`GET /api/ads-config`). Until then the honest placeholder stays. |
| 8 | **Backend 2.1.0** | 13 smoke tests pass (`npm test` in `backend/`), including the new certificate-name and ads-config endpoints. |

---

## Features

| # | Feature | What you get |
|---|---------|--------------|
| 1 | **Level Test** | 15 real questions (Python, C, Java, JavaScript, DSA / logic). Places you as **Beginner / Intermediate / Advanced** and recommends your starting practice level. |
| 2 | **Learning Paths** | **16 paths — Python, C, C++, Java, JavaScript, DSA, SQL, Web Development, TypeScript, Node.js, Git & GitHub, HTML, CSS, React, DBMS, Operating Systems** — 128 lessons total (8 per path). Each lesson: concept + real example code + a check question. Progress saved. |
| 3 | **AI Mentor** | Ask any coding doubt in **English or Hinglish**. The backend calls Groq first, then Gemini, using the platform's own keys. No key, or both fail? An honest **offline mentor** answers from a curated knowledge base — and says so. It never invents answers. |
| 4 | **Predict-the-Output Trainer** | **765 real snippets** — 30 per path (10 per level × 3 levels: Easy / Intermediate / Hard) across 16 paths. Guess the output, then see the verified answer and why. |
| 5 | **Code Playground** | Run real code in the browser: **JavaScript natively**, **Python via Skulpt**. **C / Java / C++ are editor-only, labelled honestly** (no fake execution). SQL runs via SQLite inside the lessons. |
| 6 | **Project Builder** | **6 guided, completable projects** — steps + starter code + checklist. |
| 7 | **Mock Tests** | **80 timed tests × 5 questions** — 16 paths × 5 levels, **10 minutes each**, score + review. |
| 8 | **Certificate Exam (anti-cheat)** | Login required, fullscreen required, **3 strikes** for tab-switch / blur / resize, copy / paste / right-click / PrintScreen blocked, email watermark, **desktop-only**, **2-hour backend review**, no instant result. Pass: **Basic 90%, Hard 95%**. |
| 9 | **Certificates + Verify** | **Basic + Hard certificates per path**, issued only after lessons + practice + a passed, reviewed exam. Design matches Aryan's sample template: white + royal blue + black, **"Software Engineer Certificate"**, his chosen style-10 signature image on the left, gold seal on the right. ID format `AICM-YYYY-NNNN` (e.g. `AICM-2026-0001`). Anyone can check a certificate on the public **Verify** page. |
| 10 | **Floating AI assistant** | Bottom-right button on **every page** — fullscreen AI chat, anywhere in the platform. |
| 11 | **Dashboard** | Streak, per-path progress, mock history, exam and certificate status. |
| 12 | **Community** | Coding tips and a real leaderboard (backend only — no fake users). |
| 13 | **Free + Pro ₹89/month** | Everything is free. **Pro ₹89/month** removes all ads. Paid securely with **Razorpay Checkout** (UPI / cards / netbanking / wallets). Pro goes live only when Aryan's Razorpay keys are set in Render — until then the pricing page says so honestly, and no fake checkout is shown. |
| 14 | **PWA** | Installable app: `manifest.webmanifest`, service worker (`sw.js`), offline page. Works offline for lessons and pages already loaded. |

### New-user onboarding

First visit shows a welcome card and a **5-step guide**: take the level test → pick a path → learn lessons → practise in the playground and trainer → take mock tests and earn certificates. The full guide and a real FAQ live on the **Help** page.

---

## How to use (new user, 5 steps)

1. **Take the level test** — Home → **Level Test**. Answer 15 questions. You get your level (Beginner / Intermediate / Advanced) and a recommended starting practice level. Save your level.
2. **Pick a learning path** — Open **Paths**, choose your path, and work through the lessons in order. Read the concept, study the example, answer the check question, mark the lesson done.
3. **Ask the mentor** — Stuck? Open **AI Mentor** (or tap the floating assistant button on any page) and ask in English or Hinglish. Just log in — **no keys to add, ever**. You get 20 live AI questions a day; after that the offline mentor answers honestly.
4. **Practise** — Open **Trainer** to predict outputs (score 60%+ to unlock the next level), and **Playground** to write and run real code (JavaScript and Python run in the browser).
5. **Build and prove it** — Finish a project in **Projects**, then take a timed test in **Mock Tests**. When a path is fully done — lessons + practice — take the **Exam** on a desktop computer. Pass it (Basic 90% / Hard 95%), wait for the 2-hour backend review, and download your **certificate** from the Certificate page. Anyone can verify it at the Verify page.

No account is needed to learn. Log in (Gmail OTP or password) to sync progress, use live AI, take exams, and get certificates.

---

## How it works

### Architecture

```
Browser (static site on GitHub Pages)
  ├── 18 HTML pages + css/style.css + js/app.js (shared: theme, nav, auth, storage)
  ├── js/*.js (one file per page) + data/*.js (all lessons, questions, snippets, KB — plain data, no server needed)
  ├── PWA: manifest.webmanifest + sw.js + offline.html
  └── Own backend (Render) — Node.js + Express + SQLite
        ├── Auth: JWT + bcrypt + Gmail OTP
        ├── Server-side AI proxy (Groq → Gemini → offline fallback)
        ├── Exams: start / event / submit / review queue
        ├── Certificates: issue + public verify
        ├── Pro: Razorpay order / verify / webhook
        └── Admin: email-gated routes
```

### Auth

- **Guest mode** — everything works on-device with `localStorage`. No account, no tracking.
- **Gmail OTP** — 6-digit code by email (10-minute expiry, single-use), or **password login** (bcrypt-hashed). JWT (30 days) for API calls.
- **Sync** — when logged in, progress and notes sync to your account on the backend.

### Server-side AI (the Coursera model)

1. You ask a question (English or Hinglish) — logged in, from the Mentor page or the floating assistant.
2. The backend calls **Groq first, then Gemini**, using **the platform's own keys** stored in Render env vars. The answer is labelled live AI.
3. If both fail, or the **20 live questions per day** limit is reached, the **offline mentor** answers from the built-in guide and says so honestly.
4. **Users never provide keys.** There is no key box anywhere in the app. Keys never leave the backend.

### Exam & anti-cheat

- Login required. **Desktop only** — on a phone the exam page says so plainly and does not start.
- **Fullscreen required** the whole time. Leaving fullscreen, switching tabs, blurring the window or resizing counts as a **strike — 3 strikes ends the exam**.
- **Copy, paste, right-click and PrintScreen are blocked.** Your email is shown as a **watermark** on the exam screen.
- On submit, the attempt goes into a **review queue**. The backend reviews it after **2 hours** (`ACM_REVIEW_DELAY_MS`, default 7,200,000 ms). **No instant result** — the result and certificate (if passed) arrive by email and on the Certificate page.
- Pass marks: **Basic 90%, Hard 95%**.

### Certificates

- A certificate is issued only when **all 8 lessons of a path are done + practice is complete + the reviewed exam is passed** (checked from real data, on the backend).
- Design is fixed in one file, `data/certificate-design.js`: white + royal blue + black, **"Software Engineer Certificate"** in Old English style, Aryan's chosen style-10 signature image on the left, gold AI Coding Mentor seal on the right, ID `AICM-YYYY-NNNN`.
- Every certificate can be checked on the public **Verify** page — no login needed.
- **Note:** the certificate prints the real live verify page, `https://aryancodes-dev.github.io/ai-coding-mentor/verify.html`. It never prints a domain Aryan does not own (the sample shows `aicodingmentor.in`, but that domain is not registered). When he picks his own domain, update the one value in `data/certificate-design.js`.

### Payments (Pro ₹89/month)

- Pro is **₹89/month**, paid through **Razorpay Checkout** (UPI / cards / netbanking / wallets).
- Flow: frontend asks the backend for an order → Razorpay Checkout opens → payment is verified on the backend → the webhook confirms it → Pro is activated on the account.
- **If Razorpay keys are not set, `/api/pro/order` answers `payments_not_configured`** — never a fake order. The pricing page says Pro is not live yet.

### Playground — what really runs

| Language | What happens |
|----------|--------------|
| JavaScript | Runs natively in the browser (sandboxed, captured console). |
| Python | Runs in the browser via [Skulpt](https://skulpt.org/) (CDN — needs internet). If the CDN fails, the page says so. |
| C / Java / C++ | Editor + samples + syntax highlighting **only**. The page says plainly that they do not run in the browser. |
| SQL | Runs via SQLite inside the lessons. |

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vanilla HTML + CSS + JavaScript (no framework, no build step) |
| Styling | Custom design system (dark + light themes, mobile-first, responsive) |
| Storage | `localStorage` on-device; SQLite on the backend |
| Python in browser | Skulpt 1.2.0 (CDN) |
| Backend | Node.js 22.5+, Express 4, better-sqlite3, jsonwebtoken, bcryptjs, nodemailer, dotenv, razorpay |
| Auth | Gmail 6-digit OTP + password, JWT (30 days) |
| AI | Groq + Gemini, server-side only (no user keys) |
| Payments | Razorpay Checkout (₹89/month) |
| Hosting | GitHub Pages (frontend) + Render free tier (backend) |
| Android | Capacitor 7 (appId `dev.aryancodes.aicodingmentor`, version 2.0.0) |
| PWA | manifest.webmanifest, service worker, offline page, installable |
| SEO / AEO / GEO / AXO | sitemap.xml (21 pages), robots.txt, llms.txt + llms-full.txt, JSON-LD (Course / WebApplication / FAQPage / HowTo / Quiz / Product), Open Graph + Twitter cards on every page |

---

## File structure

Exact structure of this delivery — **147 files** (excluding `backend/node_modules`, which reinstalls with `npm install`, and the generated copy of the web files inside `android/app/src/main/assets/public/`, which is rebuilt by `android/sync-web.sh`).

```
ai-coding-mentor/                          (repo root = GitHub Pages site)
├── index.html            Home + onboarding + FAQ
├── auth.html             Login / Register / Gmail OTP
├── level-test.html       15-question placement test
├── paths.html            16 learning paths, 128 lessons
├── mentor.html           AI mentor chat
├── trainer.html          Predict-the-output trainer (765 questions)
├── playground.html       Code playground (JS / Python / C / Java / C++ / SQL)
├── projects.html         6 guided projects
├── mock.html             80 timed mock tests
├── exam.html             Strict anti-cheat certificate exam
├── dashboard.html        Streak, progress, mock + exam history
├── settings.html         Profile, theme, data, Pro (no backend URL, no AI keys)
├── community.html        Coding tips + real leaderboard
├── certificate.html      Certificates for finished paths
├── verify.html           Public certificate verification
├── pricing.html          Pro ₹89/month
├── help.html             How it works + real FAQ (AEO)
├── offline.html          Offline fallback page
├── css/
│   └── style.css         Design system (dark + light)
├── js/
│   ├── app.js            Shared: theme, nav, auth, storage, API
│   ├── assistant.js      Floating AI assistant (every page)
│   ├── config.js         Backend URL (the ONLY place it lives) + version
│   ├── level-test.js     paths.js, mentor.js, trainer.js, playground.js
│   ├── projects.js       mock.js, exam.js, dashboard.js, settings.js
│   ├── community.js      certificate.js, verify.js, pricing.js
│   └── (17 js files, one per page/feature — see listing above)
├── data/
│   ├── paths-data.js     16 paths × 8 lessons
│   ├── level-data.js     15 level-test questions
│   ├── mentor-kb.js      Offline mentor knowledge base
│   ├── trainer-data.js   765 verified output-prediction questions
│   ├── projects-data.js  6 projects
│   ├── mock-data.js      80 mock tests × 5 questions
│   └── certificate-design.js   THE one file for certificate design
├── assets/               icon.svg, icon-192.png, icon-512.png, signature-aryan.png
├── manifest.webmanifest  PWA manifest
├── sw.js                 Service worker
├── robots.txt            sitemap.xml, llms.txt, llms-full.txt
├── sitemap.xml           All 21 pages
├── llms.txt / llms-full.txt   Plain-text summaries for AI search (GEO)
├── capacitor.config.json App id, name, webDir ("."), theme colour
├── README.md             This file
├── LICENSE               MIT licence (Copyright 2026 Aryan Kumar Shah)
├── .gitignore            node_modules/, .env, *.db, android build outputs
├── backend/              Own Node/Express/SQLite backend
│   ├── server.js         Entry point (routes, health, review worker)
│   ├── package.json      Dependencies + test script (Node >= 22.5.0)
│   ├── package-lock.json
│   ├── render.yaml       One-click Render deploy (service: ai-coding-mentor-backend)
│   ├── .env.example      Every env var, with placeholder values only
│   ├── .gitignore        node_modules/, .env, *.db
│   ├── src/
│   │   ├── db.js         SQLite setup
│   │   ├── ai.js         Groq → Gemini → offline fallback, 20/day limit
│   │   ├── mailer.js     Gmail SMTP (OTP + result emails)
│   │   ├── email-templates.js
│   │   ├── review.js     Exam review worker (every 60s)
│   │   ├── validate.js
│   │   ├── middleware/   auth.js, rateLimit.js
│   │   ├── routes/       auth.js, data.js, ai.js, exam.js, cert.js, pro.js, admin.js
│   │   └── data/         exam-bank.js
│   └── scripts/
│       ├── test.js       v1 smoke test
│       └── test-v2.js    v2 smoke test (AI, exam, cert, Pro, admin)
└── android/              Capacitor Android project (APK built on your computer)
    ├── BUILD_STEPS.md    Exact build commands — read this first
    ├── sync-web.sh       Copies web files into the APK assets (never run plain `npx cap sync`)
    ├── build.gradle      Android Gradle plugin 8.7.2, SDK 35
    ├── settings.gradle   App + Capacitor modules
    ├── variables.gradle  compileSdk 35, targetSdk 35, minSdk 23
    ├── gradle.properties
    ├── gradlew / gradlew.bat   Gradle wrapper (Gradle 8.11.1)
    ├── gradle/wrapper/   gradle-wrapper.jar + .properties
    ├── capacitor.settings.gradle
    ├── capacitor-cordova-android-plugins/
    └── app/
        ├── build.gradle  applicationId, versionCode 1, versionName 2.0.0
        ├── src/main/AndroidManifest.xml   Launcher activity + INTERNET permission
        ├── src/main/java/dev/aryancodes/aicodingmentor/MainActivity.java
        ├── src/main/assets/public/   Bundled PWA files (generated by sync-web.sh)
        ├── src/main/assets/capacitor.config.json   (generated by sync-web.sh)
        └── src/main/res/  App icon + splash screen (from assets/icon-*.png)
```

> `backend/node_modules/` is **not** part of the delivery to GitHub — it reinstalls with `npm install` on Render. `android/` contains **no** `node_modules` — the Capacitor packages are installed once on the build computer (see `android/BUILD_STEPS.md`, step 2) and must not be uploaded either.

---

## Backend setup

### Local

```bash
cd backend
npm install
cp .env.example .env        # fill in your values — never commit .env
node server.js              # runs on http://localhost:3000
npm test                    # smoke tests: node scripts/test.js && node scripts/test-v2.js
```

Check it is alive:

```bash
curl http://localhost:3000/api/health
# {"ok":true,"status":"alive","version":"2.0.0","apps":["ai-coding-mentor"]}
```

### Environment variables (`.env`)

All values below are **placeholders** — put your own real values in. Never commit `.env` to GitHub.

| Variable | What it is | Example / where to get it |
|----------|------------|---------------------------|
| `JWT_SECRET` | Secret for signing login tokens — **required in production** (server refuses to start without it) | A long random string. Make one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. On Render, use Generate (see `render.yaml`). |
| `PORT` | Port to listen on (Render sets this itself; default 3000) | `3000` |
| `DB_PATH` | Where the SQLite file lives | `./data/app.db` |
| `SMTP_HOST` / `SMTP_PORT` | Gmail SMTP | `smtp.gmail.com` / `465` |
| `SMTP_USER` / `SMTP_PASS` | Gmail address + 16-character **app password** (not your normal password) | Your Gmail + app password from Google Account → Security → App passwords → Mail (needs 2-Step Verification on). |
| `SMTP_FROM` | Sender name shown in OTP emails | `AI Coding Mentor <your-gmail@gmail.com>` |
| `GROQ_API_KEY` | Platform's own Groq key (server only, never shown to users) | From https://console.groq.com/keys — leave empty for offline-only AI. |
| `GEMINI_API_KEY` | Platform's own Gemini key (fallback after Groq) | From https://aistudio.google.com/app/apikey — leave empty for offline-only AI. |
| `RAZORPAY_KEY_ID` | Razorpay Key ID (Pro payments) | From your Razorpay dashboard → Settings → API Keys. Leave empty and payments answer `payments_not_configured`. |
| `RAZORPAY_KEY_SECRET` | Razorpay Key Secret (Pro payments) | Same place as above. **Never** put it in frontend code. |
| `ACM_ADS_PROVIDER` | Ad provider: `adsense` to switch real ads on, empty for the placeholder | `adsense` (v2.5.0, optional). |
| `ACM_ADS_CLIENT` | AdSense publisher ID (public value) | `ca-pub-XXXXXXXXXXXXXXXX` (v2.5.0, optional). |
| `ACM_ADS_SLOT` | AdSense ad slot ID (public value) | `1234567890` (v2.5.0, optional). |
| `ADMIN_EMAIL` | Email of the admin user — only this user can call `/api/admin/*` | `your-email@gmail.com` (leave empty = nobody is admin). |
| `ACM_REVIEW_DELAY_MS` | How long an exam waits in review after submit, in ms | `7200000` (2 hours). Shorter values are for testing only. |
| `ACM_SITE_URL` | Frontend origin, used for the certificate link in the result email | `https://aryancodes-dev.github.io/ai-coding-mentor` |
| `ACM_PUBLIC_URL` | Public backend origin, used for the certificate verify link in the result email | `https://ai-coding-mentor-backend-2w8r.onrender.com` |
| `NODE_ENV` | `production` on Render | `production` |

> **Free Render disks are ephemeral:** the SQLite file resets when the service redeploys or restarts. That is expected on the free tier and is fine for testing — but do not treat free-tier data as permanent. Real users need a permanent database later (a paid Render persistent disk, or an external database). The free service also **sleeps after ~15 minutes idle** — the first tap after a break takes 30–60 seconds to wake up.

### API

| Endpoint | Method | Auth | What it does |
|----------|--------|------|--------------|
| `/api/health` | GET | — | `{ok:true, status:'alive', version:'2.1.0', apps:['ai-coding-mentor']}` |
| `/api/auth/request-otp` | POST | — | Sends a 6-digit OTP by email (10-min expiry). Answers `Email not configured` if SMTP is empty. |
| `/api/auth/verify-otp` | POST | — | Verifies OTP → `{token, user}` |
| `/api/auth/register` | POST | — | Name + email + password → `{token, user}` |
| `/api/auth/login` | POST | — | Email + password → `{token, user}` |
| `/api/progress` | GET / POST | Bearer | Get / save progress JSON |
| `/api/leaderboard` | GET | — | Top learners from real stored progress |
| `/api/notes` | GET / POST | Bearer | Saved doubts / notes |
| `/api/ai` | POST | Bearer | Live AI mentor (Groq → Gemini → offline fallback, 20 live/day) |
| `/api/ai/status` | GET | — | Key health check — set/length/space/prefix only, never a key value |
| `/api/ads-config` | GET | — | Public ad settings from env vars (v2.5.0) |
| `/api/exam/start` | POST | Bearer | Starts a certificate exam attempt |
| `/api/exam/event` | POST | Bearer | Reports an anti-cheat event (tab / blur / resize) |
| `/api/exam/submit` | POST | Bearer | Submits the exam → goes to the 2-hour review queue |
| `/api/cert/verify` | GET | — | Public certificate verification by ID |
| `/api/cert/:id/name` | POST | Bearer | Store the learner's claimed name on their own certificate (v2.5.0) |
| `/api/pro/order` | POST | Bearer | Creates a Razorpay order (₹89/month) — `payments_not_configured` if keys are empty |
| `/api/pro/verify` | POST | Bearer | Verifies a Razorpay payment |
| `/api/pro/webhook` | POST | — | Razorpay webhook (raw-body signature check) |
| `/api/admin/*` | GET / POST | Bearer + admin email | Admin routes (incl. `POST /api/admin/review-now` to run the review worker on demand) |

---

## GitHub Pages deploy

1. Use the existing repo **`ai-coding-mentor`** on GitHub (Public) — replace its contents with v2 (see the deploy doc for the exact steps).
2. Upload **all contents** of the v2 zip to the repo root, in batches of ~5 files. Do **not** upload `backend/node_modules` — it reinstalls on Render. `android/` has no `node_modules` to worry about.
3. **Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save.** Wait 1–2 minutes.
4. Open https://aryancodes-dev.github.io/ai-coding-mentor/ and check the home page loads.
5. Deploy the backend on Render (free): New → Web Service → connect the same repo → Root Directory `backend` → Build Command `npm install` → Start Command `node server.js` → service name **must be `ai-coding-mentor-backend`** (the frontend URL is built in) → add env vars → Create. Test `/api/health`.
6. **Paste nothing in the app.** There is no backend URL box in Settings — the app uses the built-in URL in `js/config.js`.
7. Phone test: level test, one lesson, mentor question (offline + live), trainer snippet, playground Run, one mock test, exam desktop-only message on phone, certificate verify page, pricing page, PWA install, floating assistant.

Full step-by-step: see **`ai-coding-mentor-v2-deploy.md`** (next to the zip).

---

## Render deploy

`backend/render.yaml` is a one-click Blueprint: New → Web Service → pick the repo → Render reads this file. It sets the service name `ai-coding-mentor-backend`, plan `free`, build `npm install`, start `node server.js`, generates `JWT_SECRET`, and sets `NODE_ENV=production`, SMTP host/port, `ACM_REVIEW_DELAY_MS=7200000` and `ACM_PUBLIC_URL`. Add the remaining env vars (`SMTP_USER`, `SMTP_PASS`, `GROQ_API_KEY`, `GEMINI_API_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `ADMIN_EMAIL`, and optionally `ACM_ADS_PROVIDER` / `ACM_ADS_CLIENT` / `ACM_ADS_SLOT` for real ads) in the Render dashboard — never in this file.

---

## APK build (Android)

**No `.apk` file is included in this delivery.** The Android project is fully configured (Capacitor 7, appId `dev.aryancodes.aicodingmentor`, versionName 2.0.0, web assets bundled), but the APK could **not** be built in the sandbox: Gradle needs its launcher to talk to its build daemon over a loopback TCP connection, and the sandbox blocks TCP from Java processes. That is a sandbox limit, not a project defect — the exact commands below build the APK on any normal computer in about 2–5 minutes.

Full steps are in **`android/BUILD_STEPS.md`**. The 4 commands, from the project root:

```bash
npm install @capacitor/cli@7 @capacitor/core@7 @capacitor/android@7
bash android/sync-web.sh
cd android && ./gradlew assembleDebug
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

Needs: Node.js 18+ (20 LTS recommended), JDK 17 or 21, Android SDK (API 35 + 34, build-tools 34.0.0) with `ANDROID_HOME` set. Android 6.0 (API 23) and newer. A **debug APK cannot go on Google Play** — publishing needs your own Play developer account ($25 one-time) and a signed release build (`./gradlew bundleRelease`, `.aab` upload). See `android/BUILD_STEPS.md` section 7.

---

## SEO files explained

| File | Purpose |
|------|---------|
| `sitemap.xml` | All 21 pages for Google / Bing crawlers. |
| `robots.txt` | Allows crawling; points to the sitemap. |
| `llms.txt` | Short plain-text summary of the platform for AI search (ChatGPT, Gemini, Perplexity). |
| `llms-full.txt` | Full plain-text description — every page, path and feature — for AI answers (GEO). |
| JSON-LD in pages | `Course` (each learning path), `FAQPage` (Help + Mentor), `WebApplication` (home), `HowTo` (playground + onboarding), `Quiz` (level test + mock tests), `Product` (Pro pricing). |
| OG + Twitter cards | Rich previews when a page link is shared. Every page has unique title, description, keywords and canonical URL. |

---

## ⚠️ What is NOT live yet

Saying this plainly, so nobody is misled:

- **Backend not deployed yet.** The code is complete, but the Render service `ai-coding-mentor-backend` does not exist until Aryan creates it. Until then the app runs in guest / offline mode and says so honestly.
- **No APK file.** The Android project is ready; the APK is built on Aryan's own computer with the 4 commands above.
- **Live AI needs Aryan's keys.** Until `GROQ_API_KEY` / `GEMINI_API_KEY` are set in Render, the mentor answers from the offline guide only (and says so).
- **Pro payments need Aryan's Razorpay keys.** Until `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` are set in Render, `/api/pro/order` answers `payments_not_configured` and no payment can be taken.
- **Gmail OTP needs his Gmail app password.** Until `SMTP_USER` / `SMTP_PASS` are set, OTP requests answer `Email not configured`; password login still works.
- **Certificate printed URL is the real GitHub Pages verify page.** The certificate prints `https://aryancodes-dev.github.io/ai-coding-mentor/verify.html`. It never prints a domain Aryan does not own. When he picks his own domain, update the one value in `data/certificate-design.js`.
- **Free-tier limits.** Render sleeps after ~15 min idle (30–60 s wake) and its SQLite disk resets on redeploy — fine for testing, not for real users yet.
- **Phone test not done yet.** The site has not been tested on Aryan's phone after this v2 upload.

---

## Privacy

- **Guest mode needs no account.** Progress, notes and settings live in your browser's `localStorage`.
- **No user API keys, ever.** There is no key box anywhere. The platform's own Groq / Gemini keys live only in Render env vars and are **never** sent to any client.
- **Backend accounts** store only name, email and a bcrypt-hashed password. OTP codes expire in 10 minutes and are never logged.
- **Exam data:** anti-cheat events (tab / blur / resize) are recorded only for the exam attempt, to decide the review outcome. The email watermark is shown on screen only.
- **Payments** are handled by Razorpay Checkout — card / UPI details never touch this platform's servers.
- **No ads, no trackers, no analytics** in this platform. No data is sold or shared.

---

## Contributing

Found a wrong answer or a bug? Ideas for a new lesson or project?

1. Fork the repo, create a branch, make the fix (with the answer verified by running the code).
2. Keep everything real — no placeholder text, no fake data.
3. Open a pull request with what changed and how you verified it.

---

## License

MIT — free to use, learn from, and build on.

---

<div align="center">

**Made by [Aryan Kumar Shah](https://github.com/aryancodes-dev)** — Aspiring Software Developer · BCA, MAKAUT

Portfolio: https://aryancodes-dev.github.io/ · LinkedIn: https://www.linkedin.com/in/aryan-kumar-shah-933222443

**AI Coding Mentor v2.0.0** — Learn • Code • Grow

</div>
